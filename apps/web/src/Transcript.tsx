import { useEffect, useRef, useState } from "react";
import {
  X,
  AudioLines,
  LoaderCircle,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import type { Transcript, Quote, Language } from "../../../packages/speech";
type View = {
  quote?: Quote;
  configurationError?: string;
  transcript?: Transcript;
  languages: Language[];
  job?: {
    id: string;
    state: string;
    stage?: string;
    language: Language;
    error?: string;
  };
};
const labels = {
  auto: "Auto-detect",
  en: "English",
  hi: "Hindi",
  es: "Spanish",
  de: "German",
  fr: "French",
  it: "Italian",
  pt: "Portuguese",
  ja: "Japanese",
};
function time(n: number) {
  return new Date(n).toISOString().slice(n >= 3600000 ? 11 : 14, 23);
}
export function Speech({
  project,
  edit,
  api,
  close,
  reload,
}: {
  project: { _id: string; name: string };
  edit: () => void;
  api: (path: string, data?: unknown) => Promise<any>;
  close: () => void;
  reload: () => Promise<void>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [data, set] = useState<View>(),
    [error, msg] = useState(""),
    [lang, pick] = useState<Language>("auto"),
    [sending, send] = useState(false),
    [copied, copy] = useState(false),
    [tab, select] = useState("Text");
  const path = "projects/" + project._id + "/speech";
  const job = data?.job,
    transcript = data?.transcript,
    quote = data?.quote;
  const busy = job?.state === "running" || job?.state === "queued";
  const request = useRef(crypto.randomUUID());
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    api(path)
      .then((v) => {
        set(v);
        pick(v.job?.language || "auto");
      })
      .catch((e) => msg(e.message));
    return () => el.close();
  }, [path]);
  useEffect(() => {
    if (!busy) return;
    let done = false;
    const timer = setInterval(async () => {
      try {
        const next = await api(path);
        if (!done) {
          set(next);
          msg("");
          await reload();
        }
      } catch (e) {
        if (!done) msg((e as Error).message);
      }
    }, 1800);
    return () => {
      done = true;
      clearInterval(timer);
    };
  }, [data, busy, error]);
  async function start() {
    if (!quote) return;
    send(true);
    msg("");
    try {
      await api(path, {
        key: request.current,
        provider: quote.provider,
        cost: quote.cost,
        previous: job?.id ?? null,
        language: lang,
      });
      request.current = crypto.randomUUID();
      set(await api(path));
      copy(false);
      await reload();
    } catch (e) {
      msg((e as Error).message);
    } finally {
      send(false);
    }
  }
  const text = transcript?.words.map((w) => w.text).join(" ") || "";
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-label="Transcription"
    >
      <div className="sheet">
        <div className="row">
          <div className="eyebrow">Speech to text</div>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        <h2>{project.name}</h2>
        {!data && !error && <LoaderCircle className="spin" />}
        {data && (
          <>
            <div className="options">
              <label>
                Spoken language
                <select
                  disabled={busy || sending}
                  value={lang}
                  onChange={(e) => {
                    pick(e.target.value as Language);
                    request.current = crypto.randomUUID();
                  }}
                >
                  {data.languages.map((l) => (
                    <option value={l} key={l}>
                      {labels[l]}
                    </option>
                  ))}
                </select>
              </label>
              {quote && (
                <button
                  className="primary"
                  disabled={busy || sending}
                  onClick={start}
                >
                  {busy || sending ? (
                    <>
                      <LoaderCircle className="spin" size={18} />
                      Processing
                    </>
                  ) : (
                    <>
                      {job?.state === "failed"
                        ? "Retry"
                        : transcript
                          ? "Transcribe again"
                          : "Start transcription"}{" "}
                      · {quote.cost} {quote.cost === 1 ? "coin" : "coins"}{" "}
                      <ArrowUpRight size={17} />
                    </>
                  )}
                </button>
              )}
            </div>
            {quote && (
              <p>
                {quote.provider === "local"
                  ? "Whisper Tiny · Audio stays on the studio server. The first run downloads the model."
                  : quote.provider === "assemblyai"
                    ? "AssemblyAI · Starting sends the audio track to AssemblyAI. Provider charges may apply."
                    : "Deepgram Nova-3 · Starting sends the audio track to Deepgram."}
              </p>
            )}
            {busy && (
              <div role="status" className="running">
                <AudioLines />
                {job.stage || "Queued"} · You can close this window.
              </div>
            )}
            {(job?.error || data.configurationError) && (
              <p role="alert">{job?.error || data.configurationError}</p>
            )}
          </>
        )}
        {error && <p role="alert">{error}</p>}
        {transcript && (
          <>
            <div className="row tabs">
              <div>
                {["Text", "Word timing"].map((t) => (
                  <button
                    className={tab === t ? "active" : ""}
                    onClick={() => select(t)}
                    key={t}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(text);
                    copy(true);
                  } catch {
                    msg(
                      "Clipboard access unavailable. Select the text to copy.",
                    );
                  }
                }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <small>
              {transcript._id !== job?.id ? "Previous result · " : ""}
              {transcript.words.length} words ·{" "}
              {transcript.language.toUpperCase()} · {transcript.model}
              {transcript.words.some((w) => w.estimated) &&
                " · * Estimated boundary"}
            </small>
            {tab === "Text" ? (
              <p className="prose" dir="auto">
                {text}
              </p>
            ) : (
              <div className="timings">
                <table>
                  <thead>
                    <tr>
                      <th>Word</th>
                      <th>Start</th>
                      <th>End</th>
                      <th>Conf.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transcript.words.map((w) => (
                      <tr key={w.id}>
                        <td dir="auto">
                          {w.text}
                          {w.estimated ? " *" : ""}
                        </td>
                        <td>{time(w.startMs)}</td>
                        <td>{time(w.endMs)}</td>
                        <td>
                          {w.confidence === null
                            ? "—"
                            : Math.round(w.confidence * 100) + "%"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <button className="primary launch" onClick={edit}>
              Open editor <ArrowUpRight size={16} />
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}

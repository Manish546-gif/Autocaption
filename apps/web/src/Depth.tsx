import { tracks } from "../../../packages/templates/placement";
import {
  backgrounds,
  type Backdrop,
} from "../../../packages/templates/graphics";
import { references } from "../../../packages/templates/references";
import { defaultTitle, enableDepth } from "../../../packages/composition/depth";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ScanFace, Layers3 } from "lucide-react";
import type { CaptionDocument } from "../../../packages/templates";
import type { Cue } from "../../../packages/composition/timeline";
import type { Mask } from "../../../packages/composition/Scene";
import "./depth.css";
type Status = {
  veedAvailable: boolean;
  veedConfigured: boolean;
  r2: "configured" | "incomplete" | "absent";
  fallback: boolean;
  retryCost: number;
  job?: string;
  state: string;
  progress: number;
  stage?: string;
  cost: number;
  error?: string;
  mask?: Mask;
};
async function read(
  url: string,
  provider: string,
  cost?: number,
): Promise<Status> {
  const r = await fetch(
    cost === undefined ? url + "?provider=" + provider : url,
    cost === undefined
      ? {}
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            requestId: crypto.randomUUID(),
            cost,
            provider,
          }),
        },
  );
  const data = await r.json();
  if (!r.ok) throw Error(data.error || "Mask unavailable");
  return data;
}
export function useDepth(url: string, provider = "modnet") {
  const client = useQueryClient(),
    queryKey = ["mask", url, provider];
  const query = useQuery({
    queryKey,
    queryFn: () => read(url, provider),
    refetchInterval: (q) =>
      ["queued", "running"].includes(q.state.data?.state ?? "") ? 1100 : false,
  });
  const create = useMutation({
    mutationFn: (cost: number) => read(url, provider, cost),
    onSuccess: (data) => client.setQueryData(queryKey, data),
    onError: () => query.refetch(),
  });
  return {
    data: query.data,
    error: query.error || create.error,
    create,
    reload: query.refetch,
  };
}
export function Depth({
  doc,
  change,
  groups,
  ids,
  selected,
  status,
}: {
  doc: CaptionDocument;
  change: (doc: CaptionDocument) => void;
  groups: Cue[];
  ids: number[];
  selected: number;
  status: ReturnType<typeof useDepth>;
}) {
  const { data: d, error, create } = status;
  const [scope, set] = useState("Main word"),
    [all, every] = useState(false);
  const current = doc.words[selected],
    group = groups.find((g) => g.lines.some((l) => l.includes(current)))!;
  const index = group.lines.findIndex((l) => l.includes(current));
  const target = new Set(
    scope === "Selection"
      ? ids.map((i) => doc.words[i])
      : (all ? groups : [group]).flatMap((g) => {
          const words = g.lines.flat();
          if (scope === "Main word")
            return [words.find((w) => w.id === g.focus) ?? words[0]];
          return scope === "Whole line" ? (g.lines[index] ?? []) : words;
        }),
  );
  const busy = d && ["queued", "running"].includes(d.state);
  const selectedScale = current.styleOverride?.transform?.scale ?? 1;
  function scaleWord(value?: number) {
    const transform = { ...current.styleOverride?.transform };
    if (value === undefined) {
      delete transform.x;
      delete transform.y;
      delete transform.scale;
    } else transform.scale = value;
    change({
      ...doc,
      words: doc.words.map((word, i) =>
        i === selected
          ? { ...word, styleOverride: { ...word.styleOverride, transform } }
          : word,
      ),
    });
  }
  function place(layer: "behind" | "front") {
    change({
      ...doc,
      depth: layer === "behind" || doc.depth,
      words: doc.words.map((w) =>
        target.has(w)
          ? { ...w, styleOverride: { ...w.styleOverride, layer } }
          : w,
      ),
    });
  }
  const titleExists = doc.overlays?.some(
    (o) =>
      defaultTitle(o) && o.startMs === group.start && o.endMs === group.end,
  );
  function title() {
    if (titleExists) return;
    const o = {
      id: crypto.randomUUID(),
      kind: "text" as const,
      text: current.text.replace(/[.,!?]+$/, "").toUpperCase() || current.text,
      startMs: group.start,
      endMs: group.end,
      x: 50,
      y: 26,
      size: Math.min(248, Math.round(1460 / current.text.length)),
      color: "#ff5247",
      styleOverride: { layer: "behind" as const },
    };
    change({
      ...doc,
      showDepthTitles: true,
      depth: true,
      overlays: [...(doc.overlays ?? []), o],
    });
  }
  return (
    <section className="depthPanel">
      <div className="depthCard">
        <header>
          <ScanFace size={23} /> Behind person
          <button
            type="button"
            role="switch"
            aria-label="Behind person"
            aria-checked={!!doc.depth}
            disabled={!doc.depth && !d?.mask}
            onClick={() =>
              change(doc.depth ? { ...doc, depth: false } : enableDepth(doc))
            }
          >
            <span />
          </button>
        </header>
        <label className="depthPosition">
          Auto-fit depth text
          <input
            type="checkbox"
            checked={doc.protectWords ?? true}
            onChange={(e) => change({ ...doc, protectWords: e.target.checked })}
          />
        </label>
        {doc.protectWords !== false ? (
          <>
            <div className="depthGrid" aria-label="Depth placement">
              <button
                aria-pressed={doc.depthMode !== "clear"}
                onClick={() =>
                  change({
                    ...(d?.mask && !doc.depth ? enableDepth(doc) : doc),
                    depthMode: "overlap",
                    followHead: true,
                  })
                }
              >
                Overlap
              </button>
              <button
                aria-pressed={doc.depthMode === "clear"}
                onClick={() =>
                  change({
                    ...(d?.mask && !doc.depth ? enableDepth(doc) : doc),
                    depthMode: "clear",
                  })
                }
              >
                Keep clear
              </button>
            </div>
            <small>
              {doc.depthMode === "clear"
                ? "Fit the words in open background space."
                : "The speaker hides the part of each headline they cross."}
            </small>
            {d?.mask && (
              <label className="depthPosition">
                Anchor to speaker
                <input
                  type="checkbox"
                  checked={doc.followHead ?? true}
                  onChange={(e) =>
                    change({ ...doc, followHead: e.target.checked })
                  }
                />
              </label>
            )}

            {doc.followHead !== false && doc.depthMode !== "clear" && (
              <label className="depthPosition">
                Headline overlap <span>{doc.depthOverlap ?? 46}%</span>
                <input
                  aria-label="Headline overlap"
                  type="range"
                  min="0"
                  max="100"
                  value={doc.depthOverlap ?? 46}
                  onChange={(e) =>
                    change({ ...doc, depthOverlap: e.target.valueAsNumber })
                  }
                />
              </label>
            )}
            {doc.depthOverlap !== undefined && doc.depthMode !== "clear" && (
              <button
                onClick={() =>
                  change({ ...doc, depthOverlap: undefined, followHead: true })
                }
              >
                Reset overlap
              </button>
            )}
          </>
        ) : (
          <small>Use saved positions with the moving person mask.</small>
        )}
      </div>
      {d?.mask && doc.depth && (
        <div className="depthCard">
          <div className="depthRow">
            <strong>Selected · {current.text}</strong>
            <button type="button" onClick={() => scaleWord()}>
              Reset position &amp; size
            </button>
          </div>
          <label className="depthPosition">
            Word size <span>{Math.round(selectedScale * 100)}%</span>
            <input
              aria-label="Depth word size"
              type="range"
              min={25}
              max={300}
              step={1}
              value={Math.round(selectedScale * 100)}
              onChange={(e) => scaleWord(e.target.valueAsNumber / 100)}
            />
          </label>
          <small>
            Drag a word or its corner in the preview.{" "}
            {doc.protectWords !== false && doc.depthMode === "clear"
              ? "Switch to overlap to move the word behind the speaker."
              : "The speaker hides any letters underneath."}
          </small>
        </div>
      )}
      {(doc.template.mode === "split" || doc.mix?.behind) && (
        <div className="depthCard">
          <strong>{doc.template.name}</strong>
          {doc.mix?.behind && (
            <label className="depthPosition">
              Separate headline
              <input
                type="checkbox"
                checked={doc.separateHeadline ?? true}
                onChange={(e) =>
                  change({ ...doc, separateHeadline: e.target.checked })
                }
              />
            </label>
          )}
          {(["Headline", "Captions"] as const).map((label, i) => {
            const y = i
              ? (doc.depthCaptionY ??
                tracks[doc.template.id]?.subtitle ??
                (doc.template.id === "estate-split"
                  ? 60
                  : doc.mix?.behind ||
                      /^(moonshot|whitestair|reel|captions)-/.test(
                        doc.template.id,
                      )
                    ? 62
                    : 74))
              : doc.template.layout.position;
            return (
              <label className="depthPosition" key={label}>
                {label} <span>{y}%</span>
                <input
                  type="range"
                  min="10"
                  max="90"
                  value={y}
                  onChange={(e) => {
                    const position = Number(e.target.value);
                    change(
                      i
                        ? { ...doc, depthCaptionY: position }
                        : {
                            ...doc,
                            followHead: false,
                            template: {
                              ...doc.template,
                              layout: { ...doc.template.layout, position },
                            },
                          },
                    );
                  }}
                />
              </label>
            );
          })}
        </div>
      )}
      <div className="depthCard">
        {(references.has(doc.template.id) ||
          doc.template.depthEffect.enabled) &&
          doc.overlays?.some(defaultTitle) && (
            <label className="depthPosition">
              Show earlier depth titles
              <input
                type="checkbox"
                checked={!!doc.showDepthTitles}
                onChange={(e) =>
                  change({ ...doc, showDepthTitles: e.target.checked })
                }
              />
            </label>
          )}
        {d?.mask && (
          <label className="depthPosition">
            Background
            <select
              aria-label="Speaker background"
              value={doc.backdrop ?? ""}
              onChange={(e) =>
                change({
                  ...doc,
                  backdrop: (e.target.value || undefined) as
                    Backdrop | undefined,
                  depth: !!e.target.value || doc.depth,
                })
              }
            >
              <option value="">Original footage</option>
              {backgrounds.map((bg) => (
                <option key={bg}>{bg}</option>
              ))}
            </select>
          </label>
        )}
        <div className="depthGrid" aria-label="Mask provider">
          {(["modnet", "veed"] as const).map((id) => (
            <button
              key={id}
              aria-pressed={(doc.maskProvider ?? "modnet") === id}
              disabled={!!busy || create.isPending}
              onClick={() => {
                if (id !== (doc.maskProvider ?? "modnet"))
                  change({ ...doc, maskProvider: id, depth: false });
              }}
            >
              {id === "veed" ? "VEED · Refined" : "MODNet · Free"}
            </button>
          ))}
        </div>
        {doc.maskProvider === "veed" && d?.fallback && (
          <>
            <p role="status">
              VEED unavailable. Using free MODNet. Any coin charge was refunded.
            </p>
            {d.veedAvailable && !busy && (
              <button
                onClick={() => create.mutate(d.retryCost)}
                disabled={create.isPending}
              >
                Retry VEED · {d.retryCost} coin{d.retryCost === 1 ? "" : "s"}
              </button>
            )}
          </>
        )}
        {d?.mask ? (
          <p>
            Mask ready · Free to reuse
            {!doc.depth ? " · Turn on Behind person to preview." : ""}
          </p>
        ) : busy ? (
          <>
            <p>
              {d.stage || "Queued"} · {d.progress}%
            </p>
            <progress value={d.progress} max="100" />
          </>
        ) : (
          <>
            <p>
              {doc.maskProvider === "veed" && !d?.fallback
                ? d?.veedAvailable
                  ? d.r2 === "configured"
                    ? "VEED reads a silent copy through a private Cloudflare R2 link. The copy is removed after processing. Free MODNet takes over on failure."
                    : "Send a silent copy directly to VEED for refined edges. MODNet takes over for free if VEED fails."
                  : d?.veedConfigured
                    ? d.r2 === "incomplete"
                      ? "R2 setup is incomplete. MODNet is available for free."
                      : "Connect Cloudflare R2 or configure an HTTPS video link for VEED. MODNet is available locally."
                    : "VEED requires a server API key. Choose MODNet for free local processing."
                : d?.fallback
                  ? "Select MODNet to retry locally."
                  : "Process on this server with MODNet. No footage is sent to VEED."}
            </p>
            {d?.error && (
              <p role="alert">
                {d.error}{" "}
                {d.state === "failed" ? "Any charge was refunded." : ""}
              </p>
            )}
            {d &&
              (doc.maskProvider !== "veed" || d.veedAvailable) &&
              !d.fallback && (
                <button
                  className="primary"
                  disabled={create.isPending}
                  onClick={() => create.mutate(d.cost)}
                >
                  {d.cost
                    ? "Create mask · " +
                      d.cost +
                      " coin" +
                      (d.cost === 1 ? "" : "s")
                    : "Create mask · Free"}
                </button>
              )}
          </>
        )}
        {error && (
          <button onClick={() => status.reload()}>
            Refresh · {error.message}
          </button>
        )}
      </div>
      <div className="depthRow">
        <strong>Caption layer</strong>
        <small>
          {target.size} {target.size === 1 ? "word" : "words"}
        </small>
      </div>
      <div className="depthGrid">
        {["Main word", "Whole line", "Selection", "Phrase"].map((s) => (
          <button key={s} aria-pressed={scope === s} onClick={() => set(s)}>
            {s}
          </button>
        ))}
      </div>
      {scope !== "Selection" && (
        <div className="depthGrid">
          {["This clip", "Whole sequence"].map((v, i) => (
            <button
              key={v}
              aria-pressed={all === !!i}
              onClick={() => every(!!i)}
            >
              {v}
            </button>
          ))}
        </div>
      )}
      <p>
        {scope === "Whole line" && all
          ? "Line " + (index + 1) + " wherever present · "
          : ""}
        {Array.from(target)
          .slice(0, 8)
          .map((w) => w.text)
          .join(" ")}
        {target.size > 8 ? " …" : ""}
      </p>
      <div className="depthGrid">
        <button
          disabled={!d?.mask}
          className="primary"
          onClick={() => place("behind")}
        >
          Send behind
        </button>
        <button onClick={() => place("front")}>Bring forward</button>
      </div>
      <button
        className="depthTitle"
        disabled={
          !d?.mask ||
          titleExists ||
          current.text.length > 12 ||
          (doc.overlays?.length ?? 0) >= 500
        }
        onClick={title}
      >
        <Layers3 size={16} />{" "}
        {titleExists ? "Depth title added" : "Add depth title"}
      </button>
      <p>
        Make a large title from a short selected word. Adjust its position in
        the overlay track.
      </p>
    </section>
  );
}

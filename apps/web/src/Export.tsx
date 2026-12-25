import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import {
  ArrowDownToLine,
  Film,
  ArrowUpRight,
  X,
  Check,
  RotateCcw,
} from "lucide-react";
import {
  dimensions,
  ratios,
  sizes,
  type Settings,
} from "../../../packages/composition/output";
type Range = Pick<Settings, "ratio" | "size" | "start" | "end">;
export function exportState(width: number, height: number, duration: number) {
  return create<
    Range & {
      open: boolean;
      change: (v: Partial<Range & { open: boolean }>) => void;
    }
  >()(
    immer((set) => ({
      open: false,
      ratio: width === height ? "1:1" : width > height ? "16:9" : "9:16",
      size: 1080,
      start: 0,
      end: duration,
      change: (v) =>
        set((state) => {
          Object.assign(state, v);
        }),
    })),
  );
}
type Job = {
  id: string;
  settings: Settings;
  progress: number;
  state: string;
  stage: string;
  error?: string;
  created: string;
};
const stamp = (f: number) => (f / 30).toFixed(2);
export function ExportPanel({
  url,
  store,
  version,
  transcript,
  duration,
  frame,
  disabled,
  go,
}: {
  url: string;
  store: ReturnType<typeof exportState>;
  version: number;
  transcript: string;
  duration: number;
  frame: number;
  disabled: boolean;
  go: (f: number) => void;
}) {
  const { ratio, size, start, end, change } = store();
  const { width, height } = dimensions(ratio, size);
  const client = useQueryClient();
  const [offline, setOffline] = useState(false);
  const key = ["exports", url];
  const jobs = useQuery<Job[]>({
    queryKey: key,
    queryFn: async ({ signal }) => {
      const r = await fetch(url, { signal });
      if (!r.ok) throw Error("Cannot load exports.");
      return r.json();
    },
    refetchInterval: offline ? 4000 : false,
  });
  useEffect(() => {
    const stream = new EventSource(url + "/events");
    stream.onmessage = (e) => {
      setOffline(false);
      client.setQueryData(["exports", url], JSON.parse(e.data));
    };
    stream.onerror = () => setOffline(true);
    return () => stream.close();
  }, [url, client]);
  const submit = useMutation({
    mutationFn: async (format: "mp4" | "srt" | "vtt") => {
      const body = {
        version,
        transcript,
        start,
        end,
        ...(format === "mp4" ? { size, ratio } : { format }),
      };
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!r.ok) throw Error((await r.json()).error || "Export failed.");
      if (format === "mp4") {
        const job = await r.json();
        client.setQueryData<Job[]>(key, (old = []) =>
          [job, ...old.filter((j) => j.id !== job.id)].slice(0, 10),
        );
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(await r.blob());
        a.download = "captions." + format;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      }
    },
  });
  const active = jobs.data?.find((j) =>
    ["running", "queued"].includes(j.state),
  );
  const blocked = disabled || submit.isPending || start >= end;
  return (
    <div className="delivery">
      <div className="row">
        <h2>Export</h2>
        <button
          aria-label="Close export"
          onClick={() => change({ open: false })}
        >
          <X />
        </button>
      </div>
      <h4>Frame shape</h4>
      <div className="formats">
        {ratios.map((r) => (
          <button
            key={r}
            aria-pressed={r === ratio}
            onClick={() => change({ ratio: r })}
          >
            <i
              style={{
                aspectRatio: r.replace(":", "/"),
                height: r === "16:9" ? 14 : 21,
              }}
            />
            {r}
          </button>
        ))}
      </div>
      <p>Center crop shown in preview</p>
      <div className="row">
        <h4>Resolution</h4>
        <small>
          {width} × {height}
        </small>
      </div>
      <div className="formats">
        {sizes.map((s) => (
          <button
            key={s}
            aria-pressed={s === size}
            onClick={() => change({ size: s })}
          >
            {s}p
          </button>
        ))}
      </div>
      <div className="row">
        <h4>Range · {stamp(end - start)} s</h4>
        <button onClick={() => change({ start: 0, end: duration })}>
          Full video
        </button>
      </div>
      <div className="rail">
        <i
          style={{
            left: (start / duration) * 100 + "%",
            width: ((end - start) / duration) * 100 + "%",
          }}
        />
        <b style={{ left: (frame / duration) * 100 + "%" }} />
      </div>
      <div className="formats">
        <button
          disabled={frame >= end}
          onClick={() => change({ start: frame })}
        >
          Set in · {stamp(start)}
        </button>
        <button
          disabled={frame < start}
          onClick={() => change({ end: frame + 1 })}
        >
          Set out · {stamp(end)}
        </button>
      </div>
      <p>Move the playhead to set the first and last frames.</p>
      <button
        className="primary"
        disabled={blocked || !!active || jobs.isPending}
        onClick={() => submit.mutate("mp4")}
      >
        <Film />
        {active
          ? "Export in progress"
          : disabled
            ? "Waiting for save"
            : "Render MP4"}
        <ArrowUpRight />
      </button>
      <div className="formats">
        {(["srt", "vtt"] as const).map((f) => (
          <button key={f} disabled={blocked} onClick={() => submit.mutate(f)}>
            <ArrowDownToLine />
            {f.toUpperCase()}
          </button>
        ))}
      </div>
      {submit.error && <p role="alert">{submit.error.message}</p>}
      {jobs.error && (
        <button onClick={() => jobs.refetch()}>Reload exports</button>
      )}
      <div className="recent" aria-live="polite">
        {jobs.data?.map((j) => (
          <article key={j.id}>
            <div className="row">
              <strong>
                {j.settings.ratio} · {j.settings.size}p
              </strong>
              <small>
                v{j.settings.version} ·{" "}
                {stamp(j.settings.end - j.settings.start)} s
              </small>
            </div>
            {j.state === "succeeded" ? (
              <a href={url + "/" + j.id + "/download"} download>
                <Check />
                Download MP4
                <ArrowDownToLine />
              </a>
            ) : j.state === "failed" ? (
              <>
                <p role="alert">{j.error}</p>
                <button
                  onClick={() => {
                    const { start, end, size, ratio } = j.settings;
                    change({
                      start,
                      end: Math.min(end, duration),
                      size,
                      ratio,
                    });
                    go(start);
                  }}
                >
                  <RotateCcw />
                  Restore settings to retry
                </button>
              </>
            ) : (
              <>
                <div className="row">
                  {j.stage || "Queued"}
                  <strong>{j.progress}%</strong>
                </div>
                <progress value={j.progress} max={100} />
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Player } from "@remotion/player";
import { ArrowLeft, ChevronDown, Download } from "lucide-react";
import { formatTimecode } from "@subscript/shared";
import { CaptionComposition } from "@subscript/shared/effects/components";
import { isEffectStyleOverlaySafe } from "@subscript/shared/effects/presets";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";

const DEFAULT_FPS = 30;
const EXPORT_FRAME_RATES = [24, 30, 60];

const EXPORT_FORMATS = [
  { id: "mp4", label: "MP4 video", description: "Captioned video, ready to publish", tag: "H.264" },
  { id: "overlay", label: "Transparent overlay", description: "For compositing in Premiere or Resolve", tag: "PRORES 4444" },
  { id: "srt", label: "SRT subtitles", description: "Timed text for any video platform", tag: ".SRT" },
];

const RESOLUTION_LABELS = {
  "720p": "720 × 1280",
  "1080p": "1080 × 1920",
  "1080p-landscape": "1920 × 1080",
  "1080p-square": "1080 × 1080",
  "4k": "2160 × 3840",
};

const RESOLUTION_PIXELS = {
  "720p": 720 * 1280,
  "1080p": 1080 * 1920,
  "1080p-landscape": 1920 * 1080,
  "1080p-square": 1080 * 1080,
  "4k": 2160 * 3840,
};

const H264_MBPS = {
  "720p": 4,
  "1080p": 7,
  "1080p-landscape": 7,
  "1080p-square": 6,
  "4k": 34,
};

const QUALITY_FACTOR = { draft: 0.55, standard: 1, high: 1.7 };

function resolutionForAspect(aspectRatio) {
  if (aspectRatio === "landscape") return "1080p-landscape";
  if (aspectRatio === "square") return "1080p-square";
  return "1080p";
}

function aspectForStyle(style) {
  const ratio = style?.aspectRatio || "portrait";
  if (ratio === "landscape") return { css: "16 / 9", width: 1920, height: 1080 };
  if (ratio === "square") return { css: "1 / 1", width: 1080, height: 1080 };
  return { css: "9 / 16", width: 1080, height: 1920 };
}

function estimateSize({ format, resolution, quality, fps, durationMs }) {
  const seconds = Math.max(1, (durationMs || 0) / 1000);
  if (format === "srt") return Math.round(seconds * 42 + 320);
  if (format === "overlay") {
    const frames = Math.ceil(seconds * fps);
    return Math.round((RESOLUTION_PIXELS[resolution] || RESOLUTION_PIXELS["1080p"]) * frames * 0.68);
  }
  const mbps = (H264_MBPS[resolution] || H264_MBPS["1080p"]) * (QUALITY_FACTOR[quality] || 1);
  return Math.round(((mbps + 0.192) * seconds * 1_000_000) / 8);
}

function formatBytes(bytes) {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function statusLabel(status) {
  if (status === "ready") return "Ready";
  if (status === "failed") return "Failed";
  if (status === "cancelled") return "Cancelled";
  if (status === "processing") return "Rendering";
  return "Queued";
}

export default function ExportScreen() {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [format, setFormat] = useState("mp4");
  const [resolution, setResolution] = useState("1080p");
  const [quality, setQuality] = useState("standard");
  const [frameRate, setFrameRate] = useState(DEFAULT_FPS);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exports, setExports] = useState([]);
  const [error, setError] = useState(null);
  const [overlayBlocked, setOverlayBlocked] = useState(false);
  const [backgroundSaving, setBackgroundSaving] = useState(false);
  const [project, setProject] = useState(null);
  const [video, setVideo] = useState(null);
  const [captions, setCaptions] = useState([]);
  const [style, setStyle] = useState({});
  const [overlays, setOverlays] = useState([]);
  const [layoutRanges, setLayoutRanges] = useState([]);
  const [readyExportId, setReadyExportId] = useState(null);
  const aliveRef = useRef(true);
  const pollTimerRef = useRef(null);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      if (pollTimerRef.current) clearTimeout(pollTimerRef.current);
    };
  }, []);

  const loadExports = useCallback(async () => {
    try {
      const data = await api.get(`/api/projects/${projectId}/exports`);
      if (!aliveRef.current) return;
      setExports(data.items || []);
    } catch (err) {
      if (aliveRef.current) setError(err.message || "Could not load previous exports.");
    }
  }, [projectId]);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get(`/api/projects/${projectId}`),
      api.get(`/api/projects/${projectId}/exports`),
    ])
      .then(([detail, exportList]) => {
        if (!active) return;
        const projectStyle = detail.style || {};
        const projectCaptions = detail.transcript?.captions || [];
        setProject(detail.project || null);
        setVideo(detail.video || null);
        setStyle(projectStyle);
        setCaptions(projectCaptions);
        setOverlays(detail.project?.overlays || []);
        setLayoutRanges(detail.project?.layoutRanges || []);
        setExports(exportList.items || []);
        setResolution(resolutionForAspect(projectStyle.aspectRatio));
        const hasVideoEffectOverride = projectCaptions.some((caption) => (
          !isEffectStyleOverlaySafe(caption.styleOverride, projectStyle) ||
          (caption.words || []).some((word) => !isEffectStyleOverlaySafe(word.styleOverride, projectStyle))
        ));
        setOverlayBlocked(!isEffectStyleOverlaySafe(projectStyle) || hasVideoEffectOverride);
      })
      .catch((err) => {
        if (active) setError(err.message || "Could not load this project.");
      });
    return () => {
      active = false;
    };
  }, [projectId]);

  useEffect(() => {
    if (overlayBlocked && format === "overlay") setFormat("mp4");
  }, [format, overlayBlocked]);

  const durationMs = video?.durationMs || project?.durationMs || 0;
  const composition = useMemo(() => aspectForStyle(style), [style]);
  const durationInFrames = Math.max(frameRate, Math.ceil((Math.max(300, durationMs) / 1000) * frameRate));
  const playerProps = useMemo(
    () => ({
      captions,
      style: style || {},
      overlays,
      layoutRanges,
      videoSrc: video?.url || null,
      durationMs: Math.max(300, durationMs),
      fps: frameRate,
      editorControls: null,
      previewTransform: null,
    }),
    [captions, style, overlays, layoutRanges, video?.url, durationMs, frameRate]
  );

  const matchingReady = useMemo(
    () => exports.find((item) => (
      item.status === "ready" &&
      item.format === format &&
      item.resolution === resolution &&
      item.quality === quality &&
      (item.fps || DEFAULT_FPS) === frameRate
    )) || null,
    [exports, format, resolution, quality, frameRate]
  );
  const estimatedBytes = estimateSize({ format, resolution, quality, fps: frameRate, durationMs });

  const pollExport = useCallback(async (exportId) => {
    try {
      const data = await api.get(`/api/projects/${projectId}/exports/${exportId}`);
      if (!aliveRef.current) return;
      setProgress(data.progress || 0);
      if (data.status === "ready") {
        setExporting(false);
        setProgress(100);
        setReadyExportId(data.id);
        loadExports();
        return;
      }
      if (data.status === "failed" || data.status === "cancelled") {
        setExporting(false);
        setError(data.error?.message || "The render failed. Try a lower resolution.");
        loadExports();
        return;
      }
      pollTimerRef.current = setTimeout(() => pollExport(exportId), 1200);
    } catch (err) {
      if (!aliveRef.current) return;
      setError(err.message || "Lost track of the export. Check previous exports.");
      setExporting(false);
    }
  }, [projectId, loadExports]);

  const handleExport = async () => {
    if (exporting || backgroundSaving) return;
    setExporting(true);
    setProgress(0);
    setError(null);
    setReadyExportId(null);
    try {
      const result = await api.post(`/api/projects/${projectId}/exports`, {
        format,
        resolution,
        quality,
        fps: frameRate,
      });
      const created = result.export;
      if (!created?.id) throw new Error("The server did not return an export record.");
      if (created.status === "ready") {
        setExporting(false);
        setProgress(100);
        setReadyExportId(created.id);
        loadExports();
        return;
      }
      if (created.status === "failed") {
        setExporting(false);
        setError(created.error?.message || "The render failed.");
        loadExports();
        return;
      }
      pollExport(created.id);
    } catch (err) {
      setError(err.message || "Could not start the export.");
      setExporting(false);
    }
  };

  const changeCanvasBackground = async (value) => {
    const previousStyle = style;
    const nextStyle = { ...style, canvasBackground: value };
    setStyle(nextStyle);
    setBackgroundSaving(true);
    try {
      const result = await api.put(`/api/projects/${projectId}/editor`, {
        captions,
        style: nextStyle,
        overlays,
        layoutRanges,
        version: project?.editorVersion ?? 0,
      });
      setProject((current) => current ? { ...current, editorVersion: result.version } : current);
      setError(null);
    } catch (err) {
      setStyle(previousStyle);
      setError(err.message || "Could not save the export background.");
    } finally {
      setBackgroundSaving(false);
    }
  };

  const handleDownload = async (exportId) => {
    try {
      const data = await api.get(`/api/projects/${projectId}/exports/${exportId}/download`);
      window.open(data.url, "_blank", "noopener");
    } catch (err) {
      setError(err.message || "Could not create a download link.");
    }
  };

  const selectedFormat = EXPORT_FORMATS.find((item) => item.id === format);
  const readyExport = exports.find((item) => item.id === readyExportId) || null;
  const summarySize = readyExport?.sizeBytes || matchingReady?.sizeBytes || estimatedBytes;

  return (
    <div className="app-page export-page">
      <header className="page-header compact">
        <div>
          <button className="back-link" onClick={() => navigate(`/app/projects/${projectId}/edit`)}>
            <ArrowLeft size={15} /> Back to editor
          </button>
          <h1>Export your final.</h1>
        </div>
      </header>
      <div className="export-grid">
        <div className="export-options">
          <span className="label">CHOOSE A FORMAT</span>
          {EXPORT_FORMATS.map((item) => (
            <button
              key={item.id}
              className={format === item.id ? "selected" : ""}
              disabled={item.id === "overlay" && overlayBlocked}
              onClick={() => setFormat(item.id)}
            >
              <span className="radio"><span /></span>
              <div><b>{item.label}</b><p>{item.description}</p></div>
              <small>{item.tag}</small>
            </button>
          ))}
          {overlayBlocked && (
            <p className="export-format-note" role="status">
              Transparent overlay is unavailable because the selected caption effect needs its source video. Choose MP4 instead.
            </p>
          )}
          {format !== "srt" && (
            <div className="export-settings">
              <label className="field">
                <span>Video background</span>
                <div className="select-wrap">
                  <select
                    aria-label="Video background"
                    value={format === "overlay" ? "transparent" : style.canvasBackground || "original"}
                    disabled={backgroundSaving || (format === "overlay" && overlayBlocked)}
                    onChange={(event) => {
                      if (event.target.value === "transparent") {
                        setFormat("overlay");
                        return;
                      }
                      if (format === "overlay") setFormat("mp4");
                      changeCanvasBackground(event.target.value);
                    }}
                  >
                    <option value="original">None (original footage)</option>
                    <option value="green">Green screen</option>
                    <option value="blue">Blue screen</option>
                    <option value="black">Black</option>
                    <option value="transparent" disabled={overlayBlocked}>Transparent overlay</option>
                  </select>
                  <ChevronDown size={14} />
                </div>
                {format === "overlay" && <small>Transparent mode uses the overlay export format and alpha.</small>}
              </label>
              <label className="field">
                <span>Frame rate</span>
                <div className="select-wrap">
                  <select value={frameRate} onChange={(event) => setFrameRate(Number(event.target.value))}>
                    {EXPORT_FRAME_RATES.map((rate) => (
                      <option key={rate} value={rate}>{rate} fps</option>
                    ))}
                  </select>
                  <ChevronDown size={14} />
                </div>
              </label>
              <label className="field">
                <span>Resolution</span>
                <div className="select-wrap">
                  <select value={resolution} onChange={(event) => setResolution(event.target.value)}>
                    <option value="720p">720p</option>
                    <option value="1080p">1080 × 1920</option>
                    <option value="1080p-landscape">1920 × 1080</option>
                    <option value="1080p-square">1080 × 1080</option>
                    <option value="4k">2160 × 3840 (4K)</option>
                  </select>
                  <ChevronDown size={14} />
                </div>
              </label>
              <label className="field">
                <span>Quality</span>
                <div className="select-wrap">
                  <select value={quality} onChange={(event) => setQuality(event.target.value)}>
                    <option value="draft">Draft</option>
                    <option value="standard">Standard</option>
                    <option value="high">High</option>
                  </select>
                  <ChevronDown size={14} />
                </div>
              </label>
            </div>
          )}
        </div>
        <aside className="export-summary">
          <div className="export-preview" style={{ aspectRatio: composition.css }}>
            {video?.url ? (
              <Player
                component={CaptionComposition}
                inputProps={playerProps}
                durationInFrames={durationInFrames}
                fps={frameRate}
                compositionWidth={Math.round(composition.width * 0.34)}
                compositionHeight={Math.round(composition.height * 0.34)}
                controls
                clickToPlay
                acknowledgeRemotionLicense
                style={{ width: "100%", height: "100%" }}
              />
            ) : (
              <div className="stage-empty">
                <b>Source video unavailable</b>
                <span>The file may have expired. Re-upload to export.</span>
              </div>
            )}
          </div>
          <div className="export-meta">
            <span>{selectedFormat?.label || "MP4 video"} · {format === "srt" ? "SRT" : RESOLUTION_LABELS[resolution] || resolution}</span>
            <b>{project?.title || "Untitled project"}</b>
            <small>
              {format === "srt"
                ? `${captions.reduce((sum, caption) => sum + (caption.words?.length || 0), 0)} words · ${formatTimecode(durationMs)}`
                : readyExport || matchingReady
                  ? `Rendered · ${formatBytes(summarySize)}`
                  : `Estimated ${formatBytes(summarySize)} · ${formatTimecode(durationMs)}`}
            </small>
          </div>
          <Button className="wide" loading={exporting} onClick={handleExport} disabled={exporting || backgroundSaving || !captions.length}>
            {exporting ? `Rendering ${format === "srt" ? "subtitles" : "video"}` : "Export now"} {!exporting && <Download size={15} />}
          </Button>
          {exporting && (
            <div className="export-progress">
              <div><span>{format === "srt" ? "Writing subtitles" : "Rendering captions"}</span><b>{progress}%</b></div>
              <div className="progress"><span style={{ width: `${progress}%` }} /></div>
            </div>
          )}
          {error && <p className="export-error" role="alert">{error}</p>}
          {readyExport && !exporting && (
            <div className="export-ready" role="status">
              <span>{readyExport.format.toUpperCase()} ready</span>
              <Button variant="quiet" size="sm" onClick={() => handleDownload(readyExport.id)}>
                <Download size={15} /> Download
              </Button>
            </div>
          )}
          <div className="export-history">
            <span className="label">PREVIOUS EXPORTS</span>
            {exports.length === 0 ? (
              <p className="export-empty">No exports yet</p>
            ) : (
              exports.slice(0, 6).map((item) => (
                <div key={item.id} className="export-history-row">
                  <span>{item.format.toUpperCase()}</span>
                  <span>{RESOLUTION_LABELS[item.resolution] || item.resolution}</span>
                  <span className={`status-badge ${item.status}`}>{statusLabel(item.status)}</span>
                  <span>{item.sizeBytes ? formatBytes(item.sizeBytes) : "—"}</span>
                  {item.status === "ready" ? (
                    <button type="button" className="export-download" onClick={() => handleDownload(item.id)} aria-label="Download export">
                      <Download size={14} />
                    </button>
                  ) : (
                    <span className="export-download" aria-hidden />
                  )}
                  {item.status === "failed" && item.error?.message && (
                    <small className="export-history-error">{item.error.message}</small>
                  )}
                </div>
              ))
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

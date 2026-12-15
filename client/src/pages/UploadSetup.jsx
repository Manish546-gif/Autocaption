import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Check,
  ChevronDown,
  UploadCloud,
  Sparkles,
  Folder,
} from "lucide-react";
import { CAPTION_SCRIPTS, LANGUAGES, LIMITS } from "@subscript/shared/constants";
import { estimateTokenMinutes } from "@subscript/shared";
import { api, completeUploadSession, uploadFile } from "../lib/api.js";
import { useAuth } from "../lib/auth.jsx";
import { Button } from "../components/ui/Button.jsx";

function formatDuration(ms) {
  if (!ms) return "—";
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatSize(bytes) {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadSetup() {
  const navigate = useNavigate();
  const { availableSeconds } = useAuth();
  const [uploaded, setUploaded] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [language, setLanguage] = useState("hinglish");
  const [script, setScript] = useState("roman");
  const [context, setContext] = useState("");
  const [style, setStyle] = useState("editorial");
  const [sessionId, setSessionId] = useState(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [uploadInfo, setUploadInfo] = useState(null);
  const [localDurationMs, setLocalDurationMs] = useState(0);
  const [clients, setClients] = useState([]);
  const [clientId, setClientId] = useState("");
  const fileInputRef = useRef(null);
  const previewUrlRef = useRef("");

  useEffect(() => {
    let active = true;
    api
      .get("/api/clients")
      .then((data) => {
        if (active) setClients(data.items || []);
      })
      .catch(() => {
        if (active) setClients([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
  }, []);

  /**
   * Read the duration of a local file in the browser so the setup screen can
   * estimate the token cost before the upload starts. The server probes the
   * file again with ffprobe — this is an estimate, not the authority.
   */
  const readDurationMs = (url) =>
    new Promise((resolve) => {
      const video = document.createElement("video");
      const finish = (value) => {
        video.removeAttribute("src");
        video.load();
        resolve(value);
      };
      video.preload = "metadata";
      video.onloadedmetadata = () => {
        const duration = Number.isFinite(video.duration) ? video.duration : 0;
        finish(duration > 0 ? Math.round(duration * 1000) : null);
      };
      video.onerror = () => finish(null);
      video.src = url;
    });

  const handleFileSelect = useCallback(async (selected) => {
    if (!selected) return;
    if (!selected.type.startsWith("video/")) {
      setUploadError("Please select a video file");
      return;
    }
    if (selected.size > LIMITS.MAX_UPLOAD_BYTES) {
      setUploadError("File must be 1 GB or smaller");
      return;
    }

    setUploading(true);
    setUploadError("");
    setUploadProgress(0);
    setFile(selected);
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = URL.createObjectURL(selected);
    setPreviewUrl(previewUrlRef.current);

    try {
      // Any length is accepted: the cost estimate below reflects the real
      // duration and the reservation is made against that amount.
      const durationMs = await readDurationMs(previewUrlRef.current);
      if (durationMs) setLocalDurationMs(durationMs);

      const session = await api.post("/api/uploads/session", {
        filename: selected.name,
        mime: selected.type,
        sizeBytes: selected.size,
      });
      setSessionId(session.uploadId);

      await uploadFile(session.uploadId, selected, setUploadProgress);

      const info = await completeUploadSession(session.uploadId);
      setUploadInfo(info);
      setUploaded(true);
      setUploadProgress(100);
    } catch (err) {
      setUploadError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFileSelect(dropped);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleClickUpload = () => fileInputRef.current?.click();

  const handleFileInputChange = (e) => {
    const picked = e.target.files[0];
    if (picked) handleFileSelect(picked);
    e.target.value = "";
  };

  const handleRemoveFile = () => {
    setUploaded(false);
    setSessionId(null);
    setUploadInfo(null);
    setLocalDurationMs(0);
    setFile(null);
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = "";
    setPreviewUrl("");
    setUploadProgress(0);
    setUploadError("");
  };

  const handleContinue = async () => {
    if (!sessionId || creating) return;
    setCreating(true);
    setUploadError("");
    try {
      const result = await api.post("/api/projects", {
        title: file?.name?.replace(/\.[^/.]+$/, "") || "Untitled Project",
        uploadId: sessionId,
        language,
        script,
        templateId: style,
        context,
        clientId: clientId || null,
      });
      navigate(`/app/projects/${result.project.id}/processing`);
    } catch (err) {
      setUploadError(err.message || "Failed to create project");
    } finally {
      setCreating(false);
    }
  };

  const durationMs = uploadInfo?.durationMs || localDurationMs || 0;
  const costMinutes = durationMs ? estimateTokenMinutes(durationMs) : 0;
  const remainingMinutes = Math.max(0, Math.floor(availableSeconds / 60) - costMinutes);

  return (
    <div className="app-page setup-page">
      <header className="page-header compact">
        <div><span className="label">NEW PROJECT / 01</span><h1>Upload & direct</h1></div>
        <Button variant="quiet" onClick={() => navigate("/app")}><X size={17} /> Close</Button>
      </header>
      <div className="setup-grid">
        <div className="setup-main">
          <section className="setup-section">
            <div className="setup-title"><span>01</span><div><h2>Add your cut</h2><p>Use the final picture lock for the best timing.</p></div></div>
            {!uploaded ? (
              <div className="dropzone" onDrop={handleDrop} onDragOver={handleDragOver} onClick={handleClickUpload}>
                <input ref={fileInputRef} type="file" accept="video/*" onChange={handleFileInputChange} style={{ display: "none" }} />
                {uploading ? (
                  <div>
                    <div className="spinner" style={{ width: 48, height: 48, marginBottom: 17 }} />
                    <b>Uploading... {uploadProgress}%</b>
                    <div className="progress" style={{ marginTop: 17 }}><span style={{ width: `${uploadProgress}%` }} /></div>
                    {uploadError && <p style={{ color: "#8a2b2b", marginTop: 12 }}>{uploadError}</p>}
                  </div>
                ) : (
                  <>
                    <span><UploadCloud size={23} /></span>
                    <b>Drop your video here</b>
                    <p>or click to choose a file</p>
                    <small>MP4, MOV, WebM · Max 4K · Up to 1 GB</small>
                  </>
                )}
              </div>
            ) : (
              <div className="uploaded-file">
                {previewUrl ? (
                  <video
                    src={previewUrl}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden
                    onLoadedMetadata={(event) => {
                      const media = event.currentTarget;
                      if (Number.isFinite(media.duration) && media.duration > 0) {
                        media.currentTime = Math.min(0.2, media.duration / 2);
                      }
                    }}
                  />
                ) : (
                  <span className="uploaded-file-placeholder" aria-hidden />
                )}
                <div><b>{file?.name || "Uploaded video"}</b><span>{formatSize(file?.size)} · {formatDuration(durationMs)}</span></div>
                <span className="upload-done"><Check size={15} /></span>
                <button onClick={handleRemoveFile} aria-label="Remove file"><X size={17} /></button>
              </div>
            )}
            {uploadError && !uploading && <p style={{ color: "#8a2b2b", marginTop: 12 }}>{uploadError}</p>}
          </section>
          <section className="setup-section">
            <div className="setup-title"><span>02</span><div><h2>Set the context</h2><p>Help the model listen like an editor.</p></div></div>
            <div className="form-grid">
              <label className="field">
                <span>Spoken language</span>
                <div className="select-wrap">
                  <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    {LANGUAGES.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                  </select>
                  <ChevronDown size={15} />
                </div>
              </label>
              <label className="field">
                <span>Caption script</span>
                <div className="select-wrap">
                  <select value={script} onChange={(e) => setScript(e.target.value)}>
                    {CAPTION_SCRIPTS.map((option) => (
                      <option key={option.id} value={option.id}>{option.label}</option>
                    ))}
                  </select>
                  <ChevronDown size={15} />
                </div>
              </label>
              <label className="field full">
                <span>Client folder <small>OPTIONAL</small></span>
                <div className="select-wrap">
                  <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
                    <option value="">No client</option>
                    {clients.map((client) => (
                      <option key={client.id} value={client.id}>{client.name}</option>
                    ))}
                  </select>
                  <ChevronDown size={15} />
                </div>
                {clients.length ? (
                  <small className="field-hint">
                    <Folder size={12} /> The client&apos;s custom word list is applied after
                    transcription.
                  </small>
                ) : (
                  <small className="field-hint">
                    <Folder size={12} /> No client folders yet — create one from the Clients page.
                  </small>
                )}
              </label>
              <label className="field full">
                <span>Names & useful context <small>OPTIONAL</small></span>
                <textarea
                  placeholder="e.g. names, places, the topic of the film, studio jargon…"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                />
              </label>
            </div>
          </section>
          <section className="setup-section">
            <div className="setup-title"><span>03</span><div><h2>Choose a starting style</h2><p>You can change everything in the editor.</p></div></div>
            <div className="style-options">
              {["Editorial", "Minimal", "Documentary"].map((s, index) => (
                <label className={style === s.toLowerCase() ? "selected" : ""} key={s}>
                  <input type="radio" name="style" checked={style === s.toLowerCase()} onChange={() => setStyle(s.toLowerCase())} />
                  <div className={`mini-style mini-${index}`}>
                    <span>{index === 2 ? "Kahani shuru." : "A story unfolds."}</span>
                  </div>
                  <b>{s}</b>
                </label>
              ))}
            </div>
          </section>
        </div>
        <aside className="order-summary">
          <span className="label">PROJECT ESTIMATE</span>
          <div className="estimate-row"><span>Video duration</span><b>{formatDuration(durationMs)}</b></div>
          <div className="estimate-row"><span>Processing</span><b>Standard</b></div>
          <div className="estimate-total"><span>Token cost</span><b>{uploaded ? `${costMinutes} min` : "—"}</b></div>
          <p>
            {uploaded
              ? `About ${remainingMinutes} of ${Math.floor(availableSeconds / 60)} minutes left after this job. Re-editing and re-exporting the same cut is free.`
              : "Pick a video to see the exact token cost."}
          </p>
          <Button className="wide" disabled={!uploaded || creating} loading={creating} onClick={handleContinue}>
            Create captions <Sparkles size={15} />
          </Button>
          <small><Check size={13} /> Your video stays private</small>
        </aside>
      </div>
    </div>
  );
}

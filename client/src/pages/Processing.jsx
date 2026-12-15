import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle2, Film } from "lucide-react";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";
import { Logo } from "../components/ui/Logo.jsx";

const STAGES = [
  { id: "queued", label: "Queued for transcription" },
  { id: "uploaded", label: "Video uploaded" },
  { id: "inspecting", label: "Reading the video" },
  { id: "thumbnail", label: "Preparing the preview" },
  { id: "transcribing", label: "Transcribing speech" },
  { id: "preparing", label: "Building caption timing" },
  { id: "ready", label: "Ready to edit" },
];

function stageIndex(stage) {
  const index = STAGES.findIndex((item) => item.id === stage);
  return index === -1 ? 0 : index;
}

export default function Processing() {
  const navigate = useNavigate();
  const { projectId } = useParams();
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState("uploaded");
  const [projectStatus, setProjectStatus] = useState(null);
  const [thumbnailUrl, setThumbnailUrl] = useState(null);
  const [error, setError] = useState(null);
  const [retrying, setRetrying] = useState(false);
  const [tick, setTick] = useState(0);

  const restart = useCallback(() => {
    setError(null);
    setProgress(0);
    setStage("uploaded");
    setTick((value) => value + 1);
  }, []);

  useEffect(() => {
    if (!projectId) return undefined;
    let cancelled = false;
    let timer;

    const pollJob = async () => {
      try {
        const data = await api.get(`/api/projects/${projectId}/state`);
        if (cancelled) return;
        setProjectStatus(data.project?.status || null);
        setThumbnailUrl(data.project?.thumbnailUrl || null);
        if (data.job) {
          setProgress(data.job.progress || 0);
          setStage(data.job.stage || "inspecting");

          if (data.job.status === "ready" || data.project?.status === "ready") {
            navigate(`/app/projects/${projectId}/edit`);
            return;
          }
          if (data.job.status === "failed" || data.job.status === "cancelled") {
            setError(data.job.error?.message || "Processing failed");
            return;
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
        return;
      }
      if (!cancelled) {
        timer = setTimeout(pollJob, 2000);
      }
    };

    pollJob();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [projectId, navigate, tick]);

  const handleRetry = async () => {
    setRetrying(true);
    try {
      await api.post(`/api/projects/${projectId}/retry`);
      restart();
    } catch (err) {
      setError(err.message || "Retry failed");
    } finally {
      setRetrying(false);
    }
  };

  const currentStageIndex = stageIndex(stage);

  return (
    <div className="processing-page">
      <div className="processing-nav">
        <Logo onClick={() => navigate("/app")} />
        <Button variant="quiet" onClick={() => navigate("/app")}>Back to studio</Button>
      </div>
      <main>
        <div className="processing-visual">
          {thumbnailUrl ? (
            <img src={thumbnailUrl} alt="" />
          ) : (
            <span className="thumb-placeholder" aria-hidden><Film size={24} /></span>
          )}
          <div className="scan-line" />
          <span>{progress}%</span>
        </div>
        <div className="processing-copy">
          <span className="label">{error ? "NEEDS ATTENTION" : "PROCESSING"}</span>
          <h1>{error ? "The captions did not finish." : "Listening for the details."}</h1>
          <p>
            {error
              ? "Reserved minutes were returned to your balance. Retry the job or upload a different cut."
              : "We transcribe speech, find natural caption breaks and apply your style. The editor opens as soon as the transcript is ready."}
          </p>
          <div className="large-progress"><span style={{ width: `${progress}%` }} /></div>
          <div className="process-steps">
            {STAGES.map((item, index) => (
              <div
                key={item.id}
                className={
                  index < currentStageIndex ? "done" : index === currentStageIndex ? "active" : ""
                }
              >
                {index < currentStageIndex ? (
                  <CheckCircle2 size={18} />
                ) : index === currentStageIndex ? (
                  <span className="spinner dark" />
                ) : (
                  <span className="step-circle">{index + 1}</span>
                )}
                <span>
                  <b>{item.label}</b>
                  <small>
                    {index < currentStageIndex
                      ? "Complete"
                      : index === currentStageIndex
                        ? projectStatus === "queued" && item.id === "transcribing"
                          ? "Waiting for a worker"
                          : "In progress"
                        : "Waiting"}
                  </small>
                </span>
              </div>
            ))}
          </div>
          {error && (
            <p role="alert" style={{ color: "#8a2b2b", marginTop: 16 }}>{error}</p>
          )}
          {error && (
            <Button variant="outline" onClick={handleRetry} loading={retrying}>
              Retry captioning
            </Button>
          )}
        </div>
      </main>
      <p className="processing-foot">You can close this page. We&apos;ll notify you when it&apos;s ready.</p>
    </div>
  );
}

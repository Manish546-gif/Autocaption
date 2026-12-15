import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Player } from "@remotion/player";
import {
  CheckCircle2,
  Download,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { CaptionComposition } from "@subscript/shared/effects/components";
import { defaultStyleFor } from "@subscript/shared";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";

const FPS = 30;

export default function ReviewPublic() {
  const { token } = useParams();
  const playerRef = useRef(null);
  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentTime, setCurrentTime] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [authorEmail, setAuthorEmail] = useState("");
  const [decisionNote, setDecisionNote] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadReview = useCallback(async () => {
    try {
      setError("");
      const data = await api.get(`/api/review/${token}`);
      setReview(data);
    } catch (err) {
      setError(err.message || "This review could not be loaded.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadReview();
  }, [loadReview]);

  useEffect(() => {
    const node = playerRef.current;
    if (!node) return undefined;
    const onTimeUpdate = (event) => {
      const frame = event.detail?.frame ?? 0;
      setCurrentTime((frame / FPS) * 1000);
    };
    node.addEventListener("timeupdate", onTimeUpdate);
    return () => {
      node.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, []);

  const formatTime = (ms) => {
    if (!ms) return "00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !authorName.trim()) return;
    setSubmitting(true);
    try {
      await api.post(`/api/review/${token}/comments`, {
        authorName,
        authorEmail,
        body: newComment,
        timestampMs: Math.round(currentTime),
      });
      setNewComment("");
      await loadReview();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDecision = async (decisionValue) => {
    setSubmitting(true);
    try {
      await api.post(`/api/review/${token}/decision`, {
        decision: decisionValue,
        note: decisionNote,
        authorName,
      });
      await loadReview();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const playerProps = review
    ? {
        captions: review.captions || [],
        style: review.project?.style || defaultStyleFor(review.project?.templateId || "editorial"),
        videoSrc: review.videoUrl || null,
        durationMs: review.project?.durationMs || 0,
      }
    : { captions: [], style: {}, videoSrc: null, durationMs: 0 };

  const durationMs = review?.project?.durationMs || 0;
  const totalFrames = Math.max(FPS, Math.ceil((durationMs / 1000) * FPS));

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f8f8f8" }}>
        <Loader2 className="spinner" size={32} />
      </div>
    );
  }

  if (error || !review) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f8f8f8", padding: 48 }}>
        <X size={48} style={{ color: "#8a2b2b", marginBottom: 16 }} />
        <h2 style={{ margin: "0 0 8px", fontSize: 24, fontWeight: 400 }}>{error || "Review not found"}</h2>
        <p style={{ color: "#6b6b6b", margin: 0 }}>{error ? "" : "This link may have expired or been revoked."}</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8f8f8" }}>
      <header style={{ height: 72, borderBottom: "1px solid #dedede", background: "#fff", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 48px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6b6b6b" }}>REVIEW</span>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>{review.project?.title}</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className={`status-badge ${review.approvalStatus || "pending"}`}>{review.approvalStatus?.replace("_", " ") || "Pending"}</span>
          {review.allowDownload && (
            <a href={`${window.location.origin}/api/review/${token}/download`} style={{ textDecoration: "none" }}>
              <Button variant="outline"><Download size={16} /> Download</Button>
            </a>
          )}
        </div>
      </header>

      <main style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 48 }}>
          <div>
            <div style={{ position: "relative", width: "100%", aspectRatio: "9 / 16", maxWidth: "760px", margin: "0 auto 24px", background: "#111", borderRadius: 5, overflow: "hidden" }}>
              <Player
                ref={playerRef}
                component={CaptionComposition}
                inputProps={playerProps}
                durationInFrames={totalFrames}
                fps={FPS}
                compositionWidth={1080}
                compositionHeight={1920}
                controls
                clickToPlay
                spaceKeyToPlayOrPause={false}
                acknowledgeRemotionLicense
                style={{ width: "100%", height: "100%" }}
              />
              <div style={{ position: "absolute", bottom: 10, left: 0, right: 0, display: "flex", justifyContent: "space-between", color: "#6b6b6b", fontSize: 12, padding: "0 8px" }}>
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(durationMs)}</span>
              </div>
            </div>
          </div>

          <aside style={{ background: "#fff", border: "1px solid #dedede", borderRadius: 8, padding: 24 }}>
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 500 }}>Leave a comment</h3>
              <p style={{ margin: "0 0 16px", fontSize: 13, color: "#6b6b6b" }}>The comment is timestamped to where you are in the video.</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input placeholder="Your name" value={authorName} onChange={(e) => setAuthorName(e.target.value)} style={{ height: 42, padding: "0 12px", border: "1px solid #dedede", borderRadius: 6 }} />
                <input placeholder="Email (optional)" value={authorEmail} onChange={(e) => setAuthorEmail(e.target.value)} style={{ height: 42, padding: "0 12px", border: "1px solid #dedede", borderRadius: 6 }} />
                <textarea placeholder="Your comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} style={{ minHeight: 80, padding: 12, border: "1px solid #dedede", borderRadius: 6, resize: "vertical" }} />
                <Button onClick={handleAddComment} loading={submitting}><Send size={16} /> Post comment</Button>
              </div>
            </div>

            <div style={{ borderTop: "1px solid #dedede", paddingTop: 24, marginBottom: 24 }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 500 }}>Decision</h3>
              {review.approvalStatus ? (
                <p style={{ margin: 0, color: "#6b6b6b" }}>You {review.approvalStatus === "approved" ? "approved" : "requested changes on"} this cut.{review.decisionNote ? ` Note: ${review.decisionNote}` : ""}</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <Button variant="outline" onClick={() => handleDecision("approved")}><CheckCircle2 size={16} /> Approve</Button>
                  <Button variant="outline" onClick={() => handleDecision("changes_requested")}><X size={16} /> Request changes</Button>
                  <textarea placeholder="Note (optional)" value={decisionNote} onChange={(e) => setDecisionNote(e.target.value)} style={{ minHeight: 60, padding: 12, border: "1px solid #dedede", borderRadius: 6, resize: "vertical" }} />
                </div>
              )}
            </div>

            <div style={{ borderTop: "1px solid #dedede", paddingTop: 24 }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 500 }}>Comments</h3>
              {review.comments.length === 0 ? (
                <p style={{ margin: 0, color: "#6b6b6b", fontSize: 13 }}>No comments yet.</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {review.comments.map((comment) => (
                    <div key={comment.id} style={{ padding: 16, background: "#f8f8f8", borderRadius: 6 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <b style={{ fontSize: 13 }}>{comment.authorName}</b>
                        <span style={{ fontSize: 11, color: "#6b6b6b" }}>{formatTime(comment.timestampMs)}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5 }}>{comment.body}</p>
                      {comment.resolved && <span style={{ fontSize: 10, color: "#222", background: "#ededed", padding: "2px 6px", borderRadius: 4, display: "inline-block", marginTop: 8 }}>Resolved</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

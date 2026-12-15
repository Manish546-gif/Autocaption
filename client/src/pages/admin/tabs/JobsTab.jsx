import { useCallback, useEffect, useState } from "react";
import { RefreshCw, XCircle } from "lucide-react";
import { api } from "../../../lib/api.js";

const STATUS_OPTIONS = ["", "queued", "processing", "done", "failed", "cancelled"];

export default function JobsTab() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (status) params.set("status", status);
      const data = await api.get(`/api/admin/jobs?${params.toString()}`);
      setJobs(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load jobs.");
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const handleAction = async (jobId, action) => {
    setError("");
    setNotice("");
    try {
      await api.post(`/api/admin/jobs/${jobId}/${action}`, { reason: `Admin ${action}` });
      setNotice(`Job ${action} triggered.`);
      await load();
    } catch (err) {
      setError(err.message || "The job action failed.");
    }
  };

  return (
    <section className="admin-section">
      <div className="admin-filters">
        <label className="field">
          <span>Status</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option || "all"} value={option}>{option || "All"}</option>
            ))}
          </select>
        </label>
      </div>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="history-table">
        <div className="table-head">
          <span>Type</span>
          <span>Stage</span>
          <span>Status</span>
          <span>Attempts</span>
          <span>Error</span>
          <span>Actions</span>
        </div>
        {jobs.map((job) => {
          const jid = job.id || job._id;
          return (
            <div key={jid} className="table-row">
              <span>{job.type}</span>
              <span>{job.stage || "—"}</span>
              <span className="status">{job.status}</span>
              <span>{job.attempts ?? 0}</span>
              <span>{job.error?.message || "—"}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  title="Retry job"
                  aria-label="Retry job"
                  onClick={() => handleAction(jid, "retry")}
                >
                  <RefreshCw size={15} />
                </button>
                <button
                  type="button"
                  title="Cancel job"
                  aria-label="Cancel job"
                  onClick={() => handleAction(jid, "cancel")}
                >
                  <XCircle size={15} />
                </button>
              </div>
            </div>
          );
        })}
        {!loading && jobs.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No jobs match this filter.</p>
        ) : null}
      </div>
    </section>
  );
}

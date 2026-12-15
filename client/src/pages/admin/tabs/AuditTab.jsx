import { useCallback, useEffect, useState } from "react";
import { api } from "../../../lib/api.js";

const ENTITY_OPTIONS = ["", "user", "workspace", "order", "project", "job", "coupon", "pack", "template", "gift", "referral", "ticket", "announcement", "feature_flag"];

export default function AuditTab() {
  const [logs, setLogs] = useState([]);
  const [entityType, setEntityType] = useState("");
  const [action, setAction] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (entityType) params.set("entityType", entityType);
      if (action.trim()) params.set("action", action.trim());
      const data = await api.get(`/api/admin/audit-logs?${params.toString()}`);
      setLogs(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load the audit trail.");
    } finally {
      setLoading(false);
    }
  }, [entityType, action]);

  useEffect(() => {
    const timer = setTimeout(load, action.trim() ? 250 : 0);
    return () => clearTimeout(timer);
  }, [load, action]);

  return (
    <section className="admin-section">
      <div className="admin-filters">
        <label className="field">
          <span>Action contains</span>
          <input
            type="text"
            placeholder="e.g. tokens.adjusted"
            value={action}
            onChange={(event) => setAction(event.target.value)}
          />
        </label>
        <label className="field">
          <span>Entity</span>
          <select value={entityType} onChange={(event) => setEntityType(event.target.value)}>
            {ENTITY_OPTIONS.map((option) => (
              <option key={option || "all"} value={option}>{option || "All"}</option>
            ))}
          </select>
        </label>
      </div>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}

      <p className="library-note">
        Audit entries are append-only: the database refuses updates and deletes, and there is no
        endpoint that can change or remove one.
      </p>

      <div className="history-table">
        <div className="table-head">
          <span>Action</span>
          <span>Actor role</span>
          <span>Entity</span>
          <span>Entity id</span>
          <span>Reason</span>
          <span>Time</span>
        </div>
        {logs.map((log) => (
          <div key={log.id || log._id} className="table-row">
            <span>{log.action}</span>
            <span>{log.actorRole || "—"}</span>
            <span>{log.entityType}</span>
            <span>{log.entityId || "—"}</span>
            <span>{log.reason || "—"}</span>
            <span>{log.createdAt ? new Date(log.createdAt).toLocaleString() : "—"}</span>
          </div>
        ))}
        {!loading && logs.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No audit events match this filter.</p>
        ) : null}
      </div>
    </section>
  );
}

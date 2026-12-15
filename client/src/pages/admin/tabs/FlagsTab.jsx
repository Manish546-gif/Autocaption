import { useCallback, useEffect, useState } from "react";
import { Plus, ToggleLeft, ToggleRight, Trash2 } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

export default function FlagsTab() {
  const [flags, setFlags] = useState([]);
  const [draft, setDraft] = useState({ key: "", enabled: false, description: "" });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get("/api/admin/flags");
      setFlags(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load feature flags.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await api.post("/api/admin/flags", draft);
      setNotice(`Flag "${draft.key}" saved.`);
      setDraft({ key: "", enabled: false, description: "" });
      await load();
    } catch (err) {
      setError(err.message || "The flag could not be saved.");
    } finally {
      setSaving(false);
    }
  };

  const toggle = async (flag) => {
    setError("");
    setNotice("");
    try {
      await api.patch(`/api/admin/flags/${flag._id || flag.id}`, { enabled: !flag.enabled });
      setNotice(`Flag "${flag.key}" ${flag.enabled ? "disabled" : "enabled"}.`);
      await load();
    } catch (err) {
      setError(err.message || "The flag could not be updated.");
    }
  };

  const remove = async (flag) => {
    setError("");
    setNotice("");
    try {
      await api.delete(`/api/admin/flags/${flag._id || flag.id}`);
      setNotice(`Flag "${flag.key}" deleted.`);
      await load();
    } catch (err) {
      setError(err.message || "The flag could not be deleted.");
    }
  };

  return (
    <section className="admin-section">
      <form className="admin-form" onSubmit={handleCreate}>
        <div className="subhead">
          <h2>New feature flag</h2>
        </div>
        <div className="admin-form-grid">
          <label className="field">
            <span>Key</span>
            <input
              type="text"
              required
              maxLength={60}
              placeholder="new_editor_timeline"
              value={draft.key}
              onChange={(event) => setDraft({ ...draft, key: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Enabled</span>
            <select
              value={draft.enabled ? "yes" : "no"}
              onChange={(event) => setDraft({ ...draft, enabled: event.target.value === "yes" })}
            >
              <option value="no">Disabled</option>
              <option value="yes">Enabled</option>
            </select>
          </label>
          <label className="field">
            <span>Description</span>
            <input
              type="text"
              maxLength={200}
              value={draft.description}
              onChange={(event) => setDraft({ ...draft, description: event.target.value })}
            />
          </label>
        </div>
        <Button type="submit" loading={saving} disabled={!draft.key.trim()}>
          <Plus size={15} /> Add flag
        </Button>
      </form>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="history-table">
        <div className="table-head">
          <span>Key</span>
          <span>Description</span>
          <span>State</span>
          <span>Actions</span>
        </div>
        {flags.map((flag) => (
          <div key={flag._id || flag.id} className="table-row">
            <span>{flag.key}</span>
            <span>{flag.description || "—"}</span>
            <span className="status">{flag.enabled ? "Enabled" : "Disabled"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                title={flag.enabled ? "Disable flag" : "Enable flag"}
                aria-label={`${flag.enabled ? "Disable" : "Enable"} ${flag.key}`}
                onClick={() => toggle(flag)}
              >
                {flag.enabled ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
              </button>
              <button
                type="button"
                title="Delete flag"
                aria-label={`Delete ${flag.key}`}
                onClick={() => remove(flag)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {!loading && flags.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No feature flags configured.</p>
        ) : null}
      </div>
    </section>
  );
}

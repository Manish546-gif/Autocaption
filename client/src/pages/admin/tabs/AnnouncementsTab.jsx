import { useCallback, useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const EMPTY_ANNOUNCEMENT = {
  title: "",
  body: "",
  level: "info",
  active: true,
};

export default function AnnouncementsTab() {
  const [announcements, setAnnouncements] = useState([]);
  const [draft, setDraft] = useState(EMPTY_ANNOUNCEMENT);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get("/api/admin/announcements");
      setAnnouncements(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load announcements.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setDraft(EMPTY_ANNOUNCEMENT);
    setEditingId(null);
  };

  const startEdit = (announcement) => {
    setEditingId(announcement._id || announcement.id);
    setDraft({
      title: announcement.title || "",
      body: announcement.body || "",
      level: announcement.level || "info",
      active: announcement.active !== false,
    });
    setError("");
    setNotice("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      if (editingId) {
        await api.patch(`/api/admin/announcements/${editingId}`, draft);
        setNotice("Announcement updated.");
      } else {
        await api.post("/api/admin/announcements", draft);
        setNotice("Announcement published.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.message || "The announcement could not be saved.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (announcement) => {
    setError("");
    setNotice("");
    try {
      await api.delete(`/api/admin/announcements/${announcement._id || announcement.id}`);
      setNotice("Announcement deleted.");
      await load();
    } catch (err) {
      setError(err.message || "The announcement could not be deleted.");
    }
  };

  return (
    <section className="admin-section">
      <form className="admin-form" onSubmit={handleSave}>
        <div className="subhead">
          <h2>{editingId ? "Edit announcement" : "New announcement"}</h2>
          {editingId ? (
            <button type="button" onClick={resetForm}>Cancel</button>
          ) : null}
        </div>
        <div className="admin-form-grid">
          <label className="field">
            <span>Title</span>
            <input
              type="text"
              required
              maxLength={120}
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
            />
          </label>
          <label className="field">
            <span>Level</span>
            <select value={draft.level} onChange={(event) => setDraft({ ...draft, level: event.target.value })}>
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
            </select>
          </label>
          <label className="field">
            <span>Visible</span>
            <select
              value={draft.active ? "yes" : "no"}
              onChange={(event) => setDraft({ ...draft, active: event.target.value === "yes" })}
            >
              <option value="yes">Active</option>
              <option value="no">Hidden</option>
            </select>
          </label>
          <label className="field full">
            <span>Message</span>
            <textarea
              required
              maxLength={2000}
              value={draft.body}
              onChange={(event) => setDraft({ ...draft, body: event.target.value })}
            />
          </label>
        </div>
        <Button type="submit" loading={saving}>
          {editingId ? <Save size={15} /> : <Plus size={15} />}
          {editingId ? "Save changes" : "Publish announcement"}
        </Button>
      </form>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="history-table">
        <div className="table-head">
          <span>Title</span>
          <span>Level</span>
          <span>Status</span>
          <span>Created</span>
          <span>Actions</span>
        </div>
        {announcements.map((announcement) => (
          <div key={announcement._id || announcement.id} className="table-row">
            <span>{announcement.title}</span>
            <span>{announcement.level}</span>
            <span className="status">{announcement.active === false ? "Hidden" : "Live"}</span>
            <span>{announcement.createdAt ? new Date(announcement.createdAt).toLocaleDateString() : "—"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                title="Edit announcement"
                aria-label={`Edit ${announcement.title}`}
                onClick={() => startEdit(announcement)}
              >
                <Save size={15} />
              </button>
              <button
                type="button"
                title="Delete announcement"
                aria-label={`Delete ${announcement.title}`}
                onClick={() => handleDelete(announcement)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {!loading && announcements.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No announcements published.</p>
        ) : null}
      </div>
    </section>
  );
}

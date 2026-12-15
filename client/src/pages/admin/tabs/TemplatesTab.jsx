import { useCallback, useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const EMPTY_TEMPLATE = {
  key: "",
  name: "",
  description: "",
  category: "Editorial",
  effects: "",
  sort: "0",
};

export default function TemplatesTab() {
  const [templates, setTemplates] = useState([]);
  const [draft, setDraft] = useState(EMPTY_TEMPLATE);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get("/api/admin/templates");
      setTemplates(Array.isArray(data?.items) ? data.items : []);
    } catch (err) {
      setError(err.message || "Could not load templates.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setDraft(EMPTY_TEMPLATE);
    setEditingId(null);
  };

  const startEdit = (template) => {
    setEditingId(template._id || template.id);
    setDraft({
      key: template.key || "",
      name: template.name || "",
      description: template.description || "",
      category: template.category || "Editorial",
      effects: (template.effects || []).join(", "),
      sort: String(template.sort ?? 0),
    });
    setError("");
    setNotice("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    const payload = {
      key: draft.key.trim(),
      name: draft.name.trim(),
      description: draft.description.trim(),
      category: draft.category.trim(),
      effects: draft.effects
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      sort: Number(draft.sort) || 0,
      active: true,
    };
    try {
      if (editingId) {
        await api.patch(`/api/admin/templates/${editingId}`, payload);
        setNotice("Template updated.");
      } else {
        await api.post("/api/admin/templates", payload);
        setNotice("Template created.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.message || "The template could not be saved.");
    }
  };

  const handleDelete = async (template) => {
    setError("");
    setNotice("");
    try {
      await api.delete(`/api/admin/templates/${template._id || template.id}`);
      setNotice("Template deleted.");
      await load();
    } catch (err) {
      setError(err.message || "The template could not be deleted.");
    }
  };

  return (
    <section className="admin-section">
      <form className="admin-form" onSubmit={handleSave}>
        <div className="subhead">
          <h2>{editingId ? "Edit template" : "New template"}</h2>
          {editingId ? (
            <button type="button" onClick={resetForm}>Cancel</button>
          ) : null}
        </div>
        <div className="admin-form-grid">
          <label className="field">
            <span>Key</span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={40}
              placeholder="editorial-bold"
              value={draft.key}
              onChange={(e) => setDraft({ ...draft, key: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              required
              maxLength={60}
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Category</span>
            <input
              type="text"
              maxLength={40}
              value={draft.category}
              onChange={(e) => setDraft({ ...draft, category: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Effects (comma separated)</span>
            <input
              type="text"
              placeholder="fade, karaoke"
              value={draft.effects}
              onChange={(e) => setDraft({ ...draft, effects: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Sort</span>
            <input
              type="number"
              min="0"
              value={draft.sort}
              onChange={(e) => setDraft({ ...draft, sort: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Description</span>
            <input
              type="text"
              maxLength={200}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </label>
        </div>
        <Button type="submit">
          {editingId ? <Save size={15} /> : <Plus size={15} />}
          {editingId ? "Save changes" : "Create template"}
        </Button>
      </form>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="history-table">
        <div className="table-head">
          <span>Key</span>
          <span>Name</span>
          <span>Category</span>
          <span>Effects</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {templates.map((template) => (
          <div key={template._id || template.id} className="table-row">
            <span>{template.key}</span>
            <span>{template.name}</span>
            <span>{template.category}</span>
            <span>{(template.effects || []).join(", ") || "—"}</span>
            <span className="status">{template.active === false ? "Inactive" : "Active"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" title="Edit template" onClick={() => startEdit(template)}>
                <Save size={15} />
              </button>
              <button
                type="button"
                title="Delete template"
                disabled={Boolean(template.builtin)}
                onClick={() => handleDelete(template)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {!loading && templates.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No templates configured.</p>
        ) : null}
      </div>
    </section>
  );
}

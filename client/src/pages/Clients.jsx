import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  CircleAlert,
  Folder,
  Plus,
  Save,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";

const EMPTY_CLIENT = {
  name: "",
  email: "",
  company: "",
  notes: "",
};

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [draft, setDraft] = useState(EMPTY_CLIENT);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [wordsText, setWordsText] = useState("");
  const [savingWords, setSavingWords] = useState(false);
  const [styles, setStyles] = useState([]);
  const [styleName, setStyleName] = useState("");
  const [styleTemplate, setStyleTemplate] = useState("editorial");
  const [savingStyle, setSavingStyle] = useState(false);
  const [templates, setTemplates] = useState([]);

  const loadClients = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get("/api/clients?includeArchived=true");
      setClients(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load clients.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadClients();
    api.get("/api/templates")
      .then((data) => setTemplates(data.items || []))
      .catch(() => setTemplates([]));
  }, [loadClients]);

  const selected = useMemo(
    () => clients.find((client) => client.id === selectedId) || null,
    [clients, selectedId]
  );

  useEffect(() => {
    if (!selected) {
      setDraft(EMPTY_CLIENT);
      setWordsText("");
      setStyles([]);
      return;
    }
    setDraft({
      name: selected.name || "",
      email: selected.email || "",
      company: selected.company || "",
      notes: selected.notes || "",
    });
    setWordsText((selected.customWords || []).join("\n"));
    api
      .get(`/api/styles?clientId=${encodeURIComponent(selected.id)}`)
      .then((data) => setStyles(data.items || []))
      .catch(() => setStyles([]));
  }, [selected]);

  const handleCreate = async (event) => {
    event.preventDefault();
    const name = draft.name.trim();
    if (!name || creating) return;
    setCreating(true);
    setError("");
    setNotice("");
    try {
      const result = await api.post("/api/clients", {
        name,
        email: draft.email.trim(),
        company: draft.company.trim(),
        notes: draft.notes.trim(),
      });
      setDraft(EMPTY_CLIENT);
      setNotice(`Client "${name}" created.`);
      await loadClients();
      setSelectedId(result.client?.id || null);
    } catch (err) {
      setError(err.message || "The client could not be created.");
    } finally {
      setCreating(false);
    }
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!selected || saving) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      await api.patch(`/api/clients/${selected.id}`, {
        name: draft.name.trim(),
        email: draft.email.trim(),
        company: draft.company.trim(),
        notes: draft.notes.trim(),
      });
      setNotice("Client details saved.");
      await loadClients();
    } catch (err) {
      setError(err.message || "The client could not be saved.");
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    if (!selected) return;
    const confirmed = window.confirm(
      `Remove "${selected.name}"? Clients with projects are archived instead of deleted.`
    );
    if (!confirmed) return;
    setError("");
    setNotice("");
    try {
      const result = await api.delete(`/api/clients/${selected.id}`);
      setSelectedId(null);
      setNotice(
        result.archived
          ? `"${selected.name}" was archived because it still has ${result.projectCount} project(s).`
          : `"${selected.name}" was removed.`
      );
      await loadClients();
    } catch (err) {
      setError(err.message || "The client could not be removed.");
    }
  };

  const handleSaveWords = async () => {
    if (!selected || savingWords) return;
    const words = wordsText
      .split(/[\n,]/)
      .map((word) => word.trim())
      .filter(Boolean);
    setSavingWords(true);
    setError("");
    setNotice("");
    try {
      await api.put(`/api/clients/${selected.id}/words`, { words });
      setNotice(`${words.length} custom word(s) saved. They are applied after transcription.`);
      await loadClients();
    } catch (err) {
      setError(err.message || "The custom words could not be saved.");
    } finally {
      setSavingWords(false);
    }
  };

  const handleCreateStyle = async (event) => {
    event.preventDefault();
    if (!selected || savingStyle) return;
    const name = styleName.trim();
    if (!name) return;
    setSavingStyle(true);
    setError("");
    setNotice("");
    try {
      await api.post("/api/styles", {
        name,
        clientId: selected.id,
        templateId: styleTemplate,
        settings: {},
        isBrandStyle: true,
      });
      setStyleName("");
      setNotice(`Brand style "${name}" created for ${selected.name}.`);
      const data = await api.get(`/api/styles?clientId=${encodeURIComponent(selected.id)}`);
      setStyles(data.items || []);
    } catch (err) {
      setError(err.message || "The brand style could not be created.");
    } finally {
      setSavingStyle(false);
    }
  };

  const handleDeleteStyle = async (style) => {
    setError("");
    setNotice("");
    try {
      await api.delete(`/api/styles/${style.id}`);
      setNotice(`Brand style "${style.name}" deleted.`);
      const data = await api.get(`/api/styles?clientId=${encodeURIComponent(selected.id)}`);
      setStyles(data.items || []);
    } catch (err) {
      setError(err.message || "The brand style could not be deleted.");
    }
  };

  return (
    <div className="app-page clients-page">
      <header className="page-header">
        <div>
          <span className="label">STUDIO WORKSPACE · CLIENTS</span>
          <h1>Clients & brand kits</h1>
        </div>
        <Button variant="outline" onClick={loadClients}>
          Refresh
        </Button>
      </header>

      {error ? (
        <div className="inline-error" role="alert">
          <CircleAlert size={15} />
          <span>{error}</span>
        </div>
      ) : null}
      {notice ? (
        <div className="inline-success" role="status">
          <CheckCircle2 size={15} />
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice("")} aria-label="Dismiss">
            <X size={14} />
          </button>
        </div>
      ) : null}

      <div className="clients-grid">
        <section className="clients-list">
          <div className="subhead">
            <h2>Clients</h2>
            <span>{clients.length} total</span>
          </div>

          <form className="admin-form" onSubmit={handleCreate}>
            <div className="admin-form-grid">
              <label className="field">
                <span>Client name</span>
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                  placeholder="e.g. Dharma Productions"
                />
              </label>
              <label className="field">
                <span>Contact email</span>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                  placeholder="editor@client.com"
                />
              </label>
              <label className="field">
                <span>Company</span>
                <input
                  type="text"
                  maxLength={80}
                  value={draft.company}
                  onChange={(event) => setDraft({ ...draft, company: event.target.value })}
                />
              </label>
            </div>
            <Button type="submit" loading={creating} disabled={!draft.name.trim()}>
              <Plus size={15} /> Add client
            </Button>
          </form>

          <div className="client-cards">
            {clients.map((client) => (
              <button
                type="button"
                key={client.id}
                className={`client-card ${selectedId === client.id ? "active" : ""}`}
                onClick={() => setSelectedId(client.id)}
              >
                <Folder size={18} />
                <div>
                  <b>{client.name}</b>
                  <span>
                    {client.projectCount} {client.projectCount === 1 ? "project" : "projects"}
                    {client.archived ? " · archived" : ""}
                    {(client.customWords || []).length ? ` · ${client.customWords.length} custom words` : ""}
                  </span>
                </div>
              </button>
            ))}
            {!loading && clients.length === 0 ? (
              <p className="folder-hint">
                <Users size={15} /> No clients yet. Add one above to group projects and brand styles.
              </p>
            ) : null}
          </div>
        </section>

        <section className="client-detail">
          {!selected ? (
            <div className="empty-state">
              <div className="empty-art">
                <Users size={25} />
                <span />
                <span />
              </div>
              <h2>Pick a client.</h2>
              <p>Client details, custom words and brand styles live here.</p>
            </div>
          ) : (
            <>
              <div className="subhead">
                <h2>{selected.name}</h2>
                <button type="button" onClick={handleRemove}>
                  <Trash2 size={14} /> Remove
                </button>
              </div>

              <form className="admin-form" onSubmit={handleSave}>
                <div className="admin-form-grid">
                  <label className="field">
                    <span>Client name</span>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={draft.name}
                      onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Contact email</span>
                    <input
                      type="email"
                      value={draft.email}
                      onChange={(event) => setDraft({ ...draft, email: event.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Company</span>
                    <input
                      type="text"
                      maxLength={80}
                      value={draft.company}
                      onChange={(event) => setDraft({ ...draft, company: event.target.value })}
                    />
                  </label>
                  <label className="field full">
                    <span>Notes</span>
                    <textarea
                      maxLength={1000}
                      value={draft.notes}
                      onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
                      placeholder="Delivery notes, billing details, style preferences…"
                    />
                  </label>
                </div>
                <Button type="submit" loading={saving}>
                  <Save size={15} /> Save details
                </Button>
              </form>

              <div className="admin-form">
                <div className="subhead">
                  <h3>Custom word list</h3>
                  <span>One word per line · max 100</span>
                </div>
                <p className="library-note">
                  Names and jargon the transcriber should hear correctly. They are applied to every
                  project for this client after transcription.
                </p>
                <textarea
                  className="words-input"
                  value={wordsText}
                  onChange={(event) => setWordsText(event.target.value)}
                  placeholder={"Dharma Productions\nRanbir Kapoor\nBengaluru"}
                />
                <Button onClick={handleSaveWords} loading={savingWords}>
                  <Save size={15} /> Save words
                </Button>
              </div>

              <div className="admin-form">
                <div className="subhead">
                  <h3>Brand styles</h3>
                  <span>{styles.length} saved</span>
                </div>
                <form className="admin-form-grid" onSubmit={handleCreateStyle}>
                  <label className="field">
                    <span>Style name</span>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={styleName}
                      onChange={(event) => setStyleName(event.target.value)}
                      placeholder="e.g. Dharma lower thirds"
                    />
                  </label>
                  <label className="field">
                    <span>Base template</span>
                    <select value={styleTemplate} onChange={(event) => setStyleTemplate(event.target.value)}>
                      {templates.map((template) => (
                        <option key={template.id} value={template.id}>{template.name}</option>
                      ))}
                    </select>
                  </label>
                  <div className="field">
                    <span>&nbsp;</span>
                    <Button type="submit" loading={savingStyle} disabled={!styleName.trim()}>
                      <Plus size={15} /> Add style
                    </Button>
                  </div>
                </form>
                <div className="history-table">
                  <div className="table-head">
                    <span>Name</span>
                    <span>Template</span>
                    <span>Kind</span>
                    <span>Actions</span>
                  </div>
                  {styles.map((style) => (
                    <div key={style.id} className="table-row">
                      <span>{style.name}</span>
                      <span>{style.templateId}</span>
                      <span className="status">{style.isBrandStyle ? "Brand" : "Saved"}</span>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          type="button"
                          title={`Delete ${style.name}`}
                          aria-label={`Delete ${style.name}`}
                          onClick={() => handleDeleteStyle(style)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {!styles.length ? <p className="folder-hint">No brand styles for this client yet.</p> : null}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

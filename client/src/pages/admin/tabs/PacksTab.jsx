import { useCallback, useEffect, useState } from "react";
import { Plus, Power, Save } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const EMPTY_PACK = {
  minutes: "",
  priceRupees: "",
  kind: "tokens",
  badge: "",
  description: "",
  sort: "0",
};

function toPaise(rupees) {
  const value = Number(rupees);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value * 100);
}

function formatPaise(paise) {
  if (paise == null || !Number.isFinite(Number(paise))) return "—";
  return `₹${Math.round(Number(paise) / 100).toLocaleString("en-IN")}`;
}

export default function PacksTab() {
  const [packs, setPacks] = useState([]);
  const [draft, setDraft] = useState(EMPTY_PACK);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get("/api/admin/packs");
      setPacks(Array.isArray(data?.items) ? data.items : []);
    } catch (err) {
      setError(err.message || "Could not load the catalogue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setDraft(EMPTY_PACK);
    setEditingId(null);
  };

  const startEdit = (pack) => {
    setEditingId(pack._id || pack.id);
    setDraft({
      minutes: String(pack.minutes ?? ""),
      priceRupees: String((pack.pricePaise ?? 0) / 100),
      kind: pack.kind || "tokens",
      badge: pack.badge || "",
      description: pack.description || "",
      sort: String(pack.sort ?? 0),
    });
    setError("");
    setNotice("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    const pricePaise = toPaise(draft.priceRupees);
    if (pricePaise == null) {
      setError("Enter the price in rupees.");
      return;
    }
    const minutes = Number(draft.minutes);
    if (!Number.isInteger(minutes) || minutes < 1) {
      setError("Minutes must be a whole number of at least 1.");
      return;
    }
    const payload = {
      minutes,
      pricePaise,
      kind: draft.kind,
      badge: draft.badge.trim(),
      description: draft.description.trim(),
      sort: Number(draft.sort) || 0,
      active: true,
    };
    try {
      if (editingId) {
        await api.patch(`/api/admin/packs/${editingId}`, payload);
        setNotice("Pack updated.");
      } else {
        await api.post("/api/admin/packs", payload);
        setNotice("Pack created.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.message || "The pack could not be saved.");
    }
  };

  const toggleActive = async (pack) => {
    setError("");
    setNotice("");
    try {
      if (pack.active === false) {
        await api.patch(`/api/admin/packs/${pack._id || pack.id}`, { active: true });
        setNotice("Pack reactivated.");
      } else {
        await api.delete(`/api/admin/packs/${pack._id || pack.id}`);
        setNotice("Pack deactivated.");
      }
      await load();
    } catch (err) {
      setError(err.message || "The pack could not be updated.");
    }
  };

  return (
    <section className="admin-section">
      <form className="admin-form" onSubmit={handleSave}>
        <div className="subhead">
          <h2>{editingId ? "Edit pack" : "New pack"}</h2>
          {editingId ? (
            <button type="button" onClick={resetForm}>Cancel</button>
          ) : null}
        </div>
        <div className="admin-form-grid">
          <label className="field">
            <span>Minutes</span>
            <input
              type="number"
              min="1"
              required
              value={draft.minutes}
              onChange={(e) => setDraft({ ...draft, minutes: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Price (₹)</span>
            <input
              type="number"
              min="0"
              step="1"
              required
              value={draft.priceRupees}
              onChange={(e) => setDraft({ ...draft, priceRupees: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Kind</span>
            <select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })}>
              <option value="tokens">Token pack</option>
              <option value="gift">Gift pack</option>
            </select>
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
            <span>Badge</span>
            <input
              type="text"
              maxLength={40}
              placeholder="e.g. BEST VALUE"
              value={draft.badge}
              onChange={(e) => setDraft({ ...draft, badge: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Description</span>
            <input
              type="text"
              maxLength={160}
              placeholder="e.g. Never expires"
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </label>
        </div>
        <Button type="submit">
          {editingId ? <Save size={15} /> : <Plus size={15} />}
          {editingId ? "Save changes" : "Create pack"}
        </Button>
      </form>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="history-table">
        <div className="table-head">
          <span>Kind</span>
          <span>Minutes</span>
          <span>Price</span>
          <span>Badge</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {packs.map((pack) => (
          <div key={pack._id || pack.id} className="table-row">
            <span>{pack.kind}</span>
            <span>{pack.minutes}</span>
            <span>{formatPaise(pack.pricePaise)}</span>
            <span>{pack.badge || "—"}</span>
            <span className="status">{pack.active === false ? "Inactive" : "Active"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" title="Edit pack" onClick={() => startEdit(pack)}>
                <Save size={15} />
              </button>
              <button type="button" title={pack.active === false ? "Reactivate pack" : "Deactivate pack"} onClick={() => toggleActive(pack)}>
                <Power size={15} />
              </button>
            </div>
          </div>
        ))}
        {!loading && packs.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No packs configured.</p>
        ) : null}
      </div>
    </section>
  );
}

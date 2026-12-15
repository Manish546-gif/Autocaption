import { useCallback, useEffect, useState } from "react";
import { Plus, Power, Save } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const EMPTY_COUPON = {
  code: "",
  type: "percentage",
  value: "10",
  minOrderRupees: "0",
  maxDiscountRupees: "",
  maxRedemptions: "100",
  perUserLimit: "1",
  description: "",
  expiresAt: "",
};

function toPaise(rupees) {
  if (rupees === "" || rupees === null || rupees === undefined) return null;
  const value = Number(rupees);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value * 100);
}

function formatPaise(paise) {
  if (paise == null || !Number.isFinite(Number(paise))) return "—";
  return `₹${Math.round(Number(paise) / 100).toLocaleString("en-IN")}`;
}

export default function CouponsTab() {
  const [coupons, setCoupons] = useState([]);
  const [draft, setDraft] = useState(EMPTY_COUPON);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get("/api/admin/coupons?limit=50");
      setCoupons(Array.isArray(data?.items) ? data.items : []);
    } catch (err) {
      setError(err.message || "Could not load coupons.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setDraft(EMPTY_COUPON);
    setEditingId(null);
  };

  const startEdit = (coupon) => {
    setEditingId(coupon._id || coupon.id);
    setDraft({
      code: coupon.code || "",
      type: coupon.type || "percentage",
      value: String(coupon.value ?? ""),
      minOrderRupees: String((coupon.minOrderPaise ?? 0) / 100),
      maxDiscountRupees: coupon.maxDiscountPaise == null ? "" : String(coupon.maxDiscountPaise / 100),
      maxRedemptions: String(coupon.maxRedemptions ?? 100),
      perUserLimit: String(coupon.perUserLimit ?? 1),
      description: coupon.description || "",
      expiresAt: coupon.expiresAt ? new Date(coupon.expiresAt).toISOString().slice(0, 10) : "",
    });
    setError("");
    setNotice("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    const minOrderPaise = toPaise(draft.minOrderRupees) ?? 0;
    const maxDiscountPaise = toPaise(draft.maxDiscountRupees);
    const value = Number(draft.value);
    if (!Number.isFinite(value) || value < 1) {
      setError("The coupon value must be at least 1.");
      return;
    }
    const payload = {
      code: draft.code.trim().toUpperCase(),
      type: draft.type,
      value: Math.round(value),
      minOrderPaise,
      ...(maxDiscountPaise == null ? {} : { maxDiscountPaise }),
      maxRedemptions: Number(draft.maxRedemptions) || 1,
      perUserLimit: Number(draft.perUserLimit) || 1,
      description: draft.description.trim(),
      active: true,
      ...(draft.expiresAt ? { expiresAt: new Date(draft.expiresAt).toISOString() } : {}),
    };
    try {
      if (editingId) {
        await api.patch(`/api/admin/coupons/${editingId}`, payload);
        setNotice("Coupon updated.");
      } else {
        await api.post("/api/admin/coupons", payload);
        setNotice("Coupon created.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.message || "The coupon could not be saved.");
    }
  };

  const toggleActive = async (coupon) => {
    setError("");
    setNotice("");
    try {
      if (coupon.active === false) {
        await api.patch(`/api/admin/coupons/${coupon._id || coupon.id}`, { active: true });
        setNotice("Coupon reactivated.");
      } else {
        await api.delete(`/api/admin/coupons/${coupon._id || coupon.id}`);
        setNotice("Coupon deactivated.");
      }
      await load();
    } catch (err) {
      setError(err.message || "The coupon could not be updated.");
    }
  };

  return (
    <section className="admin-section">
      <form className="admin-form" onSubmit={handleSave}>
        <div className="subhead">
          <h2>{editingId ? "Edit coupon" : "New coupon"}</h2>
          {editingId ? (
            <button type="button" onClick={resetForm}>Cancel</button>
          ) : null}
        </div>
        <div className="admin-form-grid">
          <label className="field">
            <span>Code</span>
            <input
              type="text"
              required
              minLength={3}
              maxLength={40}
              placeholder="LAUNCH20"
              value={draft.code}
              onChange={(e) => setDraft({ ...draft, code: e.target.value.toUpperCase() })}
            />
          </label>
          <label className="field">
            <span>Type</span>
            <select value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })}>
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed amount</option>
            </select>
          </label>
          <label className="field">
            <span>{draft.type === "percentage" ? "Percent off" : "Rupees off"}</span>
            <input
              type="number"
              min="1"
              required
              value={draft.value}
              onChange={(e) => setDraft({ ...draft, value: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Min order (₹)</span>
            <input
              type="number"
              min="0"
              value={draft.minOrderRupees}
              onChange={(e) => setDraft({ ...draft, minOrderRupees: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Max discount (₹, optional)</span>
            <input
              type="number"
              min="0"
              value={draft.maxDiscountRupees}
              onChange={(e) => setDraft({ ...draft, maxDiscountRupees: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Max redemptions</span>
            <input
              type="number"
              min="1"
              value={draft.maxRedemptions}
              onChange={(e) => setDraft({ ...draft, maxRedemptions: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Per-user limit</span>
            <input
              type="number"
              min="1"
              value={draft.perUserLimit}
              onChange={(e) => setDraft({ ...draft, perUserLimit: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Expires</span>
            <input
              type="date"
              value={draft.expiresAt}
              onChange={(e) => setDraft({ ...draft, expiresAt: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Description</span>
            <input
              type="text"
              maxLength={160}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            />
          </label>
        </div>
        <Button type="submit">
          {editingId ? <Save size={15} /> : <Plus size={15} />}
          {editingId ? "Save changes" : "Create coupon"}
        </Button>
      </form>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="history-table">
        <div className="table-head">
          <span>Code</span>
          <span>Type</span>
          <span>Value</span>
          <span>Min order</span>
          <span>Status</span>
          <span>Actions</span>
        </div>
        {coupons.map((coupon) => (
          <div key={coupon._id || coupon.id} className="table-row">
            <span>{coupon.code}</span>
            <span>{coupon.type}</span>
            <span>{coupon.type === "percentage" ? `${coupon.value}%` : formatPaise(coupon.value)}</span>
            <span>{formatPaise(coupon.minOrderPaise)}</span>
            <span className="status">{coupon.active === false ? "Inactive" : "Active"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button type="button" title="Edit coupon" onClick={() => startEdit(coupon)}>
                <Save size={15} />
              </button>
              <button
                type="button"
                title={coupon.active === false ? "Reactivate coupon" : "Deactivate coupon"}
                onClick={() => toggleActive(coupon)}
              >
                <Power size={15} />
              </button>
            </div>
          </div>
        ))}
        {!loading && coupons.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No coupons configured.</p>
        ) : null}
      </div>
    </section>
  );
}

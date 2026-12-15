import { useCallback, useEffect, useState } from "react";
import { Gift, Plus } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const STATUS_OPTIONS = ["", "sent", "redeemed", "expired", "revoked"];

export default function GiftsTab() {
  const [gifts, setGifts] = useState([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [minutes, setMinutes] = useState("30");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [reason, setReason] = useState("");
  const [expiresInDays, setExpiresInDays] = useState("30");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (status) params.set("status", status);
      if (search.trim()) params.set("q", search.trim());
      const data = await api.get(`/api/admin/gifts?${params.toString()}`);
      setGifts(Array.isArray(data?.items) ? data.items : []);
    } catch (err) {
      setError(err.message || "Could not load gifts.");
    } finally {
      setLoading(false);
    }
  }, [status, search]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      await api.post("/api/admin/gifts", {
        recipientEmail: recipientEmail.trim(),
        minutes: Number(minutes),
        reason: reason.trim(),
        expiresInDays: Number(expiresInDays) || 30,
      });
      setNotice(`Gift issued to ${recipientEmail.trim()}.`);
      setRecipientEmail("");
      setReason("");
      await load();
    } catch (err) {
      setError(err.message || "The gift could not be issued.");
    }
  };

  return (
    <section className="admin-section">
      <form className="admin-form" onSubmit={handleCreate}>
        <div className="subhead">
          <h2>Issue a support gift</h2>
        </div>
        <div className="admin-form-grid">
          <label className="field">
            <span>Recipient email</span>
            <input
              type="email"
              required
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Minutes</span>
            <input
              type="number"
              min="1"
              max="600"
              required
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Expires in (days)</span>
            <input
              type="number"
              min="1"
              max="365"
              value={expiresInDays}
              onChange={(e) => setExpiresInDays(e.target.value)}
            />
          </label>
          <label className="field">
            <span>Reason (recorded in the audit trail)</span>
            <input
              type="text"
              required
              minLength={3}
              maxLength={500}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </label>
        </div>
        <Button type="submit">
          <Plus size={15} /> Issue gift
        </Button>
      </form>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="admin-filters">
        <label className="field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUS_OPTIONS.map((option) => (
              <option key={option || "all"} value={option}>{option || "All"}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Recipient contains</span>
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>

      <div className="history-table">
        <div className="table-head">
          <span>Recipient</span>
          <span>Name</span>
          <span>Minutes</span>
          <span>Status</span>
          <span>Code</span>
          <span>Expires</span>
        </div>
        {gifts.map((gift) => (
          <div key={gift.id || gift._id} className="table-row">
            <span>{gift.recipientEmail}</span>
            <span>{gift.recipientName || "—"}</span>
            <span>{gift.minutes}</span>
            <span className="status">{gift.status}</span>
            <span>{gift.codeLast4 ? `••••${gift.codeLast4}` : "—"}</span>
            <span>{gift.expiresAt ? new Date(gift.expiresAt).toLocaleDateString() : "—"}</span>
          </div>
        ))}
        {!loading && gifts.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>
            <Gift size={14} /> No gifts match this filter.
          </p>
        ) : null}
      </div>
    </section>
  );
}

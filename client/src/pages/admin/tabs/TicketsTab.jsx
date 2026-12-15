import { useCallback, useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const STATUS_OPTIONS = ["", "open", "pending", "resolved", "closed"];

export default function TicketsTab() {
  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [openId, setOpenId] = useState(null);
  const [reply, setReply] = useState("");
  const [replyStatus, setReplyStatus] = useState("resolved");
  const [sending, setSending] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (status) params.set("status", status);
      const data = await api.get(`/api/admin/tickets?${params.toString()}`);
      setTickets(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load support tickets.");
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const sendReply = async (ticketId) => {
    const body = reply.trim();
    if (!body || sending) return;
    setSending(true);
    setError("");
    setNotice("");
    try {
      const result = await api.post(`/api/admin/tickets/${ticketId}/reply`, {
        body,
        status: replyStatus,
      });
      setNotice(`Reply sent (email status: ${result.emailStatus || "unknown"}).`);
      setReply("");
      setOpenId(null);
      await load();
    } catch (err) {
      setError(err.message || "The reply could not be sent.");
    } finally {
      setSending(false);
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
          <span>Subject</span>
          <span>Email</span>
          <span>Priority</span>
          <span>Status</span>
          <span>Created</span>
          <span>Actions</span>
        </div>
        {tickets.map((ticket) => {
          const tid = ticket.id || ticket._id;
          return (
            <div key={tid} className="table-row">
              <span>{ticket.subject}</span>
              <span>{ticket.email}</span>
              <span>{ticket.priority || "normal"}</span>
              <span className="status">{ticket.status}</span>
              <span>{ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : "—"}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  title="Reply to ticket"
                  aria-label={`Reply to ${ticket.subject}`}
                  onClick={() => {
                    setOpenId(openId === tid ? null : tid);
                    setReply("");
                    setError("");
                    setNotice("");
                  }}
                >
                  <MessageSquare size={15} />
                </button>
              </div>
            </div>
          );
        })}
        {!loading && tickets.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No support tickets match this filter.</p>
        ) : null}
      </div>

      {openId ? (
        <div className="admin-form" style={{ marginTop: 22 }}>
          <div className="subhead">
            <h2>Reply to ticket</h2>
          </div>
          <label className="field">
            <span>Message</span>
            <textarea
              maxLength={4000}
              value={reply}
              onChange={(event) => setReply(event.target.value)}
              placeholder="Answer the customer's question…"
            />
          </label>
          <label className="field">
            <span>Set status to</span>
            <select value={replyStatus} onChange={(event) => setReplyStatus(event.target.value)}>
              {STATUS_OPTIONS.filter(Boolean).map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </label>
          <Button onClick={() => sendReply(openId)} loading={sending} disabled={!reply.trim()}>
            Send reply
          </Button>
        </div>
      ) : null}
    </section>
  );
}

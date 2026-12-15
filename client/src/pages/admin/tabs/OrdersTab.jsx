import { useCallback, useEffect, useState } from "react";
import { Download, Undo2 } from "lucide-react";
import { api } from "../../../lib/api.js";

const STATUS_OPTIONS = ["", "created", "paid", "failed", "refunded", "cancelled"];

export default function OrdersTab() {
  const [orders, setOrders] = useState([]);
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
      const data = await api.get(`/api/admin/orders?${params.toString()}`);
      setOrders(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load orders.");
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const handleRefund = async (orderId) => {
    const reason = window.prompt("Refund reason (recorded in the audit trail):");
    if (!reason || reason.trim().length < 3) return;
    setError("");
    setNotice("");
    try {
      await api.post(`/api/admin/orders/${orderId}/refund`, { reason: reason.trim() });
      setNotice("Order refunded and the ledger entry was written.");
      await load();
    } catch (err) {
      setError(err.message || "The refund failed.");
    }
  };

  const openInvoice = async (orderId) => {
    setError("");
    setNotice("");
    try {
      const invoice = await api.get(`/api/admin/orders/${orderId}/invoice`);
      if (!invoice?.url) throw new Error("The invoice is not ready yet.");
      window.open(invoice.url, "_blank", "noopener");
    } catch (err) {
      setError(err.message || "The invoice could not be opened.");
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
          <span>Invoice</span>
          <span>Kind</span>
          <span>Amount</span>
          <span>Status</span>
          <span>Date</span>
          <span>Actions</span>
        </div>
        {orders.map((order) => {
          const oid = order.id || order._id;
          const paid = order.status === "paid" || order.status === "captured";
          return (
            <div key={oid} className="table-row">
              <span>{order.invoiceNumber || "—"}</span>
              <span>{order.kind || "tokens"}</span>
              <span>₹{Math.round((order.totalPaise || 0) / 100).toLocaleString("en-IN")}</span>
              <span className="status">{order.status}</span>
              <span>{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"}</span>
              <div style={{ display: "flex", gap: 6 }}>
                {paid ? (
                  <button
                    type="button"
                    title="Open invoice"
                    aria-label="Open invoice"
                    onClick={() => openInvoice(oid)}
                  >
                    <Download size={15} />
                  </button>
                ) : null}
                {paid ? (
                  <button
                    type="button"
                    title="Refund order"
                    aria-label="Refund order"
                    onClick={() => handleRefund(oid)}
                  >
                    <Undo2 size={15} />
                  </button>
                ) : null}
              </div>
            </div>
          );
        })}
        {!loading && orders.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No orders match this filter.</p>
        ) : null}
      </div>
    </section>
  );
}

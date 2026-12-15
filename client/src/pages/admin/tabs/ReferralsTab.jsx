import { useCallback, useEffect, useState } from "react";
import { Award, Ban } from "lucide-react";
import { api } from "../../../lib/api.js";

const STATUS_OPTIONS = ["", "pending", "rewarded", "rejected"];

export default function ReferralsTab() {
  const [referrals, setReferrals] = useState([]);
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
      const data = await api.get(`/api/admin/referrals?${params.toString()}`);
      setReferrals(Array.isArray(data?.items) ? data.items : []);
    } catch (err) {
      setError(err.message || "Could not load referrals.");
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    load();
  }, [load]);

  const minutes = (seconds) => Math.floor(Number(seconds || 0) / 60);

  const act = async (referral, action) => {
    const reason = window.prompt(
      action === "reward"
        ? "Reason for rewarding this referral (recorded in the audit trail):"
        : "Reason for rejecting this referral (recorded in the audit trail):"
    );
    if (!reason || reason.trim().length < 3) return;
    setError("");
    setNotice("");
    try {
      await api.post(`/api/admin/referrals/${referral.id}/${action}`, { reason: reason.trim() });
      setNotice(
        action === "reward"
          ? "Referral rewarded: both sides received the ledger credit."
          : "Referral rejected. No minutes were credited."
      );
      await load();
    } catch (err) {
      setError(err.message || "The referral action failed.");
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

      <p className="library-note">
        A referral is normally paid out automatically after the referred account's first token
        order. Rewarding or rejecting one here writes the same ledger entries and is recorded in the
        audit trail.
      </p>

      <div className="history-table">
        <div className="table-head">
          <span>Code</span>
          <span>Referrer</span>
          <span>Referred</span>
          <span>Status</span>
          <span>Reward</span>
          <span>Created</span>
          <span>Actions</span>
        </div>
        {referrals.map((item) => (
          <div key={item.id || item._id} className="table-row">
            <span>{item.code}</span>
            <span>{item.referrer?.email || "—"}</span>
            <span>{item.referred?.email || "—"}</span>
            <span className="status">{item.status}</span>
            <span>{minutes(item.rewardSecondsReferrer)} min</span>
            <span>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "—"}</span>
            <div style={{ display: "flex", gap: 6 }}>
              {item.status === "pending" || item.status === "qualified" ? (
                <>
                  <button
                    type="button"
                    title="Reward referral"
                    aria-label={`Reward referral ${item.code}`}
                    onClick={() => act(item, "reward")}
                  >
                    <Award size={15} />
                  </button>
                  <button
                    type="button"
                    title="Reject referral"
                    aria-label={`Reject referral ${item.code}`}
                    onClick={() => act(item, "reject")}
                  >
                    <Ban size={15} />
                  </button>
                </>
              ) : null}
            </div>
          </div>
        ))}
        {!loading && referrals.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No referrals match this filter.</p>
        ) : null}
      </div>
    </section>
  );
}

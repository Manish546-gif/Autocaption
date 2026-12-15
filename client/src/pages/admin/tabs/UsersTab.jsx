import { useCallback, useEffect, useState } from "react";
import { Ban, CheckCircle2, Coins, Search, Shield, X } from "lucide-react";
import { api } from "../../../lib/api.js";
import { Button } from "../../../components/ui/Button.jsx";

const ROLE_OPTIONS = ["", "editor", "support_admin", "super_admin"];
const STATUS_OPTIONS = ["", "active", "suspended"];

export default function UsersTab() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [detail, setDetail] = useState(null);
  const [detailBusy, setDetailBusy] = useState(false);
  const [adjustMinutes, setAdjustMinutes] = useState("20");
  const [adjustReason, setAdjustReason] = useState("");
  const [suspendReason, setSuspendReason] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (search.trim()) params.set("q", search.trim());
      if (role) params.set("role", role);
      if (status) params.set("status", status);
      const data = await api.get(`/api/admin/users?${params.toString()}`);
      setUsers(data.items || []);
    } catch (err) {
      setError(err.message || "Could not load users.");
    } finally {
      setLoading(false);
    }
  }, [search, role, status]);

  useEffect(() => {
    const timer = setTimeout(load, search.trim() ? 250 : 0);
    return () => clearTimeout(timer);
  }, [load, search]);

  const openDetail = async (userId) => {
    setDetailBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await api.get(`/api/admin/users/${userId}`);
      setDetail({
        ...(data.user || {}),
        id: data.user?.id || data.user?._id,
        balanceSeconds: data.balanceSeconds ?? 0,
        projectCount: data.projects ?? 0,
        workspaceName: data.workspace?.name || null,
      });
    } catch (err) {
      setError(err.message || "Could not load the user.");
    } finally {
      setDetailBusy(false);
    }
  };

  const run = async (action) => {
    setError("");
    setNotice("");
    try {
      await action();
      setNotice("Done.");
      await load();
      if (detail?.id) await openDetail(detail.id);
    } catch (err) {
      setError(err.message || "The action failed.");
    }
  };

  const suspend = (userId) => {
    const reason = suspendReason.trim() || window.prompt("Reason for suspension (recorded in the audit trail):");
    if (!reason || reason.trim().length < 3) return;
    setSuspendReason("");
    run(() =>
      api.post(`/api/admin/users/${userId}/suspend`, { status: "suspended", reason: reason.trim() })
    );
  };

  const restore = (userId) => run(() => api.post(`/api/admin/users/${userId}/restore`));

  const adjust = (userId) => {
    const minutes = Number(adjustMinutes);
    if (!Number.isFinite(minutes) || minutes === 0) {
      setError("Enter a non-zero number of minutes.");
      return;
    }
    const reason = adjustReason.trim();
    if (reason.length < 3) {
      setError("Enter a reason — it is written to the audit trail.");
      return;
    }
    run(() =>
      api.post(`/api/admin/users/${userId}/tokens`, {
        deltaSeconds: Math.round(minutes * 60),
        reason,
      })
    );
  };

  const changeRole = (userId, nextRole) => {
    if (!nextRole) return;
    const reason = window.prompt("Reason for the role change (recorded in the audit trail):");
    if (!reason || reason.trim().length < 3) return;
    run(() =>
      api.patch(`/api/admin/users/${userId}`, { role: nextRole, reason: reason.trim() })
    );
  };

  return (
    <section className="admin-section">
      <div className="admin-filters">
        <label className="field">
          <span>Search</span>
          <div className="search-inline">
            <Search size={15} />
            <input
              type="text"
              placeholder="Name, email or referral code"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </label>
        <label className="field">
          <span>Role</span>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            {ROLE_OPTIONS.map((option) => (
              <option key={option || "all"} value={option}>{option || "All"}</option>
            ))}
          </select>
        </label>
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
          <span>Name</span>
          <span>Email</span>
          <span>Role</span>
          <span>Status</span>
          <span>Joined</span>
          <span>Actions</span>
        </div>
        {users.map((user) => {
          const uid = user.id || user._id;
          return (
            <div key={uid} className="table-row">
              <span>{user.name || "—"}</span>
              <span>{user.email}</span>
              <span>{user.role}</span>
              <span className="status">{user.status || "active"}</span>
              <span>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}</span>
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  title="View user detail"
                  aria-label={`View ${user.email}`}
                  onClick={() => openDetail(uid)}
                >
                  <Shield size={15} />
                </button>
                {user.status === "suspended" ? (
                  <button
                    type="button"
                    title="Restore user"
                    aria-label={`Restore ${user.email}`}
                    onClick={() => restore(uid)}
                  >
                    <CheckCircle2 size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    title="Suspend user"
                    aria-label={`Suspend ${user.email}`}
                    onClick={() => suspend(uid)}
                  >
                    <Ban size={15} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {!loading && users.length === 0 ? (
          <p style={{ color: "var(--muted)", padding: "24px 0" }}>No users match this filter.</p>
        ) : null}
      </div>

      {detailBusy ? <p className="library-note">Loading user…</p> : null}

      {detail ? (
        <div className="admin-form" style={{ marginTop: 22 }}>
          <div className="subhead">
            <h2>{detail.name || detail.email}</h2>
            <button type="button" onClick={() => setDetail(null)} aria-label="Close user detail">
              <X size={15} />
            </button>
          </div>
          <div className="admin-form-grid">
            <label className="field">
              <span>Email</span>
              <input type="email" value={detail.email || ""} readOnly />
            </label>
            <label className="field">
              <span>Role</span>
              <select
                value={detail.role || "editor"}
                onChange={(event) => changeRole(detail.id || detail._id, event.target.value)}
              >
                {ROLE_OPTIONS.filter(Boolean).map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Balance</span>
              <input
                type="text"
                readOnly
                value={`${Math.floor((detail.balanceSeconds || 0) / 60)} min`}
              />
            </label>
            <label className="field">
              <span>Projects</span>
              <input type="text" readOnly value={detail.projectCount ?? "—"} />
            </label>
            <label className="field">
              <span>Referral code</span>
              <input type="text" readOnly value={detail.referralCode || "—"} />
            </label>
            <label className="field">
              <span>Joined</span>
              <input
                type="text"
                readOnly
                value={detail.createdAt ? new Date(detail.createdAt).toLocaleString() : "—"}
              />
            </label>
          </div>

          <div className="admin-form-grid" style={{ marginTop: 10 }}>
            <label className="field">
              <span>Adjust tokens (minutes, may be negative)</span>
              <input
                type="number"
                step="1"
                value={adjustMinutes}
                onChange={(event) => setAdjustMinutes(event.target.value)}
              />
            </label>
            <label className="field">
              <span>Reason (recorded in the audit trail)</span>
              <input
                type="text"
                maxLength={500}
                value={adjustReason}
                onChange={(event) => setAdjustReason(event.target.value)}
                placeholder="Support credit for failed render"
              />
            </label>
            <div className="field">
              <span>&nbsp;</span>
              <Button onClick={() => adjust(detail.id || detail._id)}>
                <Coins size={15} /> Apply adjustment
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

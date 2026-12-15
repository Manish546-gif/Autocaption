import { useCallback, useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Shield } from "lucide-react";
import { api } from "../../../lib/api.js";

const CHART_COLORS = ["#111111", "#6b6b6b", "#b5b5b5"];

function StatCard({ label, value, hint }) {
  return (
    <article className="admin-stat-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="label">{label}</span>
        <Shield size={16} />
      </div>
      <h3>{typeof value === "number" || typeof value === "string" ? value : "—"}</h3>
      {hint ? <small className="admin-stat-hint">{hint}</small> : null}
    </article>
  );
}

function metricValue(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : "—";
}

export default function OverviewTab() {
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setOverview(await api.get("/api/admin/overview"));
    } catch (err) {
      setError(err.message || "Could not load the overview.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const counts = overview?.counts || {};
  const series = overview?.series || {};
  const revenuePaise =
    typeof counts.revenuePaise === "number"
      ? counts.revenuePaise
      : typeof overview?.revenuePaise === "number"
        ? overview.revenuePaise
        : null;
  const chartData = (series.signups || []).map((row, index) => ({
    date: row.date.slice(5),
    signups: row.count,
    projects: series.projects?.[index]?.count || 0,
    revenue: Math.round((series.orders?.[index]?.value || 0) / 100),
  }));

  if (loading && !overview) {
    return <p className="library-note">Loading the overview…</p>;
  }

  return (
    <section className="admin-section">
      {error ? (
        <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>
          {error}
        </div>
      ) : null}

      <div className="admin-stats-grid">
        <StatCard label="USERS" value={metricValue(counts.users)} hint={`${counts.editors || 0} active editors`} />
        <StatCard label="ACTIVE JOBS" value={metricValue(counts.jobsQueued)} hint={`${counts.jobsTotal || 0} jobs total`} />
        <StatCard
          label="FAILED JOBS"
          value={metricValue(counts.jobsFailed)}
          hint={`${counts.failureRate ?? 0}% failure rate`}
        />
        <StatCard
          label="REVENUE"
          value={
            revenuePaise !== null ? `₹${Math.round(revenuePaise / 100).toLocaleString("en-IN")}` : "—"
          }
          hint={`${counts.paidOrders || 0} paid orders`}
        />
        <StatCard
          label="PROCESSING COST"
          value={
            typeof counts.processingSeconds === "number"
              ? `${Math.round(counts.processingSeconds / 60).toLocaleString("en-IN")} min`
              : "—"
          }
          hint="Token minutes charged"
        />
        <StatCard label="OPEN TICKETS" value={metricValue(counts.ticketsOpen)} hint={`${counts.projects || 0} projects`} />
      </div>

      {chartData.length ? (
        <div className="admin-charts">
          <article className="admin-chart-card">
            <span className="label">LAST 14 DAYS</span>
            <h3>Signups and projects</h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <CartesianGrid stroke="#e4e4e4" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={11} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={11} width={28} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="signups" stroke={CHART_COLORS[0]} strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="projects" stroke={CHART_COLORS[1]} strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </article>
          <article className="admin-chart-card">
            <span className="label">LAST 14 DAYS</span>
            <h3>Revenue (₹)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid stroke="#e4e4e4" vertical={false} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={11} />
                <YAxis tickLine={false} axisLine={false} fontSize={11} width={42} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="revenue" fill={CHART_COLORS[0]} radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </article>
        </div>
      ) : null}

      {overview?.recentAudit?.length ? (
        <div className="history-table" style={{ marginTop: 24 }}>
          <div className="table-head">
            <span>Action</span>
            <span>Actor role</span>
            <span>Entity</span>
            <span>Time</span>
          </div>
          {overview.recentAudit.map((log) => (
            <div key={log._id || log.id} className="table-row">
              <span>{log.action}</span>
              <span>{log.actorRole || "—"}</span>
              <span>{log.entityType}</span>
              <span>{log.createdAt ? new Date(log.createdAt).toLocaleString() : "—"}</span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

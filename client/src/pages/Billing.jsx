import { useState, useEffect, useCallback } from "react";
import { Download, Zap, CheckCircle2, X, AlertTriangle, Users, Copy } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";

const ORDER_STATUS_LABELS = {
  created: "Created",
  pending: "Pending",
  paid: "Paid",
  captured: "Paid",
  failed: "Failed",
  refunded: "Refunded",
};

export default function Billing() {
  const { availableSeconds, refreshBalance } = useAuth();
  const [selectedPack, setSelectedPack] = useState(0);
  const [packs, setPacks] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [buying, setBuying] = useState(false);
  const [buyError, setBuyError] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [referrals, setReferrals] = useState(null);
  const [referralCode, setReferralCode] = useState("");
  const [referralMessage, setReferralMessage] = useState("");
  const [referralBusy, setReferralBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const loadBilling = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [packData, orderData, referralData] = await Promise.all([
        api.get("/api/packs"),
        api.get("/api/billing/orders"),
        api.get("/api/referrals"),
      ]);
      setPacks(Array.isArray(packData?.items) ? packData.items : []);
      setOrders(Array.isArray(orderData?.items) ? orderData.items : []);
      setReferrals(referralData || null);
    } catch (err) {
      setLoadError(err.message || "Could not load billing information.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBilling();
    refreshBalance();
  }, [loadBilling, refreshBalance]);

  const formatPackPrice = (pack) => {
    if (pack.pricePaise == null) return "—";
    return `₹${Math.round(pack.pricePaise / 100).toLocaleString("en-IN")}`;
  };

  const formatPackRate = (pack) => {
    if (pack.pricePaise != null && pack.minutes) {
      return `₹${(pack.pricePaise / 100 / pack.minutes).toFixed(2)} / min`;
    }
    return "Never expires";
  };

  const formatAmount = (paise) => {
    if (paise == null) return "—";
    return `₹${Math.round(paise / 100).toLocaleString("en-IN")}`;
  };

  const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
  };

  const formatMinutes = (seconds) => {
    const mins = Math.floor(seconds / 60);
    return `${mins} min${mins !== 1 ? "s" : ""}`;
  };

  const openInvoice = async (orderId) => {
    setBuyError("");
    try {
      const invoice = await api.get(`/api/orders/${orderId}/invoice`);
      if (!invoice?.url) throw new Error("The invoice is not ready yet.");
      window.open(invoice.url, "_blank", "noopener");
    } catch (err) {
      setBuyError(err.message || "The invoice could not be opened.");
    }
  };

  const handleBuyPack = async () => {
    const pack = packs[selectedPack];
    if (!pack || buying) return;
    setBuying(true);
    setBuyError("");
    try {
      const created = await api.post("/api/orders", { packId: pack.id, kind: "tokens" });
      const order = created?.order;
      if (!order?.id) throw new Error("The server did not return an order.");
      let paid = false;
      if (created.payment?.provider === "mock") {
        await api.post(`/api/orders/${order.id}/mock-pay`);
        paid = true;
        await refreshBalance();
      }
      setReceipt({
        id: order.id,
        minutes: order.minutes ?? pack.minutes,
        totalPaise: order.totalPaise ?? pack.pricePaise,
        paid,
        provider: created.payment?.provider || order.provider || "unknown",
      });
      await loadBilling();
    } catch (err) {
      setBuyError(err.message || "The order could not be created.");
    } finally {
      setBuying(false);
    }
  };

  const copyReferralLink = async () => {
    if (!referrals?.link) return;
    try {
      await navigator.clipboard.writeText(referrals.link);
      setCopied(true);
    } catch {
      setReferralMessage("Copy failed — select the link and copy it manually.");
    }
  };

  const applyReferral = async (event) => {
    event.preventDefault();
    const code = referralCode.trim().toUpperCase();
    if (!code || referralBusy) return;
    setReferralBusy(true);
    setReferralMessage("");
    try {
      await api.post("/api/referrals/apply", { code });
      setReferralCode("");
      setReferralMessage(`Code ${code} applied. You both earn ${Math.round((referrals?.rewardSeconds || 0) / 60)} minutes after the first purchase.`);
      await loadBilling();
    } catch (err) {
      setReferralMessage(err.message || "That referral code could not be applied.");
    } finally {
      setReferralBusy(false);
    }
  };

  const historyRows = orders.map((order) => ({
    id: order.id || order._id,
    date: formatDate(order.createdAt),
    description: order.kind === "gift" ? "Gift pack" : "Token pack",
    minutes: order.minutes ? `+${order.minutes} min` : "—",
    amount: formatAmount(order.totalPaise),
    status: ORDER_STATUS_LABELS[order.status] || order.status || "Unknown",
    paid: order.status === "paid" || order.status === "captured",
  }));

  return (
    <div className="app-page billing-page">
      <header className="page-header">
        <div><span className="label">TOKENS & INVOICES</span><h1>Billing</h1></div>
        <div className="balance"><Zap size={17} /><span><b>{formatMinutes(availableSeconds)}</b> available</span></div>
      </header>
      <section>
        <div className="subhead"><h2>Top up your studio</h2><span>Tokens never expire</span></div>
        {loadError ? (
          <div className="empty-state" role="alert">
            <AlertTriangle size={18} />
            <p>{loadError}</p>
            <Button variant="outline" onClick={loadBilling}>Try again</Button>
          </div>
        ) : loading ? (
          <div className="empty-state"><p>Loading token packs…</p></div>
        ) : packs.length === 0 ? (
          <div className="empty-state"><p>No token packs are available right now. Check back later.</p></div>
        ) : (
          <div className="token-grid">
            {packs.map((pack, index) => (
              <article
                key={pack.id || pack.minutes}
                className={`token-pack ${index === selectedPack ? "selected" : ""}`}
                onClick={() => setSelectedPack(index)}
              >
                {pack.badge && <span className="tag">{pack.badge}</span>}
                <Zap size={20} />
                <h3>{pack.minutes} min</h3>
                <b>{formatPackPrice(pack)}</b>
                <p>{formatPackRate(pack)}</p>
                <Button
                  variant={index === selectedPack ? "primary" : "outline"}
                  onClick={handleBuyPack}
                  disabled={buying || index !== selectedPack}
                >
                  {buying && index === selectedPack ? "Creating order…" : index === selectedPack ? "Buy pack" : "Select"}
                </Button>
              </article>
            ))}
          </div>
        )}
        {buyError ? <p className="field-error" role="alert">{buyError}</p> : null}
      </section>
      <section className="history">
        <div className="subhead"><h2>History</h2><button type="button" onClick={loadBilling} aria-label="Refresh history"><Download size={14} /></button></div>
        <div className="history-table">
          <div className="table-head"><span>Date</span><span>Description</span><span>Minutes</span><span>Amount</span><span>Status</span></div>
          {loading ? (
            <div className="table-row"><span>Loading orders…</span></div>
          ) : historyRows.length === 0 ? (
            <div className="table-row"><span>No orders yet.</span></div>
          ) : (
            historyRows.map((row) => (
              <div key={row.id} className="table-row">
                <span>{row.date}</span>
                <span>{row.description}</span>
                <span>{row.minutes}</span>
                <span>{row.amount}</span>
                <span className="status">{row.status}</span>
                <button
                  type="button"
                  aria-label={`Download invoice for order ${row.id}`}
                  disabled={!row.paid}
                  onClick={() => openInvoice(row.id)}
                >
                  <Download size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
      <section className="history">
        <div className="subhead"><h2>Referrals</h2><span>{referrals ? `${referrals.total} joined` : ""}</span></div>
        {!referrals ? (
          <p className="library-note">Loading referral details…</p>
        ) : (
          <div className="referral-panel">
            <div className="referral-code">
              <span className="label">YOUR CODE</span>
              <b>{referrals.code || "—"}</b>
              <small>
                {referrals.rewardSeconds
                  ? `You and your friend each get ${Math.round(referrals.rewardSeconds / 60)} minutes after their first purchase.`
                  : "Referral rewards are configured by the studio."}
              </small>
              {referrals.link ? (
                <div className="referral-link">
                  <input type="text" readOnly value={referrals.link} aria-label="Your referral link" />
                  <Button variant="outline" size="sm" onClick={copyReferralLink}>
                    <Copy size={14} /> {copied ? "Copied" : "Copy"}
                  </Button>
                </div>
              ) : null}
            </div>
            <div className="referral-stats">
              <div><span>Joined</span><b>{referrals.total}</b></div>
              <div><span>Rewarded</span><b>{referrals.rewarded}</b></div>
              <div><span>Pending</span><b>{referrals.pending}</b></div>
              <div><span>Minutes earned</span><b>{Math.round((referrals.secondsEarned || 0) / 60)}</b></div>
            </div>
            <form className="referral-apply" onSubmit={applyReferral}>
              <label className="field">
                <span>Using a friend&apos;s code?</span>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(event) => setReferralCode(event.target.value.toUpperCase())}
                  placeholder="FRIEND123"
                  maxLength={40}
                />
              </label>
              <Button type="submit" loading={referralBusy} disabled={!referralCode.trim()}>
                <Users size={15} /> Apply code
              </Button>
              {referralMessage ? <p className="library-note" role="status">{referralMessage}</p> : null}
            </form>
          </div>
        )}
      </section>
      {receipt ? (
        <div className="modal-backdrop" onClick={() => setReceipt(null)}>
          <div className="modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setReceipt(null)} aria-label="Close"><X size={18} /></button>
            <div className="modal-icon"><CheckCircle2 size={24} /></div>
            <h2>{receipt.paid ? "Order created and paid" : "Order created"}</h2>
            <p>
              {receipt.paid
                ? `${receipt.minutes} minutes were added to your balance.`
                : `Complete the payment for ${receipt.minutes} minutes with ${receipt.provider}.`}
            </p>
            <p className="modal-note">Order {receipt.id} · {formatAmount(receipt.totalPaise)}</p>
            <div className="modal-actions">
              <Button variant="outline" onClick={() => setReceipt(null)}>Close</Button>
              {receipt.paid ? (
                <Button onClick={() => openInvoice(receipt.id)}>View invoice</Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

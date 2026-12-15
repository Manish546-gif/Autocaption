import { useCallback, useEffect, useState } from "react";
import { Gift, Mail, RefreshCw, Ticket } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";
import { api } from "../lib/api.js";
import { Button } from "../components/ui/Button.jsx";

const GIFT_STATUS_LABELS = {
  sent: "Sent",
  redeemed: "Redeemed",
  expired: "Expired",
  revoked: "Revoked",
};

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}

export default function Gifts() {
  const { refreshBalance } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [packs, setPacks] = useState([]);
  const [sent, setSent] = useState([]);
  const [received, setReceived] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [packId, setPackId] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [giftCode, setGiftCode] = useState("");
  const [redeeming, setRedeeming] = useState(false);
  const [redeemCode, setRedeemCode] = useState("");
  const [linkedGift, setLinkedGift] = useState(null);
  const [linkedGiftError, setLinkedGiftError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [packData, sentData, receivedData] = await Promise.all([
        api.get("/api/packs"),
        api.get("/api/gifts"),
        api.get("/api/gifts/received"),
      ]);
      const giftPacks = (packData?.items || []).filter((pack) => pack.kind === "gift" && pack.active !== false);
      setPacks(giftPacks);
      setPackId((current) => current || giftPacks[0]?.id || "");
      setSent(sentData?.items || []);
      setReceived(receivedData?.items || []);
    } catch (err) {
      setError(err.message || "Could not load gifts.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /**
   * The emailed gift link is `/app/gifts?code=SUB-XXXX-XXXX`. Pick the code
   * up from the URL so the recipient can redeem straight from the link, and
   * show what the code is worth before anything is charged to the balance.
   */
  useEffect(() => {
    const raw = searchParams.get("code");
    if (!raw) {
      setLinkedGift(null);
      setLinkedGiftError("");
      return undefined;
    }
    const clean = raw.trim().toUpperCase();
    setRedeemCode(clean);
    setLinkedGift(null);
    setLinkedGiftError("");
    let cancelled = false;
    api
      .get(`/api/gifts/preview?code=${encodeURIComponent(clean)}`)
      .then((data) => {
        if (!cancelled) setLinkedGift(data?.gift || null);
      })
      .catch((err) => {
        if (!cancelled) setLinkedGiftError(err.message || "That gift code could not be found.");
      });
    return () => {
      cancelled = true;
    };
  }, [searchParams]);

  const clearLinkCode = useCallback(() => {
    const next = new URLSearchParams(searchParams);
    next.delete("code");
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const handleSendGift = async (event) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    setNotice("");
    setGiftCode("");
    try {
      const created = await api.post("/api/gifts", {
        packId,
        recipientEmail: recipientEmail.trim(),
        recipientName: recipientName.trim(),
        message: message.trim(),
      });
      const order = created?.order;
      if (!order?.id) throw new Error("The server did not return an order.");
      let code = null;
      if (created.payment?.provider === "mock") {
        const paid = await api.post(`/api/orders/${order.id}/mock-pay`);
        code = paid?.gift?.code || null;
      }
      setGiftCode(code || "");
      setNotice(
        code
          ? `Gift sent to ${recipientEmail.trim()}. Local preview code: ${code}`
          : `Gift sent to ${recipientEmail.trim()}. The gift code was emailed to the recipient.`
      );
      setRecipientEmail("");
      setRecipientName("");
      setMessage("");
      await load();
      await refreshBalance();
    } catch (err) {
      setError(err.message || "The gift could not be sent.");
    } finally {
      setSending(false);
    }
  };

  const handleRedeem = async (event) => {
    event.preventDefault();
    if (redeeming) return;
    setRedeeming(true);
    setError("");
    setNotice("");
    try {
      const result = await api.post("/api/gifts/redeem", { code: redeemCode.trim() });
      setNotice(`Redeemed ${result?.gift?.minutes ?? "—"} minutes. The balance is updated.`);
      setRedeemCode("");
      clearLinkCode();
      await load();
      await refreshBalance();
    } catch (err) {
      setError(err.message || "The gift code could not be redeemed.");
    } finally {
      setRedeeming(false);
    }
  };

  /**
   * Redeem straight from the "Gifts received" list. The server checks that
   * the signed-in account is the recipient, so the code never has to be
   * copied out of the email.
   */
  const handleRedeemReceived = async (gift) => {
    if (redeeming) return;
    setRedeeming(true);
    setError("");
    setNotice("");
    try {
      const result = await api.post(`/api/gifts/${gift.id}/redeem`);
      setNotice(`Redeemed ${result?.gift?.minutes ?? "—"} minutes. The balance is updated.`);
      await load();
      await refreshBalance();
    } catch (err) {
      setError(err.message || "The gift could not be redeemed.");
    } finally {
      setRedeeming(false);
    }
  };

  const handleRevoke = async (giftId) => {
    setError("");
    setNotice("");
    try {
      const result = await api.post(`/api/gifts/${giftId}/revoke`);
      setNotice(
        result?.refundedToBalance
          ? "Gift revoked. The reserved minutes were returned to your balance."
          : "Gift revoked. The code can no longer be redeemed; any payment refund follows the order refund process."
      );
      await load();
      await refreshBalance();
    } catch (err) {
      setError(err.message || "The gift could not be revoked.");
    }
  };

  return (
    <div className="app-page gifts-page">
      <header className="page-header">
        <div><span className="label">GIFTS</span><h1>Gift tokens</h1></div>
        <Button variant="outline" onClick={load} loading={loading}>
          <RefreshCw size={15} /> Refresh
        </Button>
      </header>

      {error ? <div className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>{error}</div> : null}
      {notice ? <div className="modal-status" role="status">{notice}</div> : null}

      <div className="gift-grid">
        <section className="gift-card">
          <div className="gift-card-head">
            <Gift size={18} />
            <div>
              <h2>Send a gift</h2>
              <p>The recipient gets the code by email. One code can be redeemed once.</p>
            </div>
          </div>
          <form className="modal-form" onSubmit={handleSendGift}>
            <label className="field">
              <span>Gift pack</span>
              <select value={packId} onChange={(event) => setPackId(event.target.value)} required>
                {packs.length === 0 ? <option value="">No gift packs available</option> : null}
                {packs.map((pack) => (
                  <option key={pack.id} value={pack.id}>
                    {pack.minutes} minutes — ₹{Math.round(pack.pricePaise / 100).toLocaleString("en-IN")}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Recipient email</span>
              <input
                type="email"
                value={recipientEmail}
                onChange={(event) => setRecipientEmail(event.target.value)}
                placeholder="friend@studio.com"
                required
              />
            </label>
            <label className="field">
              <span>Recipient name <small>OPTIONAL</small></span>
              <input
                type="text"
                value={recipientName}
                onChange={(event) => setRecipientName(event.target.value)}
                placeholder="Who is this for?"
              />
            </label>
            <label className="field">
              <span>Message <small>OPTIONAL</small></span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Add a note for the recipient"
                maxLength={280}
              />
            </label>
            <Button type="submit" loading={sending} disabled={!packId || packs.length === 0}>
              <Mail size={15} /> Send gift
            </Button>
            {giftCode ? (
              <p className="gift-code">
                <span className="label">GIFT CODE</span>
                <b>{giftCode}</b>
              </p>
            ) : null}
          </form>
        </section>

        <section className="gift-card">
          <div className="gift-card-head">
            <Ticket size={18} />
            <div>
              <h2>Redeem a gift</h2>
              <p>Enter the code you received. It looks like SUB-XXXX-XXXX.</p>
            </div>
          </div>
          <form className="modal-form" onSubmit={handleRedeem}>
            {linkedGift ? (
              <div className="gift-code gift-ready">
                <span className="label">GIFT READY</span>
                <b>
                  {linkedGift.minutes} min from {linkedGift.senderName || linkedGift.recipientName || "a friend"}
                </b>
                {linkedGift.message ? <p className="gift-note">{linkedGift.message}</p> : null}
              </div>
            ) : null}
            {linkedGiftError ? (
              <p className="modal-status" role="alert" style={{ color: "var(--color-danger)" }}>
                {linkedGiftError}
              </p>
            ) : null}
            <label className="field">
              <span>Gift code</span>
              <input
                type="text"
                value={redeemCode}
                onChange={(event) => setRedeemCode(event.target.value.toUpperCase())}
                placeholder="SUB-XXXX-XXXX"
                required
              />
            </label>
            <Button type="submit" loading={redeeming} disabled={!redeemCode.trim()}>
              Redeem minutes
            </Button>
          </form>
        </section>
      </div>

      <section className="history">
        <div className="subhead"><h2>Gifts you sent</h2></div>
        <div className="history-table">
          <div className="table-head"><span>Recipient</span><span>Minutes</span><span>Status</span><span>Created</span><span>Expires</span><span></span></div>
          {sent.map((gift) => (
            <div key={gift.id} className="table-row">
              <span>{gift.recipientEmail}</span>
              <span>{gift.minutes} min</span>
              <span className="status">{GIFT_STATUS_LABELS[gift.status] || gift.status}</span>
              <span>{formatDate(gift.createdAt)}</span>
              <span>{formatDate(gift.expiresAt)}</span>
              <span>
                {gift.status === "sent" ? (
                  <button type="button" onClick={() => handleRevoke(gift.id)}>Revoke</button>
                ) : null}
              </span>
            </div>
          ))}
          {!loading && sent.length === 0 ? <div className="table-row"><span>No gifts sent yet.</span></div> : null}
        </div>
      </section>

      <section className="history">
        <div className="subhead"><h2>Gifts received</h2></div>
        <div className="history-table">
          <div className="table-head"><span>From</span><span>Minutes</span><span>Status</span><span>Received</span><span>Message</span><span></span></div>
          {received.map((gift) => (
            <div key={gift.id} className="table-row">
              <span>{gift.senderName || gift.recipientName || "SUBSCRIPT"}</span>
              <span>{gift.minutes} min</span>
              <span className="status">{GIFT_STATUS_LABELS[gift.status] || gift.status}</span>
              <span>{formatDate(gift.redeemedAt || gift.createdAt)}</span>
              <span>{gift.message || "—"}</span>
              <span>
                {gift.status === "sent" ? (
                  <button type="button" onClick={() => handleRedeemReceived(gift)} disabled={redeeming}>
                    Redeem
                  </button>
                ) : null}
              </span>
            </div>
          ))}
          {!loading && received.length === 0 ? <div className="table-row"><span>No gifts received yet.</span></div> : null}
        </div>
        {received.some((gift) => gift.status === "sent") ? (
          <p className="gift-note">
            A gift adds minutes to your balance when you redeem it. Until then it stays in this list as sent.
          </p>
        ) : null}
      </section>
    </div>
  );
}

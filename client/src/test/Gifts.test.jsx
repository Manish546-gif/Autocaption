import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Gifts from "../pages/Gifts.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

const authMocks = vi.hoisted(() => ({ refreshBalance: vi.fn() }));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("../lib/auth.jsx", () => ({ useAuth: () => authMocks }));

function renderGifts({ route = "/app/gifts" } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Gifts />
    </MemoryRouter>
  );
}

function routeApi({ packs, sent = [], received = [], preview = null } = {}) {
  apiMocks.get.mockImplementation(async (path) => {
    if (path === "/api/packs") {
      return {
        items: packs ?? [
          { id: "gift-100", kind: "gift", minutes: 100, pricePaise: 49900, active: true },
          { id: "tok-100", kind: "tokens", minutes: 100, pricePaise: 49900, active: true },
        ],
      };
    }
    if (path === "/api/gifts") return { items: sent };
    if (path === "/api/gifts/received") return { items: received };
    if (path.startsWith("/api/gifts/preview")) return preview ? { gift: preview } : {};
    return {};
  });
}

describe("Gifts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    routeApi();
  });

  it("only lists gift packs, not token packs", async () => {
    renderGifts();
    const select = await screen.findByLabelText("Gift pack");
    expect(select.querySelectorAll("option")).toHaveLength(1);
    expect(screen.getByText(/100 minutes — ₹499/)).toBeInTheDocument();
  });

  it("sends a gift, completes the local payment and shows the code", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockImplementation(async (path) => {
      if (path === "/api/gifts") {
        return { order: { id: "o1" }, payment: { provider: "mock" } };
      }
      if (path === "/api/orders/o1/mock-pay") {
        return { gift: { id: "g1", code: "SUB-AAAA-BBBB", emailStatus: "sent" } };
      }
      return {};
    });

    renderGifts();
    await user.type(await screen.findByLabelText("Recipient email"), "friend@studio.com");
    await user.click(screen.getByRole("button", { name: /send gift/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/gifts", {
        packId: "gift-100",
        recipientEmail: "friend@studio.com",
        recipientName: "",
        message: "",
      })
    );
    expect(await screen.findByText("SUB-AAAA-BBBB")).toBeInTheDocument();
    expect(authMocks.refreshBalance).toHaveBeenCalled();
  });

  it("never invents a code when the server does not return one", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({
      order: { id: "o2" },
      payment: { provider: "razorpay" },
    });

    renderGifts();
    await user.type(await screen.findByLabelText("Recipient email"), "friend@studio.com");
    await user.click(screen.getByRole("button", { name: /send gift/i }));

    expect(
      await screen.findByText("Gift sent to friend@studio.com. The gift code was emailed to the recipient.")
    ).toBeInTheDocument();
  });

  it("redeems a code and reports the credited minutes", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ gift: { id: "g1", minutes: 100 } });

    renderGifts();
    const input = await screen.findByLabelText("Gift code");
    await user.type(input, "sub-aaaa-bbbb");
    await user.click(screen.getByRole("button", { name: /redeem minutes/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/gifts/redeem", { code: "SUB-AAAA-BBBB" })
    );
    expect(await screen.findByText(/Redeemed 100 minutes/)).toBeInTheDocument();
  });

  it("surfaces a redemption failure", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockRejectedValue(new Error("That gift code has already been redeemed."));

    renderGifts();
    await user.type(await screen.findByLabelText("Gift code"), "SUB-AAAA-BBBB");
    await user.click(screen.getByRole("button", { name: /redeem minutes/i }));

    expect(await screen.findByText("That gift code has already been redeemed.")).toBeInTheDocument();
  });

  it("revokes a sent gift and reports whether the balance was refunded", async () => {
    const user = userEvent.setup();
    routeApi({
      sent: [
        {
          id: "g1",
          recipientEmail: "friend@studio.com",
          minutes: 100,
          status: "sent",
          createdAt: "2026-01-01T00:00:00.000Z",
          expiresAt: "2026-02-01T00:00:00.000Z",
        },
      ],
    });
    apiMocks.post.mockResolvedValue({ ok: true, refundedToBalance: true });

    renderGifts();
    await user.click(await screen.findByRole("button", { name: "Revoke" }));

    await waitFor(() => expect(apiMocks.post).toHaveBeenCalledWith("/api/gifts/g1/revoke"));
    expect(
      await screen.findByText("Gift revoked. The reserved minutes were returned to your balance.")
    ).toBeInTheDocument();
  });

  it("picks the code up from the emailed link and previews the gift", async () => {
    routeApi({
      preview: { minutes: 50, senderName: "A friend", message: "For your next cut", status: "sent" },
    });

    renderGifts({ route: "/app/gifts?code=SUB-AAAA-BBBB" });

    await waitFor(() => expect(apiMocks.get).toHaveBeenCalledWith("/api/gifts/preview?code=SUB-AAAA-BBBB"));
    expect(await screen.findByLabelText("Gift code")).toHaveValue("SUB-AAAA-BBBB");
    expect(await screen.findByText(/50 min from A friend/)).toBeInTheDocument();
    expect(screen.getByText("For your next cut")).toBeInTheDocument();
  });

  it("reports a link code that does not exist instead of pretending", async () => {
    apiMocks.get.mockImplementation(async (path) => {
      if (path.startsWith("/api/gifts/preview")) throw new Error("That gift code does not exist");
      if (path === "/api/packs") return { items: [] };
      return { items: [] };
    });

    renderGifts({ route: "/app/gifts?code=SUB-ZZZZ-ZZZZ" });

    expect(await screen.findByText("That gift code does not exist")).toBeInTheDocument();
  });

  it("redeems a received gift straight from the list", async () => {
    const user = userEvent.setup();
    routeApi({
      received: [
        {
          id: "gift-9",
          senderName: "SUBSCRIPT",
          minutes: 50,
          status: "sent",
          message: "A little something",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
      ],
    });
    apiMocks.post.mockResolvedValue({ gift: { id: "gift-9", minutes: 50 } });

    renderGifts();
    await user.click(await screen.findByRole("button", { name: "Redeem" }));

    await waitFor(() => expect(apiMocks.post).toHaveBeenCalledWith("/api/gifts/gift-9/redeem"));
    expect(await screen.findByText(/Redeemed 50 minutes/)).toBeInTheDocument();
    expect(authMocks.refreshBalance).toHaveBeenCalled();
  });

  it("says that a pending gift only reaches the balance once it is redeemed", async () => {
    routeApi({
      received: [
        {
          id: "gift-10",
          senderName: "SUBSCRIPT",
          minutes: 30,
          status: "sent",
          message: "",
          createdAt: "2026-01-01T00:00:00.000Z",
        },
      ],
    });

    renderGifts();

    expect(
      await screen.findByText(/A gift adds minutes to your balance when you redeem it/)
    ).toBeInTheDocument();
  });

  it("does not offer to redeem a gift that was already redeemed", async () => {
    routeApi({
      received: [
        {
          id: "gift-11",
          senderName: "SUBSCRIPT",
          minutes: 30,
          status: "redeemed",
          message: "",
          createdAt: "2026-01-01T00:00:00.000Z",
          redeemedAt: "2026-01-02T00:00:00.000Z",
        },
      ],
    });

    renderGifts();

    expect(await screen.findByText("Redeemed")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Redeem" })).not.toBeInTheDocument();
  });
});

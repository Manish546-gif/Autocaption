import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Billing from "../pages/Billing.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

const authMocks = vi.hoisted(() => ({
  availableSeconds: 1200,
  refreshBalance: vi.fn(),
}));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("../lib/auth.jsx", () => ({ useAuth: () => authMocks }));

const PACKS = {
  items: [
    { id: "pack-100", minutes: 100, pricePaise: 49900, kind: "tokens", active: true },
    { id: "pack-300", minutes: 300, pricePaise: 119900, kind: "tokens", active: true },
  ],
};

const REFERRALS = {
  code: "EDITORA1B2C3",
  link: "https://subscript.app/r/EDITORA1B2C3",
  rewardSeconds: 1200,
  total: 3,
  rewarded: 1,
  pending: 2,
  secondsEarned: 2400,
};

function routeApi(overrides = {}) {
  apiMocks.get.mockImplementation(async (path) => {
    if (path === "/api/packs") return overrides.packs ?? PACKS;
    if (path === "/api/billing/orders") return overrides.orders ?? { items: [] };
    if (path === "/api/referrals") return overrides.referrals ?? REFERRALS;
    if (path.startsWith("/api/orders/") && path.endsWith("/invoice")) {
      return { url: "https://example.test/invoice.pdf" };
    }
    return {};
  });
}

describe("Billing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    routeApi();
  });

  it("renders the packs returned by the API, never hard-coded prices", async () => {
    render(<Billing />);
    expect(await screen.findByText("100 min")).toBeInTheDocument();
    expect(screen.getByText("₹499")).toBeInTheDocument();
    expect(screen.getByText("300 min")).toBeInTheDocument();
    expect(screen.getByText("₹1,199")).toBeInTheDocument();
    expect(screen.getByText("20 mins")).toBeInTheDocument();
  });

  it("shows an honest empty state when the catalogue is empty", async () => {
    routeApi({ packs: { items: [] } });
    render(<Billing />);
    expect(
      await screen.findByText("No token packs are available right now. Check back later.")
    ).toBeInTheDocument();
  });

  it("surfaces a load failure instead of pretending there are no packs", async () => {
    apiMocks.get.mockRejectedValue(new Error("Billing service unavailable."));
    render(<Billing />);
    expect(await screen.findByText("Billing service unavailable.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
  });

  it("creates a server-priced order and shows the receipt", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({
      order: { id: "o1", minutes: 100, totalPaise: 49900 },
      payment: { provider: "razorpay" },
    });

    render(<Billing />);
    await user.click(await screen.findByRole("button", { name: "Buy pack" }));

    await waitFor(() => expect(apiMocks.post).toHaveBeenCalledWith("/api/orders", {
      packId: "pack-100",
      kind: "tokens",
    }));
    expect(await screen.findByText("Order created")).toBeInTheDocument();
    expect(screen.getByText("Order o1 · ₹499")).toBeInTheDocument();
    expect(
      screen.getByText("Complete the payment for 100 minutes with razorpay.")
    ).toBeInTheDocument();
  });

  it("reports an order failure", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockRejectedValue(new Error("The order could not be created."));
    render(<Billing />);
    await user.click(await screen.findByRole("button", { name: "Buy pack" }));
    expect(await screen.findByText("The order could not be created.")).toBeInTheDocument();
  });

  it("shows the referral code, link and reward counters from the API", async () => {
    render(<Billing />);
    expect(await screen.findByText("EDITORA1B2C3")).toBeInTheDocument();
    expect(screen.getByLabelText("Your referral link")).toHaveValue(
      "https://subscript.app/r/EDITORA1B2C3"
    );
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("40")).toBeInTheDocument();
  });

  it("applies a friend's referral code through the API", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ ok: true });
    render(<Billing />);

    const input = await screen.findByPlaceholderText("FRIEND123");
    await user.type(input, "friend123");
    await user.click(screen.getByRole("button", { name: /apply code/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/referrals/apply", { code: "FRIEND123" })
    );
    expect(await screen.findByText(/Code FRIEND123 applied/)).toBeInTheDocument();
  });
});

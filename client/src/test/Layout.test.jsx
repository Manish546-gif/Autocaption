import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Layout from "../components/Layout.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

const authState = vi.hoisted(() => ({
  user: { id: "u1", name: "Aditi", role: "editor", email: "aditi@studio.com" },
  workspace: { id: "w1", name: "Aditi Studio" },
  balanceSeconds: 1200,
  availableSeconds: 1200,
  unreadNotifications: 3,
  refreshUnread: vi.fn(),
  logout: vi.fn(),
  setUser: vi.fn(),
  setWorkspace: vi.fn(),
}));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("../lib/auth.jsx", () => ({ useAuth: () => authState }));

const NOTIFICATIONS = {
  unread: 2,
  items: [
    {
      id: "n1",
      title: "Render finished",
      body: "Launch teaser is ready to export.",
      link: "/app/projects/p1/export",
      readAt: null,
      createdAt: "2026-01-01T10:00:00.000Z",
    },
    {
      id: "n2",
      title: "Gift redeemed",
      body: "A friend redeemed 100 minutes.",
      link: "/app/gifts",
      readAt: "2026-01-01T11:00:00.000Z",
      createdAt: "2026-01-01T11:00:00.000Z",
    },
  ],
};

function renderLayout() {
  return render(
    <MemoryRouter>
      <Layout />
    </MemoryRouter>
  );
}

describe("App shell", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    authState.unreadNotifications = 3;
    apiMocks.get.mockResolvedValue(NOTIFICATIONS);
  });

  it("shows the unread badge on the notifications button", async () => {
    renderLayout();
    expect(await screen.findByRole("button", { name: /notifications/i })).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("opens the panel and lists the notifications from the API", async () => {
    const user = userEvent.setup();
    renderLayout();
    await user.click(await screen.findByRole("button", { name: /notifications/i }));

    expect(await screen.findByText("Render finished")).toBeInTheDocument();
    expect(screen.getByText("A friend redeemed 100 minutes.")).toBeInTheDocument();
    await waitFor(() => expect(apiMocks.get).toHaveBeenCalledWith("/api/notifications?limit=20"));
  });

  it("marks all notifications as read through the API", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ ok: true });
    renderLayout();
    await user.click(await screen.findByRole("button", { name: /notifications/i }));
    await user.click(await screen.findByRole("button", { name: /mark all read/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/notifications/read", { all: true, ids: [] })
    );
    expect(authState.refreshUnread).toHaveBeenCalled();
  });

  it("reports a notification loading failure honestly", async () => {
    const user = userEvent.setup();
    apiMocks.get.mockRejectedValue(new Error("Notifications are unavailable."));
    renderLayout();
    await user.click(await screen.findByRole("button", { name: /notifications/i }));
    expect(await screen.findByText("Notifications are unavailable.")).toBeInTheDocument();
  });

  it("shows the Clients navigation entry", async () => {
    renderLayout();
    expect(await screen.findByRole("link", { name: /clients/i })).toBeInTheDocument();
  });
});

import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import AdminPanel from "../pages/admin/AdminPanel.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("../lib/auth.jsx", () => ({
  useAuth: () => ({ user: { role: "super_admin" } }),
}));

describe("AdminPanel overview", () => {
  it("renders overview counts from the server response", async () => {
    apiMocks.get.mockResolvedValueOnce({
      counts: {
        users: 12,
        editors: 8,
        jobsQueued: 2,
        jobsFailed: 1,
        jobsTotal: 9,
        failureRate: 11.1,
        revenuePaise: 125000,
        paidOrders: 3,
        processingSeconds: 7200,
        ticketsOpen: 4,
        projects: 30,
      },
    });

    const { container } = render(<AdminPanel />);

    await waitFor(() => expect(apiMocks.get).toHaveBeenCalledWith("/api/admin/overview"));

    expect(container.querySelectorAll(".admin-stat-card h3")).toHaveLength(6);
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("₹1,250")).toBeInTheDocument();
    expect(screen.getByText("120 min")).toBeInTheDocument();
    expect(screen.getByText("11.1% failure rate")).toBeInTheDocument();
  });

  it("does not render a job object as a React child", async () => {
    apiMocks.get.mockResolvedValueOnce({
      users: { total: 3 },
      jobs: {
        queued: {
          id: "job-id",
          type: "transcribe",
          status: "processing",
          stage: "transcribing",
          progress: 50,
          attempts: 1,
          projectId: "project-id",
          workspaceId: "workspace-id",
        },
        failed: 0,
      },
      revenuePaise: 0,
    });

    const { container } = render(<AdminPanel />);

    await waitFor(() => expect(apiMocks.get).toHaveBeenCalledWith("/api/admin/overview"));

    const stats = [...container.querySelectorAll(".admin-stat-card h3")].map((node) => node.textContent);
    expect(stats).toEqual(["—", "—", "—", "₹0", "—", "—"]);
  });

  it("exposes every management tab", async () => {
    apiMocks.get.mockResolvedValue({ counts: {} });
    render(<AdminPanel />);

    for (const label of [
      "Overview",
      "Users",
      "Jobs",
      "Orders",
      "Catalogue",
      "Coupons",
      "Gifts",
      "Referrals",
      "Templates",
      "Tickets",
      "Announcements",
      "Feature flags",
      "Audit logs",
    ]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }
  });
});

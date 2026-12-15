import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Dashboard from "../pages/Dashboard.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

const authMocks = vi.hoisted(() => ({
  workspace: { id: "w1", name: "Studio" },
  refreshBalance: vi.fn(),
  refreshUnread: vi.fn(),
}));

const navigateMock = vi.hoisted(() => vi.fn());

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("../lib/auth.jsx", () => ({ useAuth: () => authMocks }));
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => navigateMock };
});

function renderDashboard() {
  return render(
    <MemoryRouter>
      <Dashboard />
    </MemoryRouter>
  );
}

describe("Dashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders client folders and project cards returned by the API", async () => {
    apiMocks.get.mockImplementation(async (target) => {
      if (target === "/api/clients") {
        return { items: [{ id: "c1", name: "Dharma Productions", projectCount: 2 }] };
      }
      if (target.startsWith("/api/projects")) {
        return {
          total: 1,
          items: [
            {
              id: "p1",
              title: "Launch teaser",
              status: "ready",
              durationMs: 65000,
              clientName: "Dharma Productions",
            },
          ],
        };
      }
      return { items: [] };
    });

    renderDashboard();

    expect(await screen.findByText("Dharma Productions")).toBeInTheDocument();
    expect(await screen.findByText("Launch teaser")).toBeInTheDocument();
    expect(screen.getByText("2 projects")).toBeInTheDocument();
    expect(screen.getByText("01:05 · Dharma Productions · Ready")).toBeInTheDocument();
  });

  it("shows an honest empty state when the API returns no projects", async () => {
    apiMocks.get.mockResolvedValue({ items: [], total: 0 });
    renderDashboard();
    expect(await screen.findByText("Your first cut starts here.")).toBeInTheDocument();
  });

  it("reports an API failure instead of pretending the studio is empty", async () => {
    apiMocks.get.mockImplementation(async (target) => {
      if (target === "/api/clients") return { items: [] };
      throw new Error("Could not load your projects.");
    });
    renderDashboard();
    expect(await screen.findByText("We couldn't load your projects.")).toBeInTheDocument();
    expect(await screen.findByText("Could not load your projects.")).toBeInTheDocument();
  });

  it("creates a client folder through the API and refreshes the list", async () => {
    const user = userEvent.setup();
    apiMocks.get.mockImplementation(async (target) => {
      if (target === "/api/clients") return { items: [] };
      return { items: [], total: 0 };
    });
    apiMocks.post.mockResolvedValue({ client: { id: "c2", name: "New Client" } });

    renderDashboard();
    await user.click(await screen.findByRole("button", { name: /new folder/i }));
    await user.type(screen.getByLabelText("Client or folder name"), "New Client");
    await user.click(screen.getByRole("button", { name: /create folder/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/clients", { name: "New Client" })
    );
    expect(await screen.findByText("Client folder created")).toBeInTheDocument();
  });

  it("filters projects by folder and clears the filter", async () => {
    const user = userEvent.setup();
    apiMocks.get.mockImplementation(async (target) => {
      if (target === "/api/clients") {
        return { items: [{ id: "c1", name: "Dharma Productions", projectCount: 1 }] };
      }
      return { items: [], total: 0 };
    });

    renderDashboard();
    await user.click(await screen.findByText("Dharma Productions"));

    await waitFor(() =>
      expect(
        apiMocks.get.mock.calls.some(([url]) => url.includes("clientId=c1"))
      ).toBe(true)
    );

    await user.click(await screen.findByRole("button", { name: /clear folder/i }));
    await waitFor(() =>
      expect(
        apiMocks.get.mock.calls.some(([url]) => !url.includes("clientId="))
      ).toBe(true)
    );
  });
});

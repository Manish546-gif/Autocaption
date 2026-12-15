import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Clients from "../pages/Clients.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));

const CLIENT = {
  id: "c1",
  name: "Dharma Productions",
  email: "editor@dharma.test",
  company: "Dharma",
  notes: "",
  projectCount: 2,
  archived: false,
  customWords: ["Dharma", "Bengaluru"],
};

function routeApi(overrides = {}) {
  apiMocks.get.mockImplementation(async (path) => {
    if (path === "/api/clients?includeArchived=true") {
      return { items: overrides.clients ?? [CLIENT] };
    }
    if (path === "/api/templates") {
      return { items: [{ id: "editorial", name: "Editorial" }] };
    }
    if (path.startsWith("/api/styles")) {
      return { items: overrides.styles ?? [] };
    }
    return {};
  });
}

describe("Clients page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    routeApi();
  });

  it("lists the clients returned by the API", async () => {
    render(<Clients />);
    expect(await screen.findByText("Dharma Productions")).toBeInTheDocument();
    expect(screen.getByText(/2 projects · 2 custom words/)).toBeInTheDocument();
  });

  it("creates a client through the API", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ client: { id: "c2", name: "New Client" } });

    render(<Clients />);
    await user.type(await screen.findByLabelText("Client name"), "New Client");
    await user.click(screen.getByRole("button", { name: /add client/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/clients", {
        name: "New Client",
        email: "",
        company: "",
        notes: "",
      })
    );
    expect(await screen.findByText('Client "New Client" created.')).toBeInTheDocument();
  });

  it("saves the custom word list for the selected client", async () => {
    const user = userEvent.setup();
    apiMocks.put.mockResolvedValue({ ok: true });

    const { container } = render(<Clients />);
    await user.click(await screen.findByText("Dharma Productions"));

    const words = await waitFor(() => {
      const node = container.querySelector(".words-input");
      expect(node).toBeTruthy();
      expect(node.value).toContain("Dharma");
      return node;
    });
    await user.clear(words);
    await user.type(words, "Dharma{enter}Mumbai");
    await user.click(screen.getByRole("button", { name: /save words/i }));

    await waitFor(() =>
      expect(apiMocks.put).toHaveBeenCalledWith("/api/clients/c1/words", {
        words: ["Dharma", "Mumbai"],
      })
    );
  });

  it("reports an API failure instead of showing an empty client list", async () => {
    apiMocks.get.mockRejectedValue(new Error("Could not load clients."));
    render(<Clients />);
    expect(await screen.findByText("Could not load clients.")).toBeInTheDocument();
  });
});

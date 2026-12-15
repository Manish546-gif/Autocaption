import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
}));

const authMocks = vi.hoisted(() => ({
  login: vi.fn(),
  googleLogin: vi.fn(),
}));

const navigateMock = vi.hoisted(() => vi.fn());

vi.mock("../lib/api.js", () => ({ api: apiMocks, apiFetch: apiMocks.get }));
vi.mock("../lib/auth.jsx", () => ({ useAuth: () => authMocks }));
vi.mock("../lib/google.js", () => ({
  getGoogleAuthConfig: () => apiMocks.get("/api/auth/google/config"),
  requestGoogleCredential: vi.fn(),
}));
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => navigateMock };
});

function renderLogin() {
  return render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );
}

describe("Login", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    apiMocks.get.mockResolvedValue({ provider: "none", mock: false, clientId: null });
    authMocks.login.mockResolvedValue({ user: { id: "u1" } });
  });

  it("renders the email and password form", async () => {
    renderLogin();
    expect(screen.getByLabelText("Email address")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
    await waitFor(() => expect(apiMocks.get).toHaveBeenCalledWith("/api/auth/google/config"));
  });

  it("hides the Google button when the server has no Google provider", async () => {
    renderLogin();
    await waitFor(() => expect(apiMocks.get).toHaveBeenCalled());
    expect(screen.queryByRole("button", { name: /continue with google/i })).not.toBeInTheDocument();
  });

  it("shows the Google button only when the server reports a provider", async () => {
    apiMocks.get.mockResolvedValue({ provider: "mock", mock: true, clientId: "abc" });
    renderLogin();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /continue with google \(local preview\)/i })).toBeInTheDocument()
    );
  });

  it("submits the credentials and navigates to the app", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText("Email address"), "editor@example.com");
    await user.type(screen.getByLabelText("Password"), "Password123!");
    await user.click(screen.getByRole("button", { name: /log in/i }));

    await waitFor(() =>
      expect(authMocks.login).toHaveBeenCalledWith("editor@example.com", "Password123!")
    );
    await waitFor(() => expect(navigateMock).toHaveBeenCalledWith("/app", { replace: true }));
  });

  it("shows the server error and stays on the page", async () => {
    const user = userEvent.setup();
    authMocks.login.mockRejectedValue(new Error("Those credentials do not match."));
    renderLogin();
    await user.type(screen.getByLabelText("Email address"), "editor@example.com");
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: /log in/i }));

    expect(await screen.findByText("Those credentials do not match.")).toBeInTheDocument();
    expect(navigateMock).not.toHaveBeenCalled();
  });
});

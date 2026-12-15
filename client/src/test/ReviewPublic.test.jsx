import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ReviewPublic from "../pages/ReviewPublic.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("@remotion/player", () => ({
  Player: () => <div data-testid="remotion-player" />,
}));
vi.mock("@remotion/lottie", () => ({ Lottie: () => null }));

const REVIEW = {
  project: { id: "p1", title: "Launch teaser", durationMs: 20000, templateId: "editorial" },
  videoUrl: "https://files.test/video.mp4",
  captions: [],
  comments: [],
  approvalStatus: null,
  allowDownload: false,
};

function renderReview(token = "tok-1") {
  return render(
    <MemoryRouter initialEntries={[`/review/${token}`]}>
      <Routes>
        <Route path="/review/:token" element={<ReviewPublic />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Review page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    apiMocks.get.mockResolvedValue(REVIEW);
  });

  it("shows the project title returned by the API", async () => {
    renderReview();
    expect(await screen.findByText("Launch teaser")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });

  it("explains an invalid or expired link instead of pretending it is empty", async () => {
    apiMocks.get.mockRejectedValue(new Error("This review link has expired."));
    renderReview();
    expect(await screen.findByText("This review link has expired.")).toBeInTheDocument();
  });

  it("posts a timestamped comment and reloads the review", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ comment: { id: "c1" } });

    renderReview();
    await user.type(await screen.findByPlaceholderText("Your name"), "Anita");
    await user.type(screen.getByPlaceholderText("Your comment..."), "Please fix the second line.");
    await user.click(screen.getByRole("button", { name: /post comment/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/review/tok-1/comments", {
        authorName: "Anita",
        authorEmail: "",
        body: "Please fix the second line.",
        timestampMs: 0,
      })
    );
  });

  it("records an approval decision", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ ok: true });

    renderReview();
    await user.click(await screen.findByRole("button", { name: /approve/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/review/tok-1/decision", {
        decision: "approved",
        note: "",
        authorName: "",
      })
    );
  });

  it("requests changes with a note", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ ok: true });

    renderReview();
    await user.type(await screen.findByPlaceholderText("Note (optional)"), "Tighten the timing.");
    await user.click(screen.getByRole("button", { name: /request changes/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/review/tok-1/decision", {
        decision: "changes_requested",
        note: "Tighten the timing.",
        authorName: "",
      })
    );
  });

  it("shows the recorded decision once the review is decided", async () => {
    apiMocks.get.mockResolvedValue({
      ...REVIEW,
      approvalStatus: "approved",
      decisionNote: "Looks good.",
    });
    renderReview();
    expect(await screen.findByText(/You approved this cut/)).toBeInTheDocument();
    expect(screen.getByText(/Note: Looks good./)).toBeInTheDocument();
  });
});

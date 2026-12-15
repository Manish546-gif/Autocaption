import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import Landing from "../pages/Landing.jsx";

vi.mock("@remotion/lottie", () => ({ Lottie: () => null }));

function renderWithProviders(ui) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        {ui}
      </BrowserRouter>
    </QueryClientProvider>
  );
}

describe("Landing", () => {
  it("renders hero section", () => {
    renderWithProviders(<Landing />);
    expect(screen.getByText("Captions with")).toBeInTheDocument();
    expect(screen.getByText("editorial instinct.")).toBeInTheDocument();
  });

  it("renders CTA button", () => {
    renderWithProviders(<Landing />);
    expect(screen.getByRole("button", { name: /caption a video/i })).toBeInTheDocument();
  });
});

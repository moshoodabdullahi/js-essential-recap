import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ErrorPage from "../starter/app/error";

// Mock next/link for the not-found tests
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Error Page", () => {
  const mockError = new Error("Test error message");
  const mockReset = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    // Suppress console.error for error logging tests
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("Rendering", () => {
    it("should render without crashing", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByRole("heading")).toBeInTheDocument();
    });

    it("should display error heading", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });

    it("should display error description", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      // Should have some descriptive text about the error
      const description = document.querySelector("p.text-gray-600");
      expect(description).toBeInTheDocument();
    });
  });

  describe("Action buttons", () => {
    it("should have a try again button", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.getByRole("button", { name: /try again/i })).toBeInTheDocument();
    });

    it("should call reset when try again is clicked", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      fireEvent.click(screen.getByRole("button", { name: /try again/i }));
      expect(mockReset).toHaveBeenCalledTimes(1);
    });

    it("should have a link to dashboard", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
      expect(dashboardLink).toBeInTheDocument();
      expect(dashboardLink).toHaveAttribute("href", "/dashboard");
    });
  });

  describe("Error digest", () => {
    it("should display error digest when available", () => {
      const errorWithDigest = Object.assign(new Error("Test"), {
        digest: "abc123",
      });
      render(<ErrorPage error={errorWithDigest} reset={mockReset} />);
      expect(screen.getByText(/abc123/)).toBeInTheDocument();
    });

    it("should not display digest section when not available", () => {
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(screen.queryByText(/error id/i)).not.toBeInTheDocument();
    });
  });

  describe("Error logging", () => {
    it("should log error on mount", () => {
      const consoleSpy = vi.spyOn(console, "error");
      render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(consoleSpy).toHaveBeenCalled();
    });
  });

  describe("Styling", () => {
    it("should be centered on the page", () => {
      const { container } = render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(container.querySelector(".items-center")).toBeInTheDocument();
      expect(container.querySelector(".justify-center")).toBeInTheDocument();
    });

    it("should have minimum height", () => {
      const { container } = render(<ErrorPage error={mockError} reset={mockReset} />);
      expect(container.querySelector(".min-h-\\[400px\\]")).toBeInTheDocument();
    });
  });
});

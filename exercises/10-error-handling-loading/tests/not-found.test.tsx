import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import NotFound from "../starter/app/not-found";

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: React.ReactNode; href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Not Found Page", () => {
  describe("Rendering", () => {
    it("should render without crashing", () => {
      render(<NotFound />);
      expect(screen.getByText("404")).toBeInTheDocument();
    });

    it("should display 404 in large text", () => {
      render(<NotFound />);
      const heading = screen.getByText("404");
      expect(heading).toBeInTheDocument();
      expect(heading.tagName).toBe("H1");
    });

    it("should display page not found message", () => {
      render(<NotFound />);
      expect(screen.getByText(/page not found/i)).toBeInTheDocument();
    });

    it("should display helpful description", () => {
      render(<NotFound />);
      // Should explain what happened
      expect(screen.getByText(/doesn't exist|has been moved/i)).toBeInTheDocument();
    });
  });

  describe("Navigation links", () => {
    it("should have a link to home page", () => {
      render(<NotFound />);
      const homeLink = screen.getByRole("link", { name: /go home/i });
      expect(homeLink).toBeInTheDocument();
      expect(homeLink).toHaveAttribute("href", "/");
    });

    it("should have a link to dashboard", () => {
      render(<NotFound />);
      const dashboardLink = screen.getByRole("link", { name: /dashboard/i });
      expect(dashboardLink).toBeInTheDocument();
      expect(dashboardLink).toHaveAttribute("href", "/dashboard");
    });
  });

  describe("Styling", () => {
    it("should be full screen height", () => {
      const { container } = render(<NotFound />);
      expect(container.querySelector(".min-h-screen")).toBeInTheDocument();
    });

    it("should be centered", () => {
      const { container } = render(<NotFound />);
      expect(container.querySelector(".items-center")).toBeInTheDocument();
      expect(container.querySelector(".justify-center")).toBeInTheDocument();
    });

    it("should have light background", () => {
      const { container } = render(<NotFound />);
      expect(container.querySelector(".bg-gray-50")).toBeInTheDocument();
    });

    it("should have 404 in muted color", () => {
      render(<NotFound />);
      const heading = screen.getByText("404");
      expect(heading.className).toContain("text-gray-200");
    });

    it("should have primary button styling for home link", () => {
      const { container } = render(<NotFound />);
      const primaryButton = container.querySelector(".bg-blue-600");
      expect(primaryButton).toBeInTheDocument();
    });

    it("should have secondary button styling for dashboard link", () => {
      const { container } = render(<NotFound />);
      const secondaryButton = container.querySelector(".border-gray-300");
      expect(secondaryButton).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have proper heading hierarchy", () => {
      render(<NotFound />);
      const h1 = screen.getByRole("heading", { level: 1 });
      const h2 = screen.getByRole("heading", { level: 2 });
      expect(h1).toBeInTheDocument();
      expect(h2).toBeInTheDocument();
    });

    it("should have descriptive link text", () => {
      render(<NotFound />);
      // Links should have clear, descriptive text
      expect(screen.getByRole("link", { name: /go home/i })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument();
    });
  });

  describe("Content", () => {
    it("should provide helpful context about the error", () => {
      render(<NotFound />);
      // The page should explain what 404 means to users
      const content = document.body.textContent;
      expect(content).toMatch(/doesn't exist|not found|moved/i);
    });
  });
});

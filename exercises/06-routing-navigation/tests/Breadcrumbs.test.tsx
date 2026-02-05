import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import Breadcrumbs, {
  formatSegment,
  isRouteGroup,
  generateBreadcrumbs,
} from "../starter/Breadcrumbs";

// Mock next/navigation
const mockPathname = vi.fn();
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}));

describe("Breadcrumbs Component", () => {
  beforeEach(() => {
    mockPathname.mockReset();
  });

  describe("formatSegment helper", () => {
    it("should capitalize single word", () => {
      expect(formatSegment("dashboard")).toBe("Dashboard");
    });

    it("should handle hyphenated words", () => {
      expect(formatSegment("my-transactions")).toBe("My Transactions");
    });

    it("should handle multiple hyphens", () => {
      expect(formatSegment("user-account-settings")).toBe(
        "User Account Settings"
      );
    });

    it("should handle already capitalized words", () => {
      expect(formatSegment("Dashboard")).toBe("Dashboard");
    });
  });

  describe("isRouteGroup helper", () => {
    it("should return true for route groups", () => {
      expect(isRouteGroup("(dashboard)")).toBe(true);
      expect(isRouteGroup("(auth)")).toBe(true);
      expect(isRouteGroup("(marketing)")).toBe(true);
    });

    it("should return false for regular segments", () => {
      expect(isRouteGroup("dashboard")).toBe(false);
      expect(isRouteGroup("transactions")).toBe(false);
    });

    it("should return false for partial matches", () => {
      expect(isRouteGroup("(partial")).toBe(false);
      expect(isRouteGroup("partial)")).toBe(false);
    });
  });

  describe("generateBreadcrumbs helper", () => {
    it("should generate breadcrumbs from simple path", () => {
      const result = generateBreadcrumbs("/dashboard");

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        label: "Dashboard",
        href: "/dashboard",
        isCurrent: true,
      });
    });

    it("should generate breadcrumbs from nested path", () => {
      const result = generateBreadcrumbs("/dashboard/transactions");

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        label: "Dashboard",
        href: "/dashboard",
        isCurrent: false,
      });
      expect(result[1]).toEqual({
        label: "Transactions",
        href: "/dashboard/transactions",
        isCurrent: true,
      });
    });

    it("should generate breadcrumbs from deeply nested path", () => {
      const result = generateBreadcrumbs("/dashboard/transactions/123");

      expect(result).toHaveLength(3);
      expect(result[2]).toEqual({
        label: "123",
        href: "/dashboard/transactions/123",
        isCurrent: true,
      });
    });

    it("should skip route groups", () => {
      const result = generateBreadcrumbs("/(dashboard)/transactions");

      expect(result).toHaveLength(1);
      expect(result[0].label).toBe("Transactions");
    });

    it("should apply label overrides", () => {
      const overrides = { transactions: "History" };
      const result = generateBreadcrumbs("/dashboard/transactions", overrides);

      expect(result[1].label).toBe("History");
    });

    it("should return empty array for root path", () => {
      const result = generateBreadcrumbs("/");
      expect(result).toHaveLength(0);
    });
  });

  describe("Component Rendering", () => {
    it("should not render on home page", () => {
      mockPathname.mockReturnValue("/");
      const { container } = render(<Breadcrumbs />);

      expect(container.firstChild).toBeNull();
    });

    it("should render home link", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<Breadcrumbs />);

      const homeLink = screen.getByRole("link", { name: "Home" });
      expect(homeLink).toBeInTheDocument();
      expect(homeLink).toHaveAttribute("href", "/");
    });

    it("should render custom home label", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<Breadcrumbs homeLabel="Start" />);

      expect(screen.getByRole("link", { name: "Start" })).toBeInTheDocument();
    });

    it("should render breadcrumb links for nested paths", () => {
      mockPathname.mockReturnValue("/dashboard/transactions");
      render(<Breadcrumbs />);

      expect(screen.getByRole("link", { name: "Home" })).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Dashboard" })
      ).toBeInTheDocument();
      expect(screen.getByText("Transactions")).toBeInTheDocument();
    });

    it("should render current segment as text, not link", () => {
      mockPathname.mockReturnValue("/dashboard/transactions");
      render(<Breadcrumbs />);

      const currentSegment = screen.getByText("Transactions");
      expect(currentSegment.tagName).not.toBe("A");
      expect(currentSegment).toHaveClass("font-medium");
    });

    it("should render default separators", () => {
      mockPathname.mockReturnValue("/dashboard/transactions");
      render(<Breadcrumbs />);

      const separators = screen.getAllByText("/");
      expect(separators.length).toBeGreaterThan(0);
    });

    it("should render custom separator", () => {
      mockPathname.mockReturnValue("/dashboard/transactions");
      render(<Breadcrumbs separator={<span>{">"}</span>} />);

      const separators = screen.getAllByText(">");
      expect(separators.length).toBeGreaterThan(0);
    });

    it("should apply label overrides", () => {
      mockPathname.mockReturnValue("/dashboard/transactions");
      render(<Breadcrumbs labelOverrides={{ transactions: "History" }} />);

      expect(screen.getByText("History")).toBeInTheDocument();
      expect(screen.queryByText("Transactions")).not.toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("should apply custom className", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<Breadcrumbs className="custom-breadcrumbs" />);

      const nav = screen.getByRole("navigation");
      expect(nav).toHaveClass("custom-breadcrumbs");
    });

    it("should have correct base styles", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<Breadcrumbs />);

      const nav = screen.getByRole("navigation");
      expect(nav).toHaveClass("flex", "items-center", "text-sm");
    });
  });

  describe("Accessibility", () => {
    it("should have aria-label on nav", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<Breadcrumbs />);

      const nav = screen.getByRole("navigation");
      expect(nav).toHaveAttribute("aria-label", "Breadcrumb");
    });

    it("should have aria-current on current page", () => {
      mockPathname.mockReturnValue("/dashboard/transactions");
      render(<Breadcrumbs />);

      const currentSegment = screen.getByText("Transactions");
      expect(currentSegment).toHaveAttribute("aria-current", "page");
    });
  });
});

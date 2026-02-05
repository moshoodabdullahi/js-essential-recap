import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import NavLink, { cn } from "../starter/NavLink";

// Mock next/navigation
const mockPathname = vi.fn();
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname(),
}));

describe("NavLink Component", () => {
  beforeEach(() => {
    mockPathname.mockReset();
  });

  describe("cn utility function", () => {
    it("should join multiple class names", () => {
      expect(cn("foo", "bar", "baz")).toBe("foo bar baz");
    });

    it("should filter out falsy values", () => {
      expect(cn("foo", false, undefined, "bar")).toBe("foo bar");
    });

    it("should handle empty input", () => {
      expect(cn()).toBe("");
    });
  });

  describe("Basic Rendering", () => {
    it("should render a link with children", () => {
      mockPathname.mockReturnValue("/other");
      render(<NavLink href="/dashboard">Dashboard</NavLink>);

      const link = screen.getByRole("link", { name: "Dashboard" });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "/dashboard");
    });

    it("should render with an icon when provided", () => {
      mockPathname.mockReturnValue("/other");
      const icon = <svg data-testid="test-icon" />;
      render(
        <NavLink href="/dashboard" icon={icon}>
          Dashboard
        </NavLink>
      );

      expect(screen.getByTestId("test-icon")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      mockPathname.mockReturnValue("/other");
      render(
        <NavLink href="/dashboard" className="custom-class">
          Dashboard
        </NavLink>
      );

      const link = screen.getByRole("link");
      expect(link).toHaveClass("custom-class");
    });
  });

  describe("Active State Detection", () => {
    it("should be active when pathname matches href exactly", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<NavLink href="/dashboard">Dashboard</NavLink>);

      const link = screen.getByRole("link");
      expect(link).toHaveClass("bg-green-100");
      expect(link).toHaveClass("text-green-700");
      expect(link).toHaveClass("font-medium");
    });

    it("should be inactive when pathname does not match", () => {
      mockPathname.mockReturnValue("/other");
      render(<NavLink href="/dashboard">Dashboard</NavLink>);

      const link = screen.getByRole("link");
      expect(link).toHaveClass("text-gray-600");
      expect(link).not.toHaveClass("bg-green-100");
    });

    it("should use prefix matching by default", () => {
      mockPathname.mockReturnValue("/transactions/123");
      render(<NavLink href="/transactions">Transactions</NavLink>);

      const link = screen.getByRole("link");
      expect(link).toHaveClass("bg-green-100");
    });

    it("should not match with prefix when exact is true", () => {
      mockPathname.mockReturnValue("/dashboard/settings");
      render(
        <NavLink href="/dashboard" exact>
          Dashboard
        </NavLink>
      );

      const link = screen.getByRole("link");
      expect(link).not.toHaveClass("bg-green-100");
      expect(link).toHaveClass("text-gray-600");
    });

    it("should match exactly when exact is true and paths match", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(
        <NavLink href="/dashboard" exact>
          Dashboard
        </NavLink>
      );

      const link = screen.getByRole("link");
      expect(link).toHaveClass("bg-green-100");
    });

    it("should always use exact matching for root path", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<NavLink href="/">Home</NavLink>);

      const link = screen.getByRole("link");
      expect(link).not.toHaveClass("bg-green-100");
    });

    it("should be active for root path only when on root", () => {
      mockPathname.mockReturnValue("/");
      render(<NavLink href="/">Home</NavLink>);

      const link = screen.getByRole("link");
      expect(link).toHaveClass("bg-green-100");
    });
  });

  describe("Accessibility", () => {
    it("should have aria-current when active", () => {
      mockPathname.mockReturnValue("/dashboard");
      render(<NavLink href="/dashboard">Dashboard</NavLink>);

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("aria-current", "page");
    });

    it("should not have aria-current when inactive", () => {
      mockPathname.mockReturnValue("/other");
      render(<NavLink href="/dashboard">Dashboard</NavLink>);

      const link = screen.getByRole("link");
      expect(link).not.toHaveAttribute("aria-current");
    });
  });
});

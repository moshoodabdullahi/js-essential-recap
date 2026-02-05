import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { Sidebar } from "../starter/components/layout/Sidebar";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

import { usePathname } from "next/navigation";

describe("Sidebar Component", () => {
  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue("/dashboard");
  });

  describe("Rendering", () => {
    it("should render the sidebar", () => {
      render(<Sidebar />);
      expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    });

    it("should display the RizPay brand name", () => {
      render(<Sidebar />);
      expect(screen.getByText("RizPay")).toBeInTheDocument();
    });

    it("should display user name", () => {
      render(<Sidebar />);
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("should display user email", () => {
      render(<Sidebar />);
      expect(screen.getByText("john@example.com")).toBeInTheDocument();
    });

    it("should display sign out button", () => {
      render(<Sidebar />);
      expect(screen.getByText("Sign out")).toBeInTheDocument();
    });

    it("should apply custom className", () => {
      render(<Sidebar className="custom-class" />);
      const sidebar = screen.getByTestId("sidebar");
      expect(sidebar).toHaveClass("custom-class");
    });
  });

  describe("Navigation", () => {
    it("should display all navigation items", () => {
      render(<Sidebar />);

      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Wallet")).toBeInTheDocument();
      expect(screen.getByText("Pay Bills")).toBeInTheDocument();
      expect(screen.getByText("Transactions")).toBeInTheDocument();
      expect(screen.getByText("Settings")).toBeInTheDocument();
    });

    it("should have correct href for Dashboard link", () => {
      render(<Sidebar />);
      const dashboardLink = screen.getByText("Dashboard").closest("a");
      expect(dashboardLink).toHaveAttribute("href", "/dashboard");
    });

    it("should have correct href for Wallet link", () => {
      render(<Sidebar />);
      const walletLink = screen.getByText("Wallet").closest("a");
      expect(walletLink).toHaveAttribute("href", "/dashboard/wallet");
    });

    it("should have correct href for Transactions link", () => {
      render(<Sidebar />);
      const transactionsLink = screen.getByText("Transactions").closest("a");
      expect(transactionsLink).toHaveAttribute("href", "/dashboard/transactions");
    });
  });

  describe("Active State", () => {
    it("should highlight Dashboard when on /dashboard", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard");
      render(<Sidebar />);

      const dashboardLink = screen.getByText("Dashboard").closest("a");
      expect(dashboardLink).toHaveClass("bg-blue-600");
      expect(dashboardLink).toHaveClass("text-white");
    });

    it("should highlight Wallet when on /dashboard/wallet", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard/wallet");
      render(<Sidebar />);

      const walletLink = screen.getByText("Wallet").closest("a");
      expect(walletLink).toHaveClass("bg-blue-600");
      expect(walletLink).toHaveClass("text-white");
    });

    it("should highlight Transactions when on /dashboard/transactions", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard/transactions");
      render(<Sidebar />);

      const transactionsLink = screen.getByText("Transactions").closest("a");
      expect(transactionsLink).toHaveClass("bg-blue-600");
      expect(transactionsLink).toHaveClass("text-white");
    });

    it("should not highlight Dashboard when on /dashboard/wallet", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard/wallet");
      render(<Sidebar />);

      const dashboardLink = screen.getByText("Dashboard").closest("a");
      expect(dashboardLink).not.toHaveClass("bg-blue-600");
    });

    it("should highlight parent route for nested paths", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard/transactions/123");
      render(<Sidebar />);

      const transactionsLink = screen.getByText("Transactions").closest("a");
      expect(transactionsLink).toHaveClass("bg-blue-600");
    });
  });

  describe("Accessibility", () => {
    it("should have navigation landmark", () => {
      render(<Sidebar />);
      expect(screen.getByRole("navigation")).toBeInTheDocument();
    });

    it("should have aria-label for navigation", () => {
      render(<Sidebar />);
      const nav = screen.getByRole("navigation");
      expect(nav).toHaveAttribute("aria-label", "Sidebar navigation");
    });

    it("should mark active link with aria-current", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard");
      render(<Sidebar />);

      const dashboardLink = screen.getByText("Dashboard").closest("a");
      expect(dashboardLink).toHaveAttribute("aria-current", "page");
    });
  });
});

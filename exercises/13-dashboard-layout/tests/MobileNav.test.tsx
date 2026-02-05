import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MobileNav } from "../starter/components/layout/MobileNav";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

import { usePathname } from "next/navigation";

describe("MobileNav Component", () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.mocked(usePathname).mockReturnValue("/dashboard");
    mockOnClose.mockClear();
  });

  describe("Visibility", () => {
    it("should not render when isOpen is false", () => {
      render(<MobileNav isOpen={false} onClose={mockOnClose} />);
      expect(screen.queryByTestId("mobile-nav")).not.toBeInTheDocument();
    });

    it("should render when isOpen is true", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      expect(screen.getByTestId("mobile-nav")).toBeInTheDocument();
    });
  });

  describe("Rendering (when open)", () => {
    beforeEach(() => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    });

    it("should render backdrop", () => {
      expect(screen.getByTestId("mobile-nav-backdrop")).toBeInTheDocument();
    });

    it("should render panel", () => {
      expect(screen.getByTestId("mobile-nav-panel")).toBeInTheDocument();
    });

    it("should render close button", () => {
      expect(screen.getByTestId("mobile-nav-close")).toBeInTheDocument();
    });

    it("should display RizPay brand name", () => {
      expect(screen.getByText("RizPay")).toBeInTheDocument();
    });

    it("should display all navigation items", () => {
      expect(screen.getByText("Dashboard")).toBeInTheDocument();
      expect(screen.getByText("Wallet")).toBeInTheDocument();
      expect(screen.getByText("Pay Bills")).toBeInTheDocument();
      expect(screen.getByText("Transactions")).toBeInTheDocument();
      expect(screen.getByText("Settings")).toBeInTheDocument();
    });
  });

  describe("Close Interactions", () => {
    it("should call onClose when backdrop is clicked", async () => {
      const user = userEvent.setup();
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);

      await user.click(screen.getByTestId("mobile-nav-backdrop"));

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it("should call onClose when close button is clicked", async () => {
      const user = userEvent.setup();
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);

      await user.click(screen.getByTestId("mobile-nav-close"));

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });

    it("should call onClose when a navigation link is clicked", async () => {
      const user = userEvent.setup();
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);

      await user.click(screen.getByText("Wallet"));

      expect(mockOnClose).toHaveBeenCalledTimes(1);
    });
  });

  describe("Navigation Links", () => {
    it("should have correct href for Dashboard link", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      const link = screen.getByText("Dashboard").closest("a");
      expect(link).toHaveAttribute("href", "/dashboard");
    });

    it("should have correct href for Wallet link", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      const link = screen.getByText("Wallet").closest("a");
      expect(link).toHaveAttribute("href", "/dashboard/wallet");
    });

    it("should have correct href for Settings link", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      const link = screen.getByText("Settings").closest("a");
      expect(link).toHaveAttribute("href", "/dashboard/settings");
    });
  });

  describe("Active State", () => {
    it("should highlight Dashboard when on /dashboard", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard");
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);

      const link = screen.getByText("Dashboard").closest("a");
      expect(link).toHaveClass("bg-blue-600");
      expect(link).toHaveClass("text-white");
    });

    it("should highlight Wallet when on /dashboard/wallet", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard/wallet");
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);

      const link = screen.getByText("Wallet").closest("a");
      expect(link).toHaveClass("bg-blue-600");
      expect(link).toHaveClass("text-white");
    });

    it("should not highlight Dashboard when on /dashboard/wallet", () => {
      vi.mocked(usePathname).mockReturnValue("/dashboard/wallet");
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);

      const link = screen.getByText("Dashboard").closest("a");
      expect(link).not.toHaveClass("bg-blue-600");
    });
  });

  describe("Accessibility", () => {
    it("should have dialog role", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });

    it("should have aria-modal attribute", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      expect(screen.getByRole("dialog")).toHaveAttribute("aria-modal", "true");
    });

    it("should have screen reader text for close button", () => {
      render(<MobileNav isOpen={true} onClose={mockOnClose} />);
      expect(screen.getByText("Close sidebar")).toBeInTheDocument();
    });
  });
});

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Sidebar, { defaultNavItems } from "../starter/Sidebar";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: () => "/dashboard",
}));

describe("Sidebar Component", () => {
  describe("Basic Rendering", () => {
    it("should render the logo", () => {
      render(<Sidebar />);
      expect(screen.getByText("RizPay")).toBeInTheDocument();
    });

    it("should render with custom logo", () => {
      render(<Sidebar logo="MyApp" />);
      expect(screen.getByText("MyApp")).toBeInTheDocument();
    });

    it("should render all default navigation items", () => {
      render(<Sidebar />);

      defaultNavItems.forEach((item) => {
        expect(screen.getByText(item.label)).toBeInTheDocument();
      });
    });

    it("should render custom navigation items", () => {
      const customItems = [
        { href: "/home", label: "Home" },
        { href: "/profile", label: "Profile" },
      ];
      render(<Sidebar navItems={customItems} />);

      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Profile")).toBeInTheDocument();
    });

    it("should render version in footer", () => {
      render(<Sidebar />);
      expect(screen.getByText("v1.0.0")).toBeInTheDocument();
    });
  });

  describe("Navigation Links", () => {
    it("should have correct href for each nav item", () => {
      render(<Sidebar />);

      defaultNavItems.forEach((item) => {
        const link = screen.getByRole("link", { name: item.label });
        expect(link).toHaveAttribute("href", item.href);
      });
    });
  });

  describe("Mobile Toggle", () => {
    it("should render mobile toggle button", () => {
      render(<Sidebar />);
      const toggleButton = screen.getByRole("button", { name: /menu/i });
      expect(toggleButton).toBeInTheDocument();
    });

    it("should have correct aria-label when closed", () => {
      render(<Sidebar />);
      const toggleButton = screen.getByRole("button", { name: /open menu/i });
      expect(toggleButton).toBeInTheDocument();
    });

    it("should toggle aria-label when clicked", async () => {
      const user = userEvent.setup();
      render(<Sidebar />);

      const toggleButton = screen.getByRole("button", { name: /menu/i });
      await user.click(toggleButton);

      expect(
        screen.getByRole("button", { name: /close menu/i })
      ).toBeInTheDocument();
    });

    it("should toggle sidebar visibility on click", async () => {
      const user = userEvent.setup();
      render(<Sidebar />);

      const sidebar = screen.getByRole("complementary");
      const toggleButton = screen.getByRole("button", { name: /menu/i });

      // Initially hidden on mobile (translated off-screen)
      expect(sidebar).toHaveClass("-translate-x-full");

      // Click to open
      await user.click(toggleButton);
      expect(sidebar).toHaveClass("translate-x-0");
      expect(sidebar).not.toHaveClass("-translate-x-full");
    });
  });

  describe("Mobile Overlay", () => {
    it("should not show overlay when sidebar is closed", () => {
      render(<Sidebar />);
      const overlay = document.querySelector('[aria-hidden="true"]');
      expect(overlay).not.toBeInTheDocument();
    });

    it("should show overlay when sidebar is open", async () => {
      const user = userEvent.setup();
      render(<Sidebar />);

      const toggleButton = screen.getByRole("button", { name: /menu/i });
      await user.click(toggleButton);

      const overlay = document.querySelector('[aria-hidden="true"]');
      expect(overlay).toBeInTheDocument();
    });

    it("should close sidebar when clicking overlay", async () => {
      const user = userEvent.setup();
      render(<Sidebar />);

      const toggleButton = screen.getByRole("button", { name: /menu/i });
      await user.click(toggleButton);

      const overlay = document.querySelector('[aria-hidden="true"]');
      expect(overlay).toBeInTheDocument();

      fireEvent.click(overlay!);

      const sidebar = screen.getByRole("complementary");
      expect(sidebar).toHaveClass("-translate-x-full");
    });
  });

  describe("Styling", () => {
    it("should apply custom className", () => {
      render(<Sidebar className="custom-sidebar" />);
      const sidebar = screen.getByRole("complementary");
      expect(sidebar).toHaveClass("custom-sidebar");
    });

    it("should have fixed positioning", () => {
      render(<Sidebar />);
      const sidebar = screen.getByRole("complementary");
      expect(sidebar).toHaveClass("fixed");
    });

    it("should have correct width", () => {
      render(<Sidebar />);
      const sidebar = screen.getByRole("complementary");
      expect(sidebar).toHaveClass("w-64");
    });
  });

  describe("Accessibility", () => {
    it("should have aria-expanded on toggle button", async () => {
      const user = userEvent.setup();
      render(<Sidebar />);

      const toggleButton = screen.getByRole("button", { name: /menu/i });

      // Initially closed
      expect(toggleButton).toHaveAttribute("aria-expanded", "false");

      // After opening
      await user.click(toggleButton);
      expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    });

    it("should use nav element for navigation", () => {
      render(<Sidebar />);
      expect(screen.getByRole("navigation")).toBeInTheDocument();
    });

    it("should use aside element as sidebar container", () => {
      render(<Sidebar />);
      expect(screen.getByRole("complementary")).toBeInTheDocument();
    });
  });
});

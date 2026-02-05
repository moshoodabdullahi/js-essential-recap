import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DashboardLayout } from "../starter/components/layout/DashboardLayout";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/dashboard"),
}));

describe("DashboardLayout Component", () => {
  describe("Rendering", () => {
    it("should render the layout container", () => {
      render(
        <DashboardLayout>
          <div>Page Content</div>
        </DashboardLayout>
      );
      expect(screen.getByTestId("dashboard-layout")).toBeInTheDocument();
    });

    it("should render children content", () => {
      render(
        <DashboardLayout>
          <div data-testid="child-content">Page Content</div>
        </DashboardLayout>
      );
      expect(screen.getByTestId("child-content")).toBeInTheDocument();
      expect(screen.getByText("Page Content")).toBeInTheDocument();
    });

    it("should render the sidebar", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    });

    it("should render the header", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      expect(screen.getByTestId("header")).toBeInTheDocument();
    });

    it("should have minimum height of screen", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      const layout = screen.getByTestId("dashboard-layout");
      expect(layout).toHaveClass("min-h-screen");
    });

    it("should have gray background", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      const layout = screen.getByTestId("dashboard-layout");
      expect(layout).toHaveClass("bg-gray-50");
    });
  });

  describe("Mobile Navigation", () => {
    it("should not show mobile nav initially", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      expect(screen.queryByTestId("mobile-nav")).not.toBeInTheDocument();
    });

    it("should show mobile nav when menu button is clicked", async () => {
      const user = userEvent.setup();
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );

      await user.click(screen.getByTestId("mobile-menu-button"));

      expect(screen.getByTestId("mobile-nav")).toBeInTheDocument();
    });

    it("should close mobile nav when close button is clicked", async () => {
      const user = userEvent.setup();
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );

      // Open mobile nav
      await user.click(screen.getByTestId("mobile-menu-button"));
      expect(screen.getByTestId("mobile-nav")).toBeInTheDocument();

      // Close mobile nav
      await user.click(screen.getByTestId("mobile-nav-close"));
      expect(screen.queryByTestId("mobile-nav")).not.toBeInTheDocument();
    });

    it("should close mobile nav when backdrop is clicked", async () => {
      const user = userEvent.setup();
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );

      // Open mobile nav
      await user.click(screen.getByTestId("mobile-menu-button"));

      // Close via backdrop
      await user.click(screen.getByTestId("mobile-nav-backdrop"));
      expect(screen.queryByTestId("mobile-nav")).not.toBeInTheDocument();
    });

    it("should close mobile nav when a nav link is clicked", async () => {
      const user = userEvent.setup();
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );

      // Open mobile nav
      await user.click(screen.getByTestId("mobile-menu-button"));

      // Click a nav link (there are two "Wallet" links - sidebar and mobile nav)
      const walletLinks = screen.getAllByText("Wallet");
      // Find the one inside mobile nav
      const mobileWalletLink = walletLinks.find((link) =>
        link.closest('[data-testid="mobile-nav"]')
      );

      if (mobileWalletLink) {
        await user.click(mobileWalletLink);
        expect(screen.queryByTestId("mobile-nav")).not.toBeInTheDocument();
      }
    });
  });

  describe("Responsive Layout", () => {
    it("should have sidebar hidden on mobile and visible on desktop", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      const sidebar = screen.getByTestId("sidebar");
      expect(sidebar).toHaveClass("hidden");
      expect(sidebar).toHaveClass("lg:flex");
    });

    it("should have sidebar fixed on desktop", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      const sidebar = screen.getByTestId("sidebar");
      expect(sidebar).toHaveClass("lg:fixed");
      expect(sidebar).toHaveClass("lg:inset-y-0");
    });

    it("should have sidebar width of 64 (256px)", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      const sidebar = screen.getByTestId("sidebar");
      expect(sidebar).toHaveClass("lg:w-64");
    });
  });

  describe("Content Area", () => {
    it("should have responsive padding", () => {
      render(
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      );
      const main = screen.getByRole("main");
      expect(main).toHaveClass("py-6");
      expect(main).toHaveClass("px-4");
      expect(main).toHaveClass("sm:px-6");
      expect(main).toHaveClass("lg:px-8");
    });

    it("should have max width container", () => {
      render(
        <DashboardLayout>
          <div data-testid="content">Content</div>
        </DashboardLayout>
      );
      // The max-w-7xl should be on a container inside main
      const container = screen.getByTestId("content").parentElement;
      expect(container).toHaveClass("max-w-7xl");
      expect(container).toHaveClass("mx-auto");
    });
  });
});

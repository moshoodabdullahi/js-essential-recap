import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "../starter/components/layout/Header";

describe("Header Component", () => {
  describe("Rendering", () => {
    it("should render the header", () => {
      render(<Header />);
      expect(screen.getByTestId("header")).toBeInTheDocument();
    });

    it("should render mobile menu button", () => {
      render(<Header />);
      expect(screen.getByTestId("mobile-menu-button")).toBeInTheDocument();
    });

    it("should render search input", () => {
      render(<Header />);
      expect(screen.getByTestId("search-input")).toBeInTheDocument();
    });

    it("should render notification button", () => {
      render(<Header />);
      expect(screen.getByTestId("notification-button")).toBeInTheDocument();
    });

    it("should render user avatar", () => {
      render(<Header />);
      expect(screen.getByTestId("user-avatar")).toBeInTheDocument();
    });

    it("should have sticky positioning", () => {
      render(<Header />);
      const header = screen.getByTestId("header");
      expect(header).toHaveClass("sticky");
      expect(header).toHaveClass("top-0");
    });
  });

  describe("Mobile Menu Button", () => {
    it("should call onMenuClick when clicked", async () => {
      const handleMenuClick = vi.fn();
      const user = userEvent.setup();

      render(<Header onMenuClick={handleMenuClick} />);

      await user.click(screen.getByTestId("mobile-menu-button"));

      expect(handleMenuClick).toHaveBeenCalledTimes(1);
    });

    it("should have accessible label", () => {
      render(<Header />);
      const button = screen.getByTestId("mobile-menu-button");
      expect(button).toHaveAttribute("aria-label", "Open sidebar");
    });

    it("should be hidden on large screens", () => {
      render(<Header />);
      const button = screen.getByTestId("mobile-menu-button");
      expect(button).toHaveClass("lg:hidden");
    });
  });

  describe("Search Input", () => {
    it("should have correct placeholder", () => {
      render(<Header />);
      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("placeholder", "Search transactions...");
    });

    it("should be a search input type", () => {
      render(<Header />);
      const input = screen.getByTestId("search-input");
      expect(input).toHaveAttribute("type", "search");
    });

    it("should update value when typing", async () => {
      const user = userEvent.setup();
      render(<Header />);

      const input = screen.getByTestId("search-input");
      await user.type(input, "airtime");

      expect(input).toHaveValue("airtime");
    });

    it("should clear value when cleared", async () => {
      const user = userEvent.setup();
      render(<Header />);

      const input = screen.getByTestId("search-input");
      await user.type(input, "test");
      await user.clear(input);

      expect(input).toHaveValue("");
    });
  });

  describe("Notification Button", () => {
    it("should be a button element", () => {
      render(<Header />);
      const button = screen.getByTestId("notification-button");
      expect(button.tagName).toBe("BUTTON");
    });

    it("should have notification badge", () => {
      render(<Header />);
      const button = screen.getByTestId("notification-button");
      const badge = button.querySelector("span");
      expect(badge).toHaveClass("bg-red-500");
      expect(badge).toHaveClass("rounded-full");
    });
  });

  describe("User Avatar", () => {
    it("should display user initials", () => {
      render(<Header />);
      expect(screen.getByText("JD")).toBeInTheDocument();
    });

    it("should display user name", () => {
      render(<Header />);
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("should be hidden on mobile and visible on desktop", () => {
      render(<Header />);
      const avatar = screen.getByTestId("user-avatar");
      expect(avatar).toHaveClass("hidden");
      expect(avatar).toHaveClass("lg:flex");
    });
  });
});

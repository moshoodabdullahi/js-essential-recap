import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WalletCard from "../starter/components/WalletCard";

describe("WalletCard Component", () => {
  describe("Initial State", () => {
    it("should display the formatted balance initially", () => {
      render(<WalletCard initialBalance={25750} />);

      // Check that balance is displayed (NGN currency format)
      expect(screen.getByText(/25,750/)).toBeInTheDocument();
    });

    it('should show "Hide" button when balance is visible', () => {
      render(<WalletCard initialBalance={25750} />);

      expect(screen.getByRole("button", { name: /hide/i })).toBeInTheDocument();
    });

    it("should display the Wallet Balance label", () => {
      render(<WalletCard initialBalance={10000} />);

      expect(screen.getByText("Wallet Balance")).toBeInTheDocument();
    });
  });

  describe("Toggle Balance Visibility", () => {
    it("should hide balance when hide button is clicked", async () => {
      const user = userEvent.setup();
      render(<WalletCard initialBalance={25750} />);

      // Click hide button
      const hideButton = screen.getByRole("button", { name: /hide/i });
      await user.click(hideButton);

      // Balance should be hidden (show ****)
      expect(screen.getByText("****")).toBeInTheDocument();
    });

    it('should change button text to "Show" when balance is hidden', async () => {
      const user = userEvent.setup();
      render(<WalletCard initialBalance={25750} />);

      // Click to hide
      await user.click(screen.getByRole("button", { name: /hide/i }));

      // Button should now say "Show"
      expect(screen.getByRole("button", { name: /show/i })).toBeInTheDocument();
    });

    it("should show balance again when show button is clicked", async () => {
      const user = userEvent.setup();
      render(<WalletCard initialBalance={25750} />);

      // Hide the balance
      await user.click(screen.getByRole("button", { name: /hide/i }));

      // Show the balance
      await user.click(screen.getByRole("button", { name: /show/i }));

      // Balance should be visible again
      expect(screen.getByText(/25,750/)).toBeInTheDocument();
    });

    it("should toggle multiple times correctly", async () => {
      const user = userEvent.setup();
      render(<WalletCard initialBalance={10000} />);

      const button = screen.getByRole("button");

      // Toggle 3 times
      await user.click(button); // Hide
      expect(screen.getByText("****")).toBeInTheDocument();

      await user.click(button); // Show
      expect(screen.getByText(/10,000/)).toBeInTheDocument();

      await user.click(button); // Hide again
      expect(screen.getByText("****")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have an accessible button label", () => {
      render(<WalletCard initialBalance={25750} />);

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-label");
    });
  });

  describe("Different Balance Values", () => {
    it("should format zero balance correctly", () => {
      render(<WalletCard initialBalance={0} />);

      expect(screen.getByText(/0/)).toBeInTheDocument();
    });

    it("should format large balance correctly", () => {
      render(<WalletCard initialBalance={1000000} />);

      expect(screen.getByText(/1,000,000/)).toBeInTheDocument();
    });
  });
});

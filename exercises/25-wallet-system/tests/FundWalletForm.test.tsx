import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FundWalletForm from "../starter/components/FundWalletForm";

// Mock the wallet actions
vi.mock("../starter/actions/wallet", () => ({
  initiateFunding: vi.fn().mockResolvedValue({
    success: true,
    message: "Funding initiated successfully",
    data: { reference: "fund_123", amount: 5000 },
  }),
}));

describe("FundWalletForm Component", () => {
  beforeEach(() => {
    render(<FundWalletForm />);
  });

  describe("Quick Amount Buttons", () => {
    it("should display all quick amount buttons", () => {
      const amounts = [1000, 2000, 5000, 10000, 20000, 50000];

      amounts.forEach((amount) => {
        // Check for formatted currency buttons
        const button = screen.getByRole("button", {
          name: new RegExp(amount.toLocaleString()),
        });
        expect(button).toBeInTheDocument();
      });
    });

    it("should update input when quick amount is clicked", async () => {
      const user = userEvent.setup();
      const quickButton = screen.getByRole("button", { name: /5,000/i });
      const input = screen.getByPlaceholderText("Enter amount");

      await user.click(quickButton);

      expect(input).toHaveValue(5000);
    });

    it("should highlight selected quick amount button", async () => {
      const user = userEvent.setup();
      const quickButton = screen.getByRole("button", { name: /10,000/i });

      await user.click(quickButton);

      expect(quickButton).toHaveClass("border-green-600");
    });
  });

  describe("Custom Amount Input", () => {
    it("should have amount input field", () => {
      const input = screen.getByPlaceholderText("Enter amount");
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute("type", "number");
    });

    it("should have minimum value of 100", () => {
      const input = screen.getByPlaceholderText("Enter amount");
      expect(input).toHaveAttribute("min", "100");
    });

    it("should have maximum value of 1000000", () => {
      const input = screen.getByPlaceholderText("Enter amount");
      expect(input).toHaveAttribute("max", "1000000");
    });

    it("should update value when typing", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");

      await user.type(input, "7500");

      expect(input).toHaveValue(7500);
    });
  });

  describe("Summary Section", () => {
    it("should display amount summary", () => {
      expect(screen.getByText("Amount")).toBeInTheDocument();
      expect(screen.getByText("Fee")).toBeInTheDocument();
      expect(screen.getByText("Total")).toBeInTheDocument();
    });

    it("should show free fee", () => {
      expect(screen.getByText("Free")).toBeInTheDocument();
    });

    it("should update summary when amount changes", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");

      await user.type(input, "5000");

      // Look for the formatted amount in the summary
      const amountDisplays = screen.getAllByText(/5,000/);
      expect(amountDisplays.length).toBeGreaterThan(0);
    });
  });

  describe("Submit Button", () => {
    it("should have submit button", () => {
      const button = screen.getByRole("button", { name: /Continue to Payment/i });
      expect(button).toBeInTheDocument();
    });

    it("should be disabled when no amount is entered", () => {
      const button = screen.getByRole("button", { name: /Continue to Payment/i });
      expect(button).toBeDisabled();
    });

    it("should be enabled when amount is entered", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");
      const button = screen.getByRole("button", { name: /Continue to Payment/i });

      await user.type(input, "1000");

      expect(button).not.toBeDisabled();
    });
  });

  describe("Form Submission", () => {
    it("should have form element with amount input", () => {
      const form = document.querySelector("form");
      expect(form).toBeInTheDocument();

      const amountInput = screen.getByLabelText(/enter amount/i);
      expect(amountInput).toHaveAttribute("name", "amount");
    });

    it("should require amount field", () => {
      const input = screen.getByPlaceholderText("Enter amount");
      expect(input).toBeRequired();
    });
  });
});

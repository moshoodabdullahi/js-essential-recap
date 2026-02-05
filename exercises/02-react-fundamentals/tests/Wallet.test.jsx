import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Wallet from "../starter/Wallet";

describe("Wallet Component", () => {
  beforeEach(() => {
    render(<Wallet />);
  });

  describe("Initial State", () => {
    it("should display initial balance of ₦0", () => {
      expect(screen.getByText("₦0")).toBeInTheDocument();
    });

    it('should show "No transactions yet" initially', () => {
      expect(screen.getByText("No transactions yet")).toBeInTheDocument();
    });

    it("should have an empty input field", () => {
      const input = screen.getByPlaceholderText("Enter amount");
      expect(input).toHaveValue(null);
    });
  });

  describe("Add Funds Form", () => {
    it("should update balance when adding funds via form", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");
      const addButton = screen.getByRole("button", { name: "Add" });

      await user.type(input, "500");
      await user.click(addButton);

      expect(screen.getByText("₦500")).toBeInTheDocument();
    });

    it("should clear input after adding funds", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");
      const addButton = screen.getByRole("button", { name: "Add" });

      await user.type(input, "500");
      await user.click(addButton);

      expect(input).toHaveValue(null);
    });

    it("should show error for invalid input", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");
      const addButton = screen.getByRole("button", { name: "Add" });

      await user.type(input, "-100");
      await user.click(addButton);

      expect(screen.getByText(/valid positive amount/i)).toBeInTheDocument();
    });

    it("should show error for empty input", async () => {
      const user = userEvent.setup();
      const addButton = screen.getByRole("button", { name: "Add" });

      await user.click(addButton);

      expect(screen.getByText(/valid positive amount/i)).toBeInTheDocument();
    });
  });

  describe("Quick Add Buttons", () => {
    it("should have quick add buttons for ₦100, ₦500, ₦1000", () => {
      expect(screen.getByRole("button", { name: "+₦100" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "+₦500" })).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: "+₦1000" })
      ).toBeInTheDocument();
    });

    it("should add ₦100 when clicking +₦100 button", async () => {
      const user = userEvent.setup();
      const button = screen.getByRole("button", { name: "+₦100" });

      await user.click(button);

      expect(screen.getByText("₦100")).toBeInTheDocument();
    });

    it("should accumulate balance with multiple quick adds", async () => {
      const user = userEvent.setup();

      await user.click(screen.getByRole("button", { name: "+₦100" }));
      await user.click(screen.getByRole("button", { name: "+₦500" }));

      expect(screen.getByText("₦600")).toBeInTheDocument();
    });
  });

  describe("Transaction History", () => {
    it("should add transaction to history when adding funds", async () => {
      const user = userEvent.setup();
      const input = screen.getByPlaceholderText("Enter amount");
      const addButton = screen.getByRole("button", { name: "Add" });

      await user.type(input, "500");
      await user.click(addButton);

      expect(screen.queryByText("No transactions yet")).not.toBeInTheDocument();
      expect(screen.getByText("Added funds")).toBeInTheDocument();
    });

    it("should show transaction amount with + prefix for credits", async () => {
      const user = userEvent.setup();
      await user.click(screen.getByRole("button", { name: "+₦100" }));

      expect(screen.getByText("+₦100")).toBeInTheDocument();
    });

    it("should show multiple transactions", async () => {
      const user = userEvent.setup();

      await user.click(screen.getByRole("button", { name: "+₦100" }));
      await user.click(screen.getByRole("button", { name: "+₦500" }));

      const transactions = screen.getAllByRole("listitem");
      expect(transactions).toHaveLength(2);
    });

    it("should show newest transaction first", async () => {
      const user = userEvent.setup();

      await user.click(screen.getByRole("button", { name: "+₦100" }));
      await user.click(screen.getByRole("button", { name: "+₦500" }));

      const transactions = screen.getAllByRole("listitem");
      expect(transactions[0]).toHaveTextContent("+₦500");
    });
  });
});

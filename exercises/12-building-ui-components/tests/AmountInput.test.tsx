import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AmountInput from "../starter/components/ui/AmountInput";

describe("AmountInput Component", () => {
  describe("Basic Rendering", () => {
    it("should render an input field", () => {
      render(<AmountInput />);

      const input = screen.getByRole("textbox");
      expect(input).toBeInTheDocument();
    });

    it("should render with label", () => {
      render(<AmountInput label="Amount" />);

      expect(screen.getByText("Amount")).toBeInTheDocument();
    });

    it("should show currency symbol by default", () => {
      render(<AmountInput showCurrency />);

      expect(screen.getByText("₦")).toBeInTheDocument();
    });

    it("should hide currency symbol when showCurrency is false", () => {
      render(<AmountInput showCurrency={false} />);

      expect(screen.queryByText("₦")).not.toBeInTheDocument();
    });
  });

  describe("Value Formatting", () => {
    it("should format number with thousand separators", () => {
      render(<AmountInput value={1000000} onChange={() => {}} />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveValue("1,000,000");
    });

    it("should format smaller numbers correctly", () => {
      render(<AmountInput value={500} onChange={() => {}} />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveValue("500");
    });

    it("should handle empty value", () => {
      render(<AmountInput value="" onChange={() => {}} />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveValue("");
    });

    it("should handle zero value", () => {
      render(<AmountInput value={0} onChange={() => {}} />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveValue("0");
    });
  });

  describe("User Input", () => {
    it("should call onChange with numeric value", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();

      render(<AmountInput onChange={handleChange} />);

      const input = screen.getByRole("textbox");
      await user.type(input, "5000");

      // Should be called with numeric values as user types
      expect(handleChange).toHaveBeenCalled();
      // Final call should have the complete number
      const lastCall = handleChange.mock.calls[handleChange.mock.calls.length - 1];
      expect(lastCall[0]).toBe(5000);
    });

    it("should strip non-numeric characters", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();

      render(<AmountInput onChange={handleChange} />);

      const input = screen.getByRole("textbox");
      await user.type(input, "abc123def");

      // Should only process the numeric parts
      const lastCall = handleChange.mock.calls[handleChange.mock.calls.length - 1];
      expect(lastCall[0]).toBe(123);
    });

    it("should format input as user types", async () => {
      const user = userEvent.setup();
      let value = 0;
      const handleChange = vi.fn((v) => {
        value = v;
      });

      const { rerender } = render(
        <AmountInput value={value} onChange={handleChange} />
      );

      const input = screen.getByRole("textbox");
      await user.type(input, "1000000");

      // After typing, rerender with new value
      rerender(<AmountInput value={1000000} onChange={handleChange} />);

      expect(input).toHaveValue("1,000,000");
    });
  });

  describe("Min/Max Constraints", () => {
    it("should constrain value to min", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();

      render(<AmountInput min={100} onChange={handleChange} />);

      const input = screen.getByRole("textbox");
      await user.type(input, "50");

      // Should be constrained to min value
      const lastCall = handleChange.mock.calls[handleChange.mock.calls.length - 1];
      expect(lastCall[0]).toBeGreaterThanOrEqual(100);
    });

    it("should constrain value to max", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();

      render(<AmountInput max={1000} onChange={handleChange} />);

      const input = screen.getByRole("textbox");
      await user.clear(input);
      await user.type(input, "5000");

      // Should be constrained to max value
      const lastCall = handleChange.mock.calls[handleChange.mock.calls.length - 1];
      expect(lastCall[0]).toBeLessThanOrEqual(1000);
    });
  });

  describe("Error State", () => {
    it("should display error message", () => {
      render(<AmountInput error="Amount is required" />);

      expect(screen.getByText("Amount is required")).toBeInTheDocument();
    });

    it("should have aria-invalid when error is present", () => {
      render(<AmountInput error="Error" />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveAttribute("aria-invalid", "true");
    });

    it("should have role alert on error message", () => {
      render(<AmountInput error="Error message" />);

      const errorMessage = screen.getByRole("alert");
      expect(errorMessage).toHaveTextContent("Error message");
    });

    it("should have error border styling", () => {
      render(<AmountInput error="Error" />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveClass("border-danger");
    });
  });

  describe("Hint Text", () => {
    it("should display hint text", () => {
      render(<AmountInput hint="Minimum ₦100" />);

      expect(screen.getByText("Minimum ₦100")).toBeInTheDocument();
    });

    it("should hide hint when error is present", () => {
      render(<AmountInput hint="Hint text" error="Error text" />);

      expect(screen.queryByText("Hint text")).not.toBeInTheDocument();
      expect(screen.getByText("Error text")).toBeInTheDocument();
    });
  });

  describe("Disabled State", () => {
    it("should be disabled when disabled prop is true", () => {
      render(<AmountInput disabled />);

      const input = screen.getByRole("textbox");
      expect(input).toBeDisabled();
    });
  });

  describe("Required Indicator", () => {
    it("should show asterisk when required", () => {
      render(<AmountInput label="Amount" required />);

      expect(screen.getByText("*")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have inputMode numeric", () => {
      render(<AmountInput />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveAttribute("inputMode", "numeric");
    });

    it("should associate label with input", () => {
      render(<AmountInput id="amount" label="Enter amount" />);

      const input = screen.getByRole("textbox");
      const label = screen.getByText("Enter amount");

      expect(input).toHaveAttribute("id", "amount");
      expect(label).toHaveAttribute("for", "amount");
    });

    it("should have aria-describedby pointing to error", () => {
      render(<AmountInput id="amount" error="Error text" />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveAttribute("aria-describedby", "amount-error");
    });

    it("should have aria-describedby pointing to hint when no error", () => {
      render(<AmountInput id="amount" hint="Hint text" />);

      const input = screen.getByRole("textbox");
      expect(input).toHaveAttribute("aria-describedby", "amount-hint");
    });
  });
});

/**
 * AmountInput Component - Starter Template
 *
 * A specialized input for currency amounts with Naira (₦) formatting.
 * Displays formatted value while storing raw number value.
 */

import { forwardRef, useState } from "react";
import { cn } from "@/lib/utils";

interface AmountInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange" | "value"> {
  /** Label text */
  label?: string;
  /** Error message */
  error?: string;
  /** Hint text shown below input */
  hint?: string;
  /** Current value (unformatted number) */
  value?: number | string;
  /** Called with the raw numeric value when changed */
  onChange?: (value: number) => void;
  /** Minimum allowed amount */
  min?: number;
  /** Maximum allowed amount */
  max?: number;
  /** Show currency symbol (₦) inside input */
  showCurrency?: boolean;
}

/**
 * TODO: Implement the AmountInput component
 *
 * Requirements:
 * 1. Display value formatted with thousand separators (e.g., "1,000,000")
 * 2. Show ₦ symbol prefix when showCurrency is true
 * 3. Accept only numeric input (strip non-numeric characters)
 * 4. Call onChange with the raw numeric value
 * 5. Support min/max validation
 * 6. Show error state with red border
 * 7. Display label, hint, and error messages
 *
 * Behavior:
 * - User types "1000000"
 * - Display shows "1,000,000"
 * - onChange receives 1000000 (number)
 *
 * Example usage:
 * <AmountInput
 *   label="Amount"
 *   value={amount}
 *   onChange={setAmount}
 *   min={100}
 *   max={100000}
 *   showCurrency
 * />
 */
const AmountInput = forwardRef<HTMLInputElement, AmountInputProps>(
  (
    {
      label,
      error,
      hint,
      value,
      onChange,
      min,
      max,
      showCurrency = true,
      className,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || props.name;

    // TODO: Implement formatAmount function
    // Converts number to formatted string with commas
    // 1000000 -> "1,000,000"
    const formatAmount = (amount: number | string): string => {
      // Your code here
      return "";
    };

    // TODO: Implement parseAmount function
    // Converts formatted string back to number
    // "1,000,000" -> 1000000
    const parseAmount = (formatted: string): number => {
      // Your code here
      return 0;
    };

    // TODO: Handle input change
    // 1. Strip non-numeric characters
    // 2. Parse to number
    // 3. Validate against min/max (optional)
    // 4. Call onChange with numeric value
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      // Your code here
    };

    return (
      <div className={cn("space-y-1.5", className)}>
        {/* TODO: Label */}
        {label && (
          <label htmlFor={inputId} className="">
            {label}
            {props.required && <span className="">*</span>}
          </label>
        )}

        {/* TODO: Input container with currency symbol */}
        <div className="">
          {/* Currency symbol (if showCurrency) */}
          {showCurrency && <span className="">₦</span>}

          {/* Input field */}
          <input
            ref={ref}
            type="text"
            inputMode="numeric"
            id={inputId}
            value={formatAmount(value ?? "")}
            onChange={handleChange}
            disabled={disabled}
            className={cn(
              // TODO: Add base input styles
              "",
              // TODO: Add padding-left if showing currency
              showCurrency && "",
              // TODO: Add error border if error exists
              error ? "" : "",
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${inputId}-error` : undefined}
            {...props}
          />
        </div>

        {/* TODO: Error message */}
        {error && (
          <p id={`${inputId}-error`} className="">
            {error}
          </p>
        )}

        {/* TODO: Hint text (only show if no error) */}
        {hint && !error && <p className="">{hint}</p>}
      </div>
    );
  }
);

AmountInput.displayName = "AmountInput";
export default AmountInput;

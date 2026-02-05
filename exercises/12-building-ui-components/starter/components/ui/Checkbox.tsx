/**
 * Checkbox Component - Starter Template
 *
 * A styled checkbox with label support, designed for forms.
 * Uses forwardRef for compatibility with form libraries like React Hook Form.
 */

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Label text displayed next to the checkbox */
  label?: string;
  /** Helper text shown below the checkbox */
  description?: string;
  /** Error message to display */
  error?: string;
}

/**
 * TODO: Implement the Checkbox component using forwardRef
 *
 * Requirements:
 * 1. Render a hidden native checkbox for accessibility
 * 2. Create a custom styled checkbox indicator
 * 3. Display label text to the right of the checkbox
 * 4. Show description text below the label (if provided)
 * 5. Display error message in red (if provided)
 * 6. Support disabled state with reduced opacity
 * 7. Use proper aria attributes for accessibility
 *
 * Structure:
 * <label>
 *   <input type="checkbox" (hidden but accessible) />
 *   <span (custom checkbox visual) />
 *   <span (label and description) />
 * </label>
 * <p (error message) />
 *
 * Example usage:
 * <Checkbox label="I agree to terms" />
 * <Checkbox label="Subscribe" description="Get weekly updates" />
 * <Checkbox label="Required" error="You must check this box" />
 */
const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, error, className, id, disabled, ...props }, ref) => {
    // Generate unique ID for label association
    const checkboxId = id || props.name || `checkbox-${Math.random().toString(36).slice(2)}`;

    // TODO: Implement the checkbox component
    // Hint: Use peer class on input and peer-checked: on custom indicator

    return (
      <div className={cn("", className)}>
        {/* Your implementation here */}

        {/* TODO: Create a label wrapper with flex layout */}
        <label htmlFor={checkboxId} className="">
          {/* TODO: Hidden but accessible native checkbox */}
          <input
            ref={ref}
            type="checkbox"
            id={checkboxId}
            disabled={disabled}
            className=""
            {...props}
          />

          {/* TODO: Custom checkbox visual
           * - Should show a checkmark when checked (use peer-checked:)
           * - Border should change color on focus
           * - Should be visually disabled when disabled prop is true
           */}
          <span className="">
            {/* Checkmark icon - show only when checked */}
          </span>

          {/* TODO: Label and description wrapper */}
          {label && (
            <span className="">
              <span className="">{label}</span>
              {description && <span className="">{description}</span>}
            </span>
          )}
        </label>

        {/* TODO: Error message */}
        {error && <p className="">{error}</p>}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
export default Checkbox;

/**
 * Alert Component - Starter Template
 *
 * Displays contextual feedback messages with different severity levels.
 * Common use cases: form validation feedback, system notifications, status updates.
 */

import { cn } from "@/lib/utils";

interface AlertProps {
  /** Content to display inside the alert */
  children: React.ReactNode;
  /** Alert variant determining color scheme */
  variant?: "success" | "warning" | "error" | "info";
  /** Optional title displayed above the message */
  title?: string;
  /** Whether to show the dismiss button */
  dismissible?: boolean;
  /** Callback when alert is dismissed */
  onDismiss?: () => void;
  /** Additional CSS classes */
  className?: string;
}

/**
 * TODO: Implement the Alert component
 *
 * Requirements:
 * 1. Support four variants: success (green), warning (yellow), error (red), info (blue)
 * 2. Display an appropriate icon for each variant
 * 3. Show optional title in bold above the message
 * 4. Include a dismiss button when dismissible is true
 * 5. Use proper ARIA role="alert" for accessibility
 *
 * Visual structure:
 * [Icon] [Title (optional)]              [X button (optional)]
 *        [Message content]
 *
 * Example usage:
 * <Alert variant="success">Payment successful!</Alert>
 * <Alert variant="error" title="Error">Something went wrong</Alert>
 * <Alert variant="warning" dismissible onDismiss={() => {}}>Warning message</Alert>
 */
export default function Alert({
  children,
  variant = "info",
  title,
  dismissible = false,
  onDismiss,
  className,
}: AlertProps) {
  // TODO: Define variant styles (background, border, text colors)
  // Hint: Use object with variant keys
  const variants = {
    success: "",
    warning: "",
    error: "",
    info: "",
  };

  // TODO: Define icon colors for each variant
  const iconColors = {
    success: "",
    warning: "",
    error: "",
    info: "",
  };

  // TODO: Create icon components or SVGs for each variant
  // success: checkmark circle
  // warning: exclamation triangle
  // error: x circle
  // info: information circle
  const icons = {
    success: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {/* TODO: Add checkmark circle path */}
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {/* TODO: Add exclamation triangle path */}
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {/* TODO: Add x circle path */}
      </svg>
    ),
    info: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        {/* TODO: Add information circle path */}
      </svg>
    ),
  };

  return (
    <div
      role="alert"
      className={cn(
        // TODO: Add base styles (padding, border-radius, border, flex layout)
        "",
        variants[variant],
        className
      )}
    >
      {/* TODO: Icon container */}
      <div className="">
        {/* Icon goes here */}
      </div>

      {/* TODO: Content container */}
      <div className="">
        {/* Title (if provided) */}
        {title && <h4 className="">{title}</h4>}
        {/* Message */}
        <div className="">{children}</div>
      </div>

      {/* TODO: Dismiss button (if dismissible) */}
      {dismissible && onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className=""
          aria-label="Dismiss"
        >
          {/* X icon */}
        </button>
      )}
    </div>
  );
}

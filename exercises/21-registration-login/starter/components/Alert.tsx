/**
 * Alert Component - Starter Template
 *
 * TODO: Create a reusable Alert component for displaying
 * success, error, warning, and info messages.
 */

import { ReactNode } from "react";

/**
 * TODO: Define AlertProps interface
 *
 * Properties:
 * - children: ReactNode (required)
 * - variant: 'success' | 'error' | 'warning' | 'info' (optional, default 'info')
 * - className: string (optional)
 */
interface AlertProps {
  // TODO: Define props
  children: ReactNode;
}

/**
 * TODO: Implement the Alert component
 *
 * Requirements:
 * 1. Create a variants object mapping each variant to its CSS classes:
 *    - success: green colors (bg-green-50, text-green-800, border-green-200)
 *    - error: red colors
 *    - warning: yellow colors
 *    - info: blue colors
 *
 * 2. Create an icons object with SVG icons for each variant:
 *    - success: checkmark circle
 *    - error: X circle
 *    - warning: exclamation triangle
 *    - info: information circle
 *
 * 3. Render a div with:
 *    - flex layout with gap
 *    - rounded corners and border
 *    - appropriate variant colors
 *    - icon on the left
 *    - children content on the right
 */
export function Alert({ children }: AlertProps) {
  // TODO: Define variant styles
  const variants = {
    success: "bg-green-50 text-green-800 border-green-200",
    error: "", // TODO: Add error styles
    warning: "", // TODO: Add warning styles
    info: "", // TODO: Add info styles
  };

  // TODO: Define icons for each variant
  const icons = {
    success: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        {/* TODO: Add success icon path */}
      </svg>
    ),
    error: null, // TODO: Add error icon
    warning: null, // TODO: Add warning icon
    info: null, // TODO: Add info icon
  };

  // TODO: Get the current variant (default to 'info')
  const variant = "info";

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg border ${variants[variant]}`}
    >
      {/* TODO: Render the icon */}
      <span className="shrink-0">{icons[variant]}</span>

      {/* TODO: Render children */}
      <div className="text-sm">{children}</div>
    </div>
  );
}

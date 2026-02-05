/**
 * Submit Button Component - Starter Template
 *
 * TODO: Create a reusable submit button that shows loading state.
 * Uses the useFormStatus hook to detect when the form is submitting.
 */

"use client";

// TODO: Import useFormStatus from "react-dom"
// import { useFormStatus } from "react-dom";

/**
 * Props interface (provided for you)
 */
interface SubmitButtonProps {
  children: React.ReactNode;
  loadingText?: string;
  className?: string;
}

/**
 * TODO: Implement the SubmitButton component
 *
 * Requirements:
 * 1. Use the useFormStatus hook to get the pending state
 * 2. Disable the button when pending is true
 * 3. Show loadingText when pending, children otherwise
 * 4. Apply the className prop (with a default style if not provided)
 *
 * Hints:
 * - const { pending } = useFormStatus();
 * - Use disabled={pending} on the button
 * - Use a ternary for the button text: {pending ? loadingText : children}
 *
 * Default className suggestion:
 * "w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
 */
export default function SubmitButton({
  children,
  loadingText = "Processing...",
  className,
}: SubmitButtonProps) {
  // TODO: Get pending state from useFormStatus
  const pending = false; // Replace with useFormStatus

  // TODO: Return a button element with proper props
  return (
    <button
      type="submit"
      // TODO: Add disabled prop
      // TODO: Add className prop
    >
      {/* TODO: Show loadingText when pending */}
      {children}
    </button>
  );
}

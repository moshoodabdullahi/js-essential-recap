/**
 * Forgot Password Form - Starter Template
 *
 * TODO: Implement the forgot password form component.
 * This form allows users to request a password reset link.
 */

"use client";

import { useActionState, useState } from "react";
import { forgotPassword } from "../actions/password";

const initialState = {
  error: undefined,
  errors: undefined,
  success: undefined,
  message: undefined,
};

/**
 * TODO: Implement ForgotPasswordForm component
 *
 * This form has two states:
 * 1. Initial state: Shows email input and submit button
 * 2. Success state: Shows success message with instructions
 *
 * Requirements:
 *
 * Initial State (form view):
 * - Show error alert if state.error exists
 * - Email input with:
 *   - label: "Email Address"
 *   - name: "email"
 *   - type: "email"
 *   - placeholder: "Enter your email address"
 *   - required
 *   - Show field error if state.errors?.email exists
 * - Submit button:
 *   - Text: "Send Reset Link"
 *   - Show loading state when isPending
 *   - Should be disabled when isPending
 *
 * Success State (after email sent):
 * - Show success icon (mail icon)
 * - Heading: "Check your email"
 * - Message from state.message or default
 * - Instructions list:
 *   1. Check your email inbox (and spam folder)
 *   2. Click the password reset link
 *   3. Create a new password
 * - "Didn't receive email? Try again" button
 *   - Clicking resets to form view using setEmailSent(false)
 *
 * Use useActionState hook with forgotPassword action
 * Track emailSent state with useState
 */
export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    forgotPassword,
    initialState
  );
  const [emailSent, setEmailSent] = useState(false);

  // TODO: Check if we should show success view
  // Show success if state.success is true OR emailSent is true

  // Your code here

  return (
    <form
      action={formAction}
      className="bg-white p-8 rounded-xl shadow-sm border space-y-6"
    >
      <p className="text-gray-500">TODO: Implement forgot password form</p>

      {/* TODO: Show error alert if state.error */}

      {/* TODO: Email input field */}
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email address"
          required
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {/* TODO: Show field error if state.errors?.email */}
      </div>

      {/* TODO: Submit button with loading state */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send Reset Link"}
      </button>
    </form>
  );
}

// Helper icon component
function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

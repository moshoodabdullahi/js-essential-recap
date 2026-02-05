/**
 * Reset Password Form - Starter Template
 *
 * TODO: Implement the reset password form component.
 * This form allows users to set a new password after clicking the reset link.
 */

"use client";

import { useActionState, useState } from "react";
import { resetPassword } from "../actions/password";
import { PasswordStrength } from "./PasswordStrength";

const initialState = {
  error: undefined,
  errors: undefined,
};

/**
 * TODO: Implement ResetPasswordForm component
 *
 * This form allows users to set a new password.
 *
 * Requirements:
 *
 * Form elements:
 * 1. Error alert: Show if state.error exists
 *
 * 2. New Password field:
 *    - label: "New Password"
 *    - name: "password"
 *    - type: password (or text if showPassword)
 *    - placeholder: "Enter your new password"
 *    - required
 *    - Track value with password state for strength indicator
 *    - Show password toggle button (eye icon)
 *    - Show field error if state.errors?.password
 *
 * 3. PasswordStrength component:
 *    - Pass the current password value
 *
 * 4. Confirm Password field:
 *    - label: "Confirm New Password"
 *    - name: "confirmPassword"
 *    - type: password (or text if showPassword)
 *    - placeholder: "Confirm your new password"
 *    - required
 *    - Show field error if state.errors?.confirmPassword
 *
 * 5. Submit button:
 *    - Text: "Reset Password"
 *    - Show loading state when isPending
 *    - Disabled when isPending
 *
 * State management:
 * - password: Track password input value
 * - showPassword: Toggle password visibility
 */
export function ResetPasswordForm() {
  const [state, formAction, isPending] = useActionState(
    resetPassword,
    initialState
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Your code here

  return (
    <form
      action={formAction}
      className="bg-white p-8 rounded-xl shadow-sm border space-y-6"
    >
      <p className="text-gray-500">TODO: Implement reset password form</p>

      {/* TODO: Show error alert if state.error */}

      {/* TODO: New Password field with toggle */}
      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700"
        >
          New Password
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your new password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          {/* TODO: Add password visibility toggle button */}
        </div>
        {/* TODO: Show field error if state.errors?.password */}
      </div>

      {/* TODO: Password Strength indicator */}
      <PasswordStrength password={password} />

      {/* TODO: Confirm Password field */}
      <div className="space-y-2">
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-gray-700"
        >
          Confirm New Password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          placeholder="Confirm your new password"
          required
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {/* TODO: Show field error if state.errors?.confirmPassword */}
      </div>

      {/* TODO: Submit button with loading state */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Resetting..." : "Reset Password"}
      </button>
    </form>
  );
}

// Helper icon components
function EyeIcon({ className }: { className?: string }) {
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
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  );
}

function EyeSlashIcon({ className }: { className?: string }) {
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
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
      />
    </svg>
  );
}

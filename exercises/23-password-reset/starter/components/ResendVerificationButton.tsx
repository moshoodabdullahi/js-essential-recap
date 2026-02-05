/**
 * Resend Verification Button - Starter Template
 *
 * TODO: Implement a button that resends the verification email.
 * Includes rate limiting with a countdown timer.
 */

"use client";

import { useState } from "react";

interface ResendVerificationButtonProps {
  email: string;
}

/**
 * Simulates resending verification email
 * In production, this would call Supabase
 */
async function resendVerificationEmail(
  email: string
): Promise<{ error?: string }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simulate rate limiting (for testing)
  if (email === "ratelimit@test.com") {
    return { error: "rate limit exceeded" };
  }

  return {};
}

/**
 * TODO: Implement ResendVerificationButton component
 *
 * This button resends the verification email with rate limiting.
 *
 * Requirements:
 *
 * State:
 * - loading: boolean - Track if request is in progress
 * - message: { type: 'success' | 'error', text: string } | null
 * - countdown: number - Seconds until button is enabled again
 *
 * handleResend function:
 * 1. Set loading to true, clear message
 * 2. Call resendVerificationEmail(email)
 * 3. Set loading to false
 * 4. If error:
 *    - If "rate limit" in error, show "Too many requests. Please wait before trying again."
 *    - Otherwise show the error message
 * 5. If success:
 *    - Show success message: "Verification email sent!"
 *    - Start 60 second countdown
 *    - Use setInterval to decrement countdown every second
 *    - Clear interval when countdown reaches 0
 *
 * Button:
 * - Disabled when: loading OR countdown > 0
 * - Text when countdown > 0: "Resend in {countdown}s"
 * - Text when loading: "Sending..."
 * - Text otherwise: "Resend verification email"
 *
 * Show message alert above button if message exists
 */
export function ResendVerificationButton({
  email,
}: ResendVerificationButtonProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [countdown, setCountdown] = useState(0);

  const handleResend = async () => {
    // TODO: Implement resend logic
    // 1. Set loading state
    // 2. Call resendVerificationEmail
    // 3. Handle response
    // 4. Start countdown on success
  };

  return (
    <div className="space-y-3">
      {/* TODO: Show message alert if exists */}
      {message && (
        <div
          className={`p-3 rounded-lg text-sm ${
            message.type === "success"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* TODO: Implement button with loading and countdown states */}
      <button
        onClick={handleResend}
        disabled={loading || countdown > 0}
        className="w-full py-2 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
      >
        {countdown > 0
          ? `Resend in ${countdown}s`
          : loading
          ? "Sending..."
          : "Resend verification email"}
      </button>
    </div>
  );
}

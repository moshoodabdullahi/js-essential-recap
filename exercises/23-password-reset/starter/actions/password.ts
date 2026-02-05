/**
 * Password Server Actions - Starter Template
 *
 * TODO: Implement Server Actions for password reset flows.
 * These actions handle form submissions and interact with auth system.
 */

"use server";

import {
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} from "../lib/validations/auth";

/**
 * Action response type - consistent shape for all actions
 */
export interface ActionResponse {
  success?: boolean;
  error?: string;
  errors?: Record<string, string[]>;
  message?: string;
}

/**
 * Simulates sending a password reset email
 * In production, this would call Supabase
 */
async function sendPasswordResetEmail(email: string): Promise<{ error?: string }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simulate rate limiting (for testing)
  if (email === "ratelimit@test.com") {
    return { error: "rate limit exceeded" };
  }

  // Always succeeds for security (don't reveal if email exists)
  return {};
}

/**
 * Simulates updating user password
 * In production, this would call Supabase
 */
async function updateUserPassword(password: string): Promise<{ error?: string }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Simulate same password error (for testing)
  if (password === "SamePassword1") {
    return { error: "same as old password" };
  }

  return {};
}

/**
 * Simulates verifying current password
 * In production, this would try signing in with current credentials
 */
async function verifyCurrentPassword(
  email: string,
  password: string
): Promise<{ error?: string }> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // For testing: "wrongpassword" always fails
  if (password === "wrongpassword") {
    return { error: "Invalid credentials" };
  }

  return {};
}

/**
 * TODO: Implement forgotPassword Server Action
 *
 * This action handles the forgot password form submission.
 *
 * Steps:
 * 1. Extract email from formData
 * 2. Validate using forgotPasswordSchema
 * 3. If validation fails, return { error: "Validation failed", errors: fieldErrors }
 * 4. Call sendPasswordResetEmail with the email
 * 5. If rate limited, return { error: "Too many requests. Please try again later." }
 * 6. ALWAYS return success (security: prevent email enumeration)
 *    Return: { success: true, message: "If an account exists with this email, you will receive a password reset link." }
 *
 * @param prevState - Previous action state (required for useActionState)
 * @param formData - Form data from the form submission
 */
export async function forgotPassword(
  prevState: ActionResponse,
  formData: FormData
): Promise<ActionResponse> {
  // Your code here
  return { error: "Not implemented" };
}

/**
 * TODO: Implement resetPassword Server Action
 *
 * This action handles setting a new password after clicking the reset link.
 *
 * Steps:
 * 1. Extract password and confirmPassword from formData
 * 2. Validate using resetPasswordSchema
 * 3. If validation fails, return { error: "Validation failed", errors: fieldErrors }
 * 4. Call updateUserPassword with the new password
 * 5. If error includes "same as", return { error: "New password must be different from your current password" }
 * 6. If other error, return { error: error.message }
 * 7. On success, return { success: true, message: "Password updated successfully" }
 *
 * @param prevState - Previous action state
 * @param formData - Form data from the form submission
 */
export async function resetPassword(
  prevState: ActionResponse,
  formData: FormData
): Promise<ActionResponse> {
  // Your code here
  return { error: "Not implemented" };
}

/**
 * TODO: Implement changePassword Server Action
 *
 * This action handles changing password from settings (requires current password).
 *
 * Steps:
 * 1. Extract currentPassword, newPassword, confirmNewPassword from formData
 * 2. Validate using changePasswordSchema
 * 3. If validation fails, return { error: "Validation failed", errors: fieldErrors }
 * 4. Verify current password using verifyCurrentPassword (use test@example.com as email)
 * 5. If verification fails, return { error: "Current password is incorrect" }
 * 6. Update password using updateUserPassword
 * 7. If error, return { error: error.message }
 * 8. On success, return { success: true, message: "Password changed successfully" }
 *
 * @param prevState - Previous action state
 * @param formData - Form data from the form submission
 */
export async function changePassword(
  prevState: ActionResponse,
  formData: FormData
): Promise<ActionResponse> {
  // Your code here
  return { error: "Not implemented" };
}

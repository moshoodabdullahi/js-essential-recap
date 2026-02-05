/**
 * Password Validation Schemas - Starter Template
 *
 * TODO: Implement Zod validation schemas for password-related forms.
 * These schemas will be used by Server Actions to validate form data.
 */

import { z } from "zod";

/**
 * TODO: Create forgotPasswordSchema
 *
 * This schema validates the forgot password form.
 * Required field:
 * - email: Must be a valid email address
 *
 * Error messages:
 * - Invalid email: "Please enter a valid email address"
 * - Empty email: "Email is required"
 */
export const forgotPasswordSchema = z.object({
  // Your code here
});

/**
 * TODO: Create resetPasswordSchema
 *
 * This schema validates the reset password form.
 * Required fields:
 * - password: Must meet the following requirements:
 *   - At least 8 characters ("Password must be at least 8 characters")
 *   - At least one uppercase letter ("Password must contain at least one uppercase letter")
 *   - At least one lowercase letter ("Password must contain at least one lowercase letter")
 *   - At least one number ("Password must contain at least one number")
 *
 * - confirmPassword: string
 *
 * Custom validation (use .refine()):
 * - password and confirmPassword must match
 * - Error message: "Passwords do not match"
 * - Path should be on "confirmPassword" field
 */
export const resetPasswordSchema = z.object({
  // Your code here
});

/**
 * TODO: Create changePasswordSchema
 *
 * This schema validates the change password form (in settings).
 * Required fields:
 * - currentPassword: Must not be empty ("Current password is required")
 * - newPassword: Same requirements as password in resetPasswordSchema
 * - confirmNewPassword: string
 *
 * Custom validations (use .refine()):
 * 1. newPassword and confirmNewPassword must match
 *    - Error message: "Passwords do not match"
 *    - Path: "confirmNewPassword"
 *
 * 2. currentPassword and newPassword must be different
 *    - Error message: "New password must be different from current password"
 *    - Path: "newPassword"
 */
export const changePasswordSchema = z.object({
  // Your code here
});

/**
 * Helper type exports for use in components
 */
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;

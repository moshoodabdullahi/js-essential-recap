/**
 * Authentication Validation Schemas - Starter Template
 *
 * TODO: Create Zod validation schemas for authentication forms.
 * These schemas will validate user input on both client and server sides.
 */

import { z } from "zod";

/**
 * TODO: Create signUpSchema
 *
 * Fields:
 * - fullName: string, min 2 chars, max 100 chars
 * - email: valid email format
 * - phone: optional, regex pattern for phone numbers (10-14 digits with optional +)
 * - password: min 8 chars, must contain uppercase, lowercase, and number
 * - confirmPassword: string
 *
 * Additional validation:
 * - Use .refine() to ensure password and confirmPassword match
 * - Set path: ["confirmPassword"] for the error
 */
export const signUpSchema = z.object({
  // TODO: Add fullName validation
  // Hint: z.string().min(2, "Name must be at least 2 characters").max(100, "...")

  // TODO: Add email validation
  // Hint: z.string().email("Please enter a valid email address")

  // TODO: Add phone validation (optional)
  // Hint: z.string().regex(/^\+?[0-9]{10,14}$/, "...").optional().or(z.literal(""))

  // TODO: Add password validation
  // Hint: Chain multiple .regex() calls for different requirements

  // TODO: Add confirmPassword
});
// TODO: Add .refine() to validate passwords match

/**
 * TODO: Create signInSchema
 *
 * Fields:
 * - email: valid email format
 * - password: required (min 1 char)
 */
export const signInSchema = z.object({
  // TODO: Add email validation

  // TODO: Add password validation (just required, no complexity rules for login)
});

/**
 * TODO: Create forgotPasswordSchema
 *
 * Fields:
 * - email: valid email format
 */
export const forgotPasswordSchema = z.object({
  // TODO: Add email validation
});

/**
 * TODO: Create resetPasswordSchema
 *
 * Fields:
 * - password: same rules as signUpSchema
 * - confirmPassword: string
 *
 * Additional validation:
 * - Use .refine() to ensure passwords match
 */
export const resetPasswordSchema = z.object({
  // TODO: Add password validation

  // TODO: Add confirmPassword
});
// TODO: Add .refine() to validate passwords match

/**
 * TODO: Export inferred types from schemas
 *
 * Use z.infer<typeof schemaName> to create TypeScript types
 */
export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;

/**
 * TODO: Create a helper function to validate form data
 *
 * This function should:
 * - Take a schema and data
 * - Return { success: true, data } or { success: false, errors }
 * - Use safeParse to avoid throwing
 */
export function validateFormData<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string[]> } {
  // TODO: Implement validation logic
  // Hint: Use schema.safeParse(data)
  // If success, return { success: true, data: result.data }
  // If error, return { success: false, errors: result.error.flatten().fieldErrors }

  return { success: false, errors: {} };
}

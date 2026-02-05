/**
 * Validation Schemas - Starter Template
 *
 * TODO: Create Zod validation schemas for airtime and data purchases.
 */

import { z } from "zod";

/**
 * Nigerian phone number regex pattern
 * Format: 0[789][01]XXXXXXXX (11 digits starting with 070, 080, 081, 090, 091)
 */
const NIGERIAN_PHONE_REGEX = /^0[789][01]\d{8}$/;

/**
 * TODO: Create AirtimeSchema
 *
 * Validate:
 * - network: must be one of 'mtn', 'airtel', 'glo', '9mobile'
 * - phone: must match Nigerian phone number format (use NIGERIAN_PHONE_REGEX)
 * - amount: must be a number between 50 and 50000
 *
 * Hint: Use z.enum() for network, z.string().regex() for phone
 */
export const AirtimeSchema = z.object({
  // Your code here
  network: z.string(), // TODO: Replace with z.enum()
  phone: z.string(), // TODO: Add regex validation
  amount: z.number(), // TODO: Add min/max validation
});

/**
 * TODO: Create DataSchema
 *
 * Validate:
 * - network: must be one of 'mtn', 'airtel', 'glo', '9mobile'
 * - phone: must match Nigerian phone number format
 * - planId: must be a non-empty string
 * - amount: must be a positive number
 */
export const DataSchema = z.object({
  // Your code here
  network: z.string(), // TODO: Replace with z.enum()
  phone: z.string(), // TODO: Add regex validation
  planId: z.string(), // TODO: Add min length validation
  amount: z.number(), // TODO: Add positive validation
});

/**
 * Inferred types from schemas
 */
export type AirtimeInput = z.infer<typeof AirtimeSchema>;
export type DataInput = z.infer<typeof DataSchema>;

/**
 * TODO: Create validation helper function
 *
 * Takes raw form data and a schema, returns { success, data, errors }
 * Use schema.safeParse() for validation
 */
export function validateFormData<T>(
  data: unknown,
  schema: z.ZodSchema<T>
): { success: boolean; data?: T; errors?: string } {
  // TODO: Implement validation
  // 1. Use schema.safeParse(data)
  // 2. If success, return { success: true, data: result.data }
  // 3. If error, return { success: false, errors: first error message }

  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const firstError = result.error.errors[0]?.message || "Validation failed";
  return { success: false, errors: firstError };
}

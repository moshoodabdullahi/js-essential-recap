/**
 * Validation Schemas - Starter Template
 *
 * TODO: Define Zod validation schemas for API request bodies.
 */

import { z } from "zod";

/**
 * TODO: Define FundWalletSchema
 *
 * Validates wallet funding requests:
 * - amount: number, positive, max 1,000,000
 * - paymentMethod: enum of 'card' or 'bank_transfer'
 */
export const FundWalletSchema = z.object({
  // Your code here
});

/**
 * TODO: Define CreateTransactionSchema
 *
 * Validates transaction creation:
 * - type: enum of 'airtime', 'data', 'electricity', 'cable'
 * - amount: number, positive, max 100,000
 * - description: string, min 3 chars, max 200 chars
 * - metadata: optional object
 */
export const CreateTransactionSchema = z.object({
  // Your code here
});

/**
 * TODO: Define UpdateUserSchema
 *
 * Validates profile updates (all optional):
 * - fullName: string, min 2 chars, max 100 chars
 * - phone: string, regex for Nigerian phone format (e.g., 08012345678 or +2348012345678)
 *
 * Use .optional() for both fields
 */
export const UpdateUserSchema = z.object({
  // Your code here
});

/**
 * TODO: Define TransactionFiltersSchema
 *
 * Validates query parameters for transaction listing:
 * - type: optional enum of transaction types
 * - status: optional enum of 'pending', 'processing', 'completed', 'failed'
 * - page: optional string that can be coerced to number, default '1'
 * - limit: optional string that can be coerced to number, default '10', max '100'
 *
 * Hint: Use z.coerce.number() for page/limit since query params are strings
 */
export const TransactionFiltersSchema = z.object({
  // Your code here
});

/**
 * Export inferred types from schemas
 * These can be used for type-safe access to validated data
 */
export type FundWalletInput = z.infer<typeof FundWalletSchema>;
export type CreateTransactionInput = z.infer<typeof CreateTransactionSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export type TransactionFilters = z.infer<typeof TransactionFiltersSchema>;

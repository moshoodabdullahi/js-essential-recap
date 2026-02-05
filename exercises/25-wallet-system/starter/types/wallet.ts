/**
 * Wallet Types - Starter Template
 *
 * TODO: Define TypeScript types for the wallet system.
 * These types will be used across the wallet feature.
 */

/**
 * TODO: Define the Wallet interface
 *
 * Fields:
 * - id: string (UUID)
 * - user_id: string (UUID)
 * - balance: number (decimal with 2 places)
 * - currency: string (e.g., "NGN")
 * - created_at: string (ISO date)
 * - updated_at: string (ISO date)
 */
export interface Wallet {
  // Your code here
  id: string;
  user_id: string;
  balance: number;
  currency: string;
  created_at: string;
  updated_at: string;
}

/**
 * TODO: Define TransactionType as a union type
 *
 * Possible values: "credit" | "debit"
 */
export type TransactionType = string; // Replace with union type

/**
 * TODO: Define TransactionCategory as a union type
 *
 * Possible values: "funding" | "purchase" | "withdrawal" | "refund"
 */
export type TransactionCategory = string; // Replace with union type

/**
 * TODO: Define the WalletTransaction interface
 *
 * Fields:
 * - id: string (UUID)
 * - wallet_id: string (UUID)
 * - type: TransactionType
 * - category: TransactionCategory
 * - amount: number
 * - balance_before: number
 * - balance_after: number
 * - description: string (optional)
 * - reference: string
 * - metadata: Record<string, unknown> (optional)
 * - created_at: string (ISO date)
 */
export interface WalletTransaction {
  // Your code here
  id: string;
  wallet_id: string;
  type: string;
  category: string;
  amount: number;
  balance_before: number;
  balance_after: number;
  description?: string;
  reference: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

/**
 * TODO: Define the WalletStats interface
 *
 * Fields:
 * - totalFunded: number
 * - totalSpent: number
 * - totalWithdrawn: number
 */
export interface WalletStats {
  // Your code here
  totalFunded: number;
  totalSpent: number;
  totalWithdrawn: number;
}

/**
 * TODO: Define the TransactionFilter interface
 *
 * Fields (all optional):
 * - type: TransactionType
 * - category: TransactionCategory
 * - startDate: string
 * - endDate: string
 */
export interface TransactionFilter {
  // Your code here
  type?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
}

/**
 * TODO: Define the ActionState interface for form actions
 *
 * Fields:
 * - success: boolean
 * - message: string
 * - data: T (optional, generic)
 */
export interface ActionState<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

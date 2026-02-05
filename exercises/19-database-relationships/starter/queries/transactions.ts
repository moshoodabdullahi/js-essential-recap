/**
 * Transaction Queries - Starter Template
 *
 * This module provides functions for fetching and filtering transactions
 * with pagination support.
 */

import { SupabaseClient } from "@supabase/supabase-js";

// Type definitions
export interface Product {
  id: string;
  name: string;
  provider: string;
  category: string;
}

export interface User {
  id: string;
  full_name: string;
  email: string;
}

export interface Wallet {
  id: string;
  balance: number;
  currency: string;
}

export interface TransactionDetail {
  id: string;
  reference: string;
  user_id: string;
  wallet_id: string;
  product_id?: string;
  type: "credit" | "debit";
  status: "pending" | "processing" | "completed" | "failed";
  amount: number;
  fee: number;
  total_amount: number;
  balance_before: number;
  balance_after: number;
  bill_account?: string;
  metadata?: Record<string, unknown>;
  created_at: string;
  updated_at: string;
  // Nested relations
  user?: User;
  wallet?: Wallet;
  product?: Product | null;
}

export interface TransactionFilters {
  status?: "pending" | "processing" | "completed" | "failed";
  type?: "credit" | "debit";
  category?: string;
  startDate?: string;
  endDate?: string;
}

export interface PaginationOptions {
  cursor?: string; // created_at timestamp for cursor-based pagination
  limit?: number;
}

export interface PaginatedResult<T> {
  data: T[];
  nextCursor: string | null;
  hasMore: boolean;
}

/**
 * TODO: Implement getTransactionHistory
 *
 * Fetch paginated transaction history for a user with optional filters.
 * Use cursor-based pagination for efficient querying.
 *
 * Requirements:
 * - Select all transaction fields plus nested product info
 * - Filter by user_id
 * - Apply optional status filter
 * - Apply optional type filter (credit/debit)
 * - Apply optional category filter (filter on products.category)
 * - Apply optional date range (startDate, endDate)
 * - Implement cursor-based pagination using created_at
 * - Order by created_at descending
 * - Return paginated result with nextCursor and hasMore
 *
 * Cursor Pagination Logic:
 * - If cursor is provided, use .lt('created_at', cursor)
 * - Fetch limit + 1 items to determine if there are more
 * - Return only 'limit' items, use the last item's created_at as nextCursor
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param filters - Optional filters for status, type, category, dates
 * @param pagination - Pagination options with cursor and limit
 * @returns Paginated transaction results
 */
export async function getTransactionHistory(
  supabase: SupabaseClient,
  userId: string,
  filters?: TransactionFilters,
  pagination?: PaginationOptions
): Promise<PaginatedResult<TransactionDetail>> {
  // TODO: Implement this function
  // Hint: Build the query conditionally based on filters
  // Hint: Fetch limit + 1 to determine hasMore
  return {
    data: [],
    nextCursor: null,
    hasMore: false,
  };
}

/**
 * TODO: Implement getTransactionById
 *
 * Fetch a single transaction with all related data (user, wallet, product).
 *
 * Requirements:
 * - Select all transaction fields
 * - Include nested user: id, full_name, email
 * - Include nested wallet: id, balance, currency
 * - Include nested product: id, name, provider, category
 * - Filter by transaction id
 * - Return single result
 *
 * @param supabase - Supabase client instance
 * @param transactionId - The transaction's ID
 * @returns Transaction with all relations or null
 */
export async function getTransactionById(
  supabase: SupabaseClient,
  transactionId: string
): Promise<TransactionDetail | null> {
  // TODO: Implement this function
  // Hint: Use nested selects with aliases like 'user:users (...)'
  return null;
}

/**
 * TODO: Implement getTransactionsByDateRange
 *
 * Fetch transactions within a specific date range.
 * Used for reporting and exports.
 *
 * Requirements:
 * - Select all transaction fields with product info
 * - Filter by user_id
 * - Filter by date range (inclusive)
 * - Filter by status (only completed by default)
 * - Order by created_at ascending (chronological)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param startDate - Start date (ISO string)
 * @param endDate - End date (ISO string)
 * @param status - Transaction status filter (default: 'completed')
 * @returns Array of transactions in date range
 */
export async function getTransactionsByDateRange(
  supabase: SupabaseClient,
  userId: string,
  startDate: string,
  endDate: string,
  status: string = "completed"
): Promise<TransactionDetail[]> {
  // TODO: Implement this function
  // Hint: Use .gte() for startDate and .lte() for endDate
  return [];
}

/**
 * TODO: Implement searchTransactions
 *
 * Search transactions by reference number or bill account.
 *
 * Requirements:
 * - Select transaction fields with product info
 * - Filter by user_id
 * - Search in reference (using ilike for case-insensitive)
 * - Also search in bill_account
 * - Use OR logic: match either reference or bill_account
 * - Order by created_at descending
 * - Limit results (default: 10)
 *
 * Hint for OR logic in Supabase:
 * .or(`reference.ilike.%${query}%,bill_account.ilike.%${query}%`)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param query - Search query string
 * @param limit - Maximum results (default: 10)
 * @returns Array of matching transactions
 */
export async function searchTransactions(
  supabase: SupabaseClient,
  userId: string,
  query: string,
  limit: number = 10
): Promise<TransactionDetail[]> {
  // TODO: Implement this function
  // Hint: Use .or() for combining multiple conditions
  return [];
}

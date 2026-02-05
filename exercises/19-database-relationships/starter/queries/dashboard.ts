/**
 * Dashboard Data Access Layer - Starter Template
 *
 * This module provides functions for fetching dashboard data using Supabase.
 * You'll implement queries that fetch user data with related wallet and transaction info.
 */

import { SupabaseClient } from "@supabase/supabase-js";

// Type definitions for the data we're working with
export interface User {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  created_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  currency: string;
  is_active: boolean;
}

export interface Product {
  id: string;
  name: string;
  provider: string;
  category: string;
}

export interface Transaction {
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
  created_at: string;
}

// Combined types for nested selects
export interface UserWithWallet extends User {
  wallets: Wallet[];
}

export interface TransactionWithProduct extends Transaction {
  product: Product | null;
}

export interface DashboardData {
  user: UserWithWallet | null;
  recentTransactions: TransactionWithProduct[];
  monthlySpending: number;
}

/**
 * TODO: Implement getUserWithWallet
 *
 * Fetch a user by their auth_id along with their wallet information.
 * Use Supabase nested select syntax to fetch related data.
 *
 * Requirements:
 * - Select user fields: id, full_name, email, phone, created_at
 * - Include nested wallets: id, balance, currency, is_active
 * - Filter by auth_id
 * - Return single result
 *
 * Example Supabase query:
 * const { data } = await supabase
 *   .from('users')
 *   .select(`
 *     id,
 *     full_name,
 *     wallets (
 *       id,
 *       balance
 *     )
 *   `)
 *   .eq('auth_id', authId)
 *   .single();
 *
 * @param supabase - Supabase client instance
 * @param authId - The authenticated user's ID from Supabase Auth
 * @returns User with their wallet(s) or null if not found
 */
export async function getUserWithWallet(
  supabase: SupabaseClient,
  authId: string
): Promise<UserWithWallet | null> {
  // TODO: Implement this function
  // Hint: Use nested select syntax to fetch wallets along with the user
  return null;
}

/**
 * TODO: Implement getRecentTransactions
 *
 * Fetch the most recent transactions for a user with product information.
 * Use nested select to include product details.
 *
 * Requirements:
 * - Select transaction fields: id, reference, type, status, amount, fee,
 *   total_amount, balance_before, balance_after, bill_account, created_at
 * - Include nested product: id, name, provider, category
 * - Filter by user_id
 * - Order by created_at descending (newest first)
 * - Limit to specified count (default 5)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param limit - Maximum number of transactions to return (default: 5)
 * @returns Array of transactions with product info
 */
export async function getRecentTransactions(
  supabase: SupabaseClient,
  userId: string,
  limit: number = 5
): Promise<TransactionWithProduct[]> {
  // TODO: Implement this function
  // Hint: Use nested select with product alias: 'product:products (...)'
  return [];
}

/**
 * TODO: Implement getMonthlySpending
 *
 * Calculate the total spending for a user in the current month.
 * Only count completed debit transactions.
 *
 * Requirements:
 * - Select only the amount field
 * - Filter by user_id
 * - Filter by type = 'debit'
 * - Filter by status = 'completed'
 * - Filter by created_at >= start of current month
 * - Sum all amounts
 *
 * Hint: Use JavaScript to calculate start of month:
 * const startOfMonth = new Date();
 * startOfMonth.setDate(1);
 * startOfMonth.setHours(0, 0, 0, 0);
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @returns Total spending amount for the current month
 */
export async function getMonthlySpending(
  supabase: SupabaseClient,
  userId: string
): Promise<number> {
  // TODO: Implement this function
  // Hint: Use .gte('created_at', startOfMonth.toISOString())
  return 0;
}

/**
 * TODO: Implement getDashboardData
 *
 * Fetch all dashboard data for a user in parallel.
 * This combines the above functions into a single call.
 *
 * Requirements:
 * - First get the user with wallet using auth_id
 * - Then fetch recent transactions and monthly spending using user_id
 * - Use Promise.all for parallel fetching where possible
 * - Handle the case where user is not found
 *
 * @param supabase - Supabase client instance
 * @param authId - The authenticated user's ID from Supabase Auth
 * @returns Complete dashboard data or null if user not found
 */
export async function getDashboardData(
  supabase: SupabaseClient,
  authId: string
): Promise<DashboardData | null> {
  // TODO: Implement this function
  // Hint: First fetch user, then use Promise.all for transactions and spending
  return null;
}

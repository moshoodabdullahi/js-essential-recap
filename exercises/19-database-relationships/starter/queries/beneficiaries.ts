/**
 * Beneficiary Queries - Starter Template
 *
 * This module provides functions for fetching and managing beneficiaries
 * with related product information.
 */

import { SupabaseClient } from "@supabase/supabase-js";

// Type definitions
export interface Product {
  id: string;
  name: string;
  provider: string;
  category: string;
  icon_url?: string;
}

export interface Beneficiary {
  id: string;
  user_id: string;
  name: string;
  account_number: string;
  product_id: string;
  category: string;
  provider: string;
  usage_count: number;
  last_used_at?: string;
  created_at: string;
  // Nested relation
  product?: Product;
}

export interface BeneficiaryWithProduct extends Beneficiary {
  product: Product;
}

/**
 * TODO: Implement getBeneficiaries
 *
 * Fetch all beneficiaries for a user with product information.
 *
 * Requirements:
 * - Select all beneficiary fields
 * - Include nested product: id, name, provider, category, icon_url
 * - Filter by user_id
 * - Filter out soft-deleted (where deleted_at is null)
 * - Order by last_used_at descending (most recently used first)
 *   with nulls at the end
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @returns Array of beneficiaries with product info
 */
export async function getBeneficiaries(
  supabase: SupabaseClient,
  userId: string
): Promise<BeneficiaryWithProduct[]> {
  // TODO: Implement this function
  // Hint: Use .is('deleted_at', null) to filter soft-deleted
  // Hint: Use .order('last_used_at', { ascending: false, nullsFirst: false })
  return [];
}

/**
 * TODO: Implement getBeneficiariesByCategory
 *
 * Fetch beneficiaries filtered by category (airtime, data, electricity, cable).
 *
 * Requirements:
 * - Select all beneficiary fields with product info
 * - Filter by user_id
 * - Filter by category
 * - Filter out soft-deleted
 * - Order by usage_count descending (most used first)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param category - Category to filter by
 * @returns Array of beneficiaries in the category
 */
export async function getBeneficiariesByCategory(
  supabase: SupabaseClient,
  userId: string,
  category: string
): Promise<BeneficiaryWithProduct[]> {
  // TODO: Implement this function
  return [];
}

/**
 * TODO: Implement getFrequentBeneficiaries
 *
 * Fetch the most frequently used beneficiaries for a user.
 * This is useful for "quick pay" or "favorites" features.
 *
 * Requirements:
 * - Select all beneficiary fields with product info
 * - Filter by user_id
 * - Filter out soft-deleted
 * - Filter by usage_count > 0
 * - Order by usage_count descending
 * - Limit to specified count (default: 5)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param limit - Maximum number to return (default: 5)
 * @returns Array of most used beneficiaries
 */
export async function getFrequentBeneficiaries(
  supabase: SupabaseClient,
  userId: string,
  limit: number = 5
): Promise<BeneficiaryWithProduct[]> {
  // TODO: Implement this function
  // Hint: Use .gt('usage_count', 0) to filter
  return [];
}

/**
 * TODO: Implement searchBeneficiaries
 *
 * Search beneficiaries by name or account number.
 * Used for autocomplete functionality.
 *
 * Requirements:
 * - Select all beneficiary fields with product info
 * - Filter by user_id
 * - Filter out soft-deleted
 * - Search in name (case-insensitive) using ilike
 * - Also search in account_number
 * - Use OR logic for the search
 * - Order by usage_count descending
 * - Limit results (default: 10)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param query - Search query string
 * @param limit - Maximum results (default: 10)
 * @returns Array of matching beneficiaries
 */
export async function searchBeneficiaries(
  supabase: SupabaseClient,
  userId: string,
  query: string,
  limit: number = 10
): Promise<BeneficiaryWithProduct[]> {
  // TODO: Implement this function
  // Hint: Use .or(`name.ilike.%${query}%,account_number.ilike.%${query}%`)
  return [];
}

/**
 * TODO: Implement getRecentBeneficiaries
 *
 * Fetch recently used beneficiaries (used in the last 30 days).
 *
 * Requirements:
 * - Select all beneficiary fields with product info
 * - Filter by user_id
 * - Filter out soft-deleted
 * - Filter by last_used_at >= 30 days ago
 * - Order by last_used_at descending
 * - Limit to specified count (default: 10)
 *
 * @param supabase - Supabase client instance
 * @param userId - The user's ID
 * @param limit - Maximum number to return (default: 10)
 * @returns Array of recently used beneficiaries
 */
export async function getRecentBeneficiaries(
  supabase: SupabaseClient,
  userId: string,
  limit: number = 10
): Promise<BeneficiaryWithProduct[]> {
  // TODO: Implement this function
  // Hint: Calculate 30 days ago date and use .gte()
  return [];
}

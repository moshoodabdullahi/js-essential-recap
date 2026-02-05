/**
 * Supabase Data Layer - Server-Side Queries
 *
 * These functions fetch data from Supabase for use in Server Components.
 * They use the server client which has access to request cookies for authentication.
 */

import type {
  Product,
  ProductCategory,
  Wallet,
  TransactionWithProduct,
  DashboardData,
  PaginationParams,
  PaginatedResponse,
} from "./types";

// Mock Supabase server client creator for exercise purposes
// In a real app, this would be imported from '@/lib/supabase/server'
async function createClient() {
  // This is a mock - in real implementation you'd use:
  // import { createClient } from '@/lib/supabase/server'
  return {
    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: (column: string, value: unknown) => ({
          single: async () => ({ data: null, error: null }),
          order: (column: string, options?: { ascending: boolean }) => ({
            limit: (n: number) => ({ data: [], error: null }),
            range: (start: number, end: number) => ({ data: [], error: null }),
          }),
        }),
        order: (column: string, options?: { ascending: boolean }) => ({
          limit: (n: number) => ({ data: [], error: null }),
          range: (start: number, end: number) => ({ data: [], error: null }),
          eq: (column: string, value: unknown) => ({
            limit: (n: number) => ({ data: [], error: null }),
          }),
        }),
        single: async () => ({ data: null, error: null }),
        count: "exact" as const,
        head: true,
      }),
    }),
    auth: {
      getUser: async () => ({ data: { user: { id: "mock-user-id" } }, error: null }),
    },
  };
}

/**
 * TODO: Implement getWallet function
 *
 * Fetches the current user's wallet from Supabase.
 *
 * Steps:
 * 1. Create the Supabase client using await createClient()
 * 2. Get the current user using supabase.auth.getUser()
 * 3. If no user, return null
 * 4. Query the 'wallets' table for the user's wallet
 * 5. Use .eq('user_id', user.id) to filter
 * 6. Use .single() since each user has one wallet
 * 7. Return the wallet data or null if not found
 *
 * @returns Promise<Wallet | null>
 */
export async function getWallet(): Promise<Wallet | null> {
  // TODO: Implement this function
  // Hint: const supabase = await createClient()
  // Hint: const { data: { user } } = await supabase.auth.getUser()

  return null;
}

/**
 * TODO: Implement getProducts function
 *
 * Fetches all active products, optionally filtered by category.
 *
 * Steps:
 * 1. Create the Supabase client
 * 2. Start a query on the 'products' table
 * 3. Select all columns
 * 4. Filter by status = 'active'
 * 5. If category is provided, filter by category
 * 6. Order by display_order ascending
 * 7. Return the products array
 *
 * @param category - Optional category to filter by
 * @returns Promise<Product[]>
 */
export async function getProducts(
  category?: ProductCategory
): Promise<Product[]> {
  // TODO: Implement this function
  // Hint: Build the query step by step
  // Hint: Use conditional .eq() for category filter

  return [];
}

/**
 * TODO: Implement getRecentTransactions function
 *
 * Fetches recent transactions for a wallet with product information.
 *
 * Steps:
 * 1. Create the Supabase client
 * 2. Query 'transactions' table with nested select for product
 * 3. Select: '*, product:products(name, provider)'
 * 4. Filter by wallet_id
 * 5. Order by created_at descending (newest first)
 * 6. Limit to specified count (default 10)
 * 7. Return transactions with product info
 *
 * @param walletId - The wallet ID to fetch transactions for
 * @param limit - Maximum number of transactions (default 10)
 * @returns Promise<TransactionWithProduct[]>
 */
export async function getRecentTransactions(
  walletId: string,
  limit: number = 10
): Promise<TransactionWithProduct[]> {
  // TODO: Implement this function
  // Hint: Use nested select for relations: 'product:products(name, provider)'
  // Hint: Order by created_at descending for newest first

  return [];
}

/**
 * TODO: Implement getDashboardData function
 *
 * Fetches all data needed for the dashboard in one function.
 * This combines wallet and recent transactions.
 *
 * Steps:
 * 1. Get the wallet using getWallet()
 * 2. If wallet exists, get recent transactions using getRecentTransactions()
 * 3. Return both in a DashboardData object
 *
 * @returns Promise<DashboardData>
 */
export async function getDashboardData(): Promise<DashboardData> {
  // TODO: Implement this function
  // Hint: Reuse the functions you implemented above

  return {
    wallet: null,
    recentTransactions: [],
  };
}

/**
 * TODO: Implement getTransactionsPaginated function
 *
 * Fetches paginated transactions for a wallet.
 *
 * Steps:
 * 1. Create the Supabase client
 * 2. Calculate offset: (page - 1) * limit
 * 3. Get total count using count query with { count: 'exact', head: true }
 * 4. Get paginated data using .range(offset, offset + limit - 1)
 * 5. Calculate total pages
 * 6. Return PaginatedResponse with all fields
 *
 * @param walletId - The wallet ID
 * @param params - Pagination parameters { page, limit }
 * @returns Promise<PaginatedResponse<TransactionWithProduct>>
 */
export async function getTransactionsPaginated(
  walletId: string,
  params: PaginationParams
): Promise<PaginatedResponse<TransactionWithProduct>> {
  // TODO: Implement this function
  // Hint: First query for count, then query for data with range

  return {
    data: [],
    total: 0,
    page: params.page,
    limit: params.limit,
    totalPages: 0,
  };
}

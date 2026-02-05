/**
 * Wallet Data Functions - Starter Template
 *
 * TODO: Implement data fetching functions for the wallet system.
 * These functions simulate database queries and will be used by components.
 */

import type {
  Wallet,
  WalletTransaction,
  WalletStats,
  TransactionFilter,
} from "../types/wallet";

// Mock data - in a real app, this would come from a database
const mockWallet: Wallet = {
  id: "wallet_001",
  user_id: "user_001",
  balance: 15000,
  currency: "NGN",
  created_at: "2025-01-01T00:00:00.000Z",
  updated_at: "2025-01-15T10:30:00.000Z",
};

const mockTransactions: WalletTransaction[] = [
  {
    id: "tx_001",
    wallet_id: "wallet_001",
    type: "credit",
    category: "funding",
    amount: 10000,
    balance_before: 5000,
    balance_after: 15000,
    description: "Wallet funding",
    reference: "fund_001",
    created_at: "2025-01-15T10:30:00.000Z",
  },
  {
    id: "tx_002",
    wallet_id: "wallet_001",
    type: "debit",
    category: "purchase",
    amount: 500,
    balance_before: 15000,
    balance_after: 14500,
    description: "Airtime purchase - MTN",
    reference: "air_001",
    created_at: "2025-01-14T15:20:00.000Z",
  },
  {
    id: "tx_003",
    wallet_id: "wallet_001",
    type: "credit",
    category: "funding",
    amount: 5000,
    balance_before: 0,
    balance_after: 5000,
    description: "Initial funding",
    reference: "fund_002",
    created_at: "2025-01-10T09:00:00.000Z",
  },
  {
    id: "tx_004",
    wallet_id: "wallet_001",
    type: "debit",
    category: "purchase",
    amount: 2000,
    balance_before: 14500,
    balance_after: 12500,
    description: "Data purchase - Airtel",
    reference: "data_001",
    created_at: "2025-01-13T11:45:00.000Z",
  },
  {
    id: "tx_005",
    wallet_id: "wallet_001",
    type: "debit",
    category: "withdrawal",
    amount: 3000,
    balance_before: 12500,
    balance_after: 9500,
    description: "Withdrawal to bank",
    reference: "with_001",
    created_at: "2025-01-12T08:15:00.000Z",
  },
  {
    id: "tx_006",
    wallet_id: "wallet_001",
    type: "credit",
    category: "refund",
    amount: 500,
    balance_before: 9500,
    balance_after: 10000,
    description: "Failed transaction refund",
    reference: "ref_001",
    created_at: "2025-01-11T16:00:00.000Z",
  },
];

/**
 * TODO: Implement getWallet function
 *
 * Returns the current user's wallet.
 * In a real app, this would query the database based on session.
 *
 * @returns Promise<Wallet> - The wallet object
 */
export async function getWallet(): Promise<Wallet> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  // Your code here - return the mock wallet
  throw new Error("Not implemented");
}

/**
 * TODO: Implement getWalletTransactions function
 *
 * Returns wallet transactions with optional filtering.
 *
 * @param limit - Maximum number of transactions to return (default: 20)
 * @param filter - Optional filters for type, category, and date range
 * @returns Promise<WalletTransaction[]> - Array of transactions, sorted by created_at descending
 *
 * Filtering logic:
 * - If filter.type is provided, only return transactions matching that type
 * - If filter.category is provided, only return transactions matching that category
 * - If filter.startDate is provided, only return transactions on or after that date
 * - If filter.endDate is provided, only return transactions on or before that date
 * - Apply limit after filtering
 * - Sort by created_at in descending order (newest first)
 */
export async function getWalletTransactions(
  limit = 20,
  filter?: TransactionFilter
): Promise<WalletTransaction[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  // Your code here
  // 1. Start with mockTransactions
  // 2. Apply filters if provided
  // 3. Sort by created_at descending
  // 4. Apply limit
  throw new Error("Not implemented");
}

/**
 * TODO: Implement getWalletStats function
 *
 * Calculates wallet statistics by aggregating transactions.
 *
 * @returns Promise<WalletStats> - Statistics object with totals
 *
 * Calculation logic:
 * - totalFunded: Sum of all amounts where category is "funding"
 * - totalSpent: Sum of all amounts where category is "purchase"
 * - totalWithdrawn: Sum of all amounts where category is "withdrawal"
 */
export async function getWalletStats(): Promise<WalletStats> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  // Your code here
  // Loop through transactions and aggregate by category
  throw new Error("Not implemented");
}

/**
 * TODO: Implement getTransactionById function
 *
 * Returns a single transaction by ID.
 *
 * @param id - Transaction ID
 * @returns Promise<WalletTransaction | null> - The transaction or null if not found
 */
export async function getTransactionById(
  id: string
): Promise<WalletTransaction | null> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  // Your code here
  throw new Error("Not implemented");
}

// Export mock data for testing
export { mockWallet, mockTransactions };

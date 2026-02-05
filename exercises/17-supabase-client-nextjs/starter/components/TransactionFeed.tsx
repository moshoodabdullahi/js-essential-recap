"use client";

/**
 * Real-Time Transaction Feed Component
 *
 * This client component displays transactions and subscribes to real-time updates.
 * When new transactions are created or existing ones are updated, the UI updates automatically.
 */

import { useEffect, useState } from "react";
import type { TransactionWithProduct } from "../lib/types";

// Mock Supabase browser client for exercise purposes
function createClient() {
  return {
    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: (column: string, value: unknown) => ({
          order: (column: string, options?: { ascending: boolean }) => ({
            limit: (n: number) => ({
              then: (resolve: (result: { data: unknown[] | null }) => void) =>
                resolve({ data: [] }),
            }),
          }),
        }),
      }),
    }),
    channel: (name: string) => ({
      on: (
        event: string,
        config: unknown,
        callback: (payload: unknown) => void
      ) => ({
        on: (
          event: string,
          config: unknown,
          callback: (payload: unknown) => void
        ) => ({
          subscribe: () => ({}),
        }),
        subscribe: () => ({}),
      }),
    }),
    removeChannel: (channel: unknown) => {},
  };
}

interface TransactionFeedProps {
  walletId: string;
  initialTransactions?: TransactionWithProduct[];
}

/**
 * TODO: Implement TransactionFeed component
 *
 * This component:
 * 1. Displays a list of transactions
 * 2. Subscribes to real-time updates for new and updated transactions
 * 3. Shows loading state while fetching initial data
 * 4. Cleans up subscription on unmount
 *
 * Implementation steps:
 *
 * State Setup:
 * - transactions: TransactionWithProduct[] - list of transactions
 * - loading: boolean - loading state
 *
 * useEffect for initial fetch and subscription:
 * 1. Create Supabase client using createClient() (no await for browser client)
 * 2. Fetch initial transactions if not provided as prop:
 *    - Query 'transactions' table
 *    - Select '*, product:products(name, provider)'
 *    - Filter by wallet_id
 *    - Order by created_at descending
 *    - Limit to 10
 * 3. Set up real-time subscription:
 *    - Create channel with unique name (e.g., `transactions:${walletId}`)
 *    - Subscribe to 'postgres_changes' for INSERT events
 *    - Subscribe to 'postgres_changes' for UPDATE events
 *    - On INSERT: Add new transaction to beginning of list
 *    - On UPDATE: Replace updated transaction in list
 * 4. Return cleanup function that removes the channel
 *
 * Render:
 * - Show loading skeleton while loading
 * - Show "No transactions yet" if list is empty
 * - Map transactions to TransactionItem components
 */
export default function TransactionFeed({
  walletId,
  initialTransactions = [],
}: TransactionFeedProps) {
  // TODO: Set up state
  // Hint: const [transactions, setTransactions] = useState<TransactionWithProduct[]>(initialTransactions)
  // Hint: const [loading, setLoading] = useState(!initialTransactions.length)

  const [transactions, setTransactions] =
    useState<TransactionWithProduct[]>(initialTransactions);
  const [loading, setLoading] = useState(!initialTransactions.length);

  // TODO: Implement useEffect for fetching and real-time subscription
  useEffect(() => {
    // TODO: Implement this effect

    // Step 1: Create browser client (no await)
    // Hint: const supabase = createClient()

    // Step 2: Fetch initial data if not provided
    // Hint: async function fetchTransactions() {
    //   const { data } = await supabase
    //     .from('transactions')
    //     .select('*, product:products(name, provider)')
    //     .eq('wallet_id', walletId)
    //     .order('created_at', { ascending: false })
    //     .limit(10)
    //   if (data) setTransactions(data)
    //   setLoading(false)
    // }
    // if (!initialTransactions.length) fetchTransactions()

    // Step 3: Set up real-time subscription
    // Hint: const channel = supabase
    //   .channel(`transactions:${walletId}`)
    //   .on(
    //     'postgres_changes',
    //     {
    //       event: 'INSERT',
    //       schema: 'public',
    //       table: 'transactions',
    //       filter: `wallet_id=eq.${walletId}`,
    //     },
    //     (payload) => {
    //       setTransactions((prev) => [payload.new as TransactionWithProduct, ...prev])
    //     }
    //   )
    //   .on(
    //     'postgres_changes',
    //     {
    //       event: 'UPDATE',
    //       schema: 'public',
    //       table: 'transactions',
    //       filter: `wallet_id=eq.${walletId}`,
    //     },
    //     (payload) => {
    //       setTransactions((prev) =>
    //         prev.map((t) =>
    //           t.id === (payload.new as TransactionWithProduct).id
    //             ? (payload.new as TransactionWithProduct)
    //             : t
    //         )
    //       )
    //     }
    //   )
    //   .subscribe()

    // Step 4: Cleanup function
    // Hint: return () => {
    //   supabase.removeChannel(channel)
    // }
  }, [walletId, initialTransactions.length]);

  // Loading state
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="animate-pulse bg-gray-200 h-16 rounded-lg"
          />
        ))}
      </div>
    );
  }

  // Empty state
  if (transactions.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No transactions yet
      </div>
    );
  }

  // Transaction list
  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <TransactionItem key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
}

/**
 * Individual transaction item component
 */
function TransactionItem({
  transaction,
}: {
  transaction: TransactionWithProduct;
}) {
  const isCredit = transaction.type === "credit";
  const statusColors: Record<string, string> = {
    completed: "text-green-600",
    pending: "text-yellow-600",
    processing: "text-blue-600",
    failed: "text-red-600",
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      <div className="flex justify-between items-start">
        <div>
          <p className="font-medium">
            {transaction.product?.name || transaction.description || "Transaction"}
          </p>
          <p className="text-sm text-gray-500">
            {transaction.product?.provider}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {new Date(transaction.created_at).toLocaleString()}
          </p>
        </div>
        <div className="text-right">
          <p
            className={`font-bold ${
              isCredit ? "text-green-600" : "text-red-600"
            }`}
          >
            {isCredit ? "+" : "-"}
            {transaction.amount.toLocaleString()}
          </p>
          <p className={`text-xs ${statusColors[transaction.status]}`}>
            {transaction.status}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * TransactionList Component - Starter Template
 *
 * This is a SERVER COMPONENT because:
 * - It fetches data directly from the database (async)
 * - It doesn't need any client-side interactivity
 * - It doesn't use useState, useEffect, or event handlers
 *
 * Server Components are the DEFAULT in Next.js App Router.
 * NO "use client" directive is needed!
 *
 * Benefits of keeping this as a Server Component:
 * - Data fetching happens on the server (faster, more secure)
 * - Less JavaScript sent to the client
 * - Better SEO (content is rendered server-side)
 */

import {
  getTransactions,
  formatCurrency,
  formatDate,
  type Transaction,
} from "../lib/data";

// Optional: Accept a filter prop to filter transactions by type
interface TransactionListProps {
  filter?: Transaction["type"];
}

/**
 * TODO: Make this component async
 *
 * Server Components can be async functions, which allows us to
 * use await directly in the component body.
 *
 * Change: export default function TransactionList
 * To:     export default async function TransactionList
 */
export default function TransactionList({ filter }: TransactionListProps) {
  /**
   * TODO: Fetch transactions from the data layer
   *
   * Use await to fetch the transactions:
   * const transactions = await getTransactions(filter);
   *
   * Note: This only works because we're in a Server Component!
   * You cannot use await at the top level of a Client Component.
   */
  // const transactions = ???

  // Temporary: Remove this once you implement the fetch
  const transactions: Transaction[] = [];

  /**
   * Helper function to get status color
   */
  const getStatusColor = (status: Transaction["status"]): string => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-50";
      case "pending":
        return "text-yellow-600 bg-yellow-50";
      case "failed":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  /**
   * Helper function to get type icon
   */
  const getTypeIcon = (type: Transaction["type"]): string => {
    switch (type) {
      case "airtime":
        return "O"; // Phone icon placeholder
      case "data":
        return "W"; // Wifi icon placeholder
      case "electricity":
        return "Z"; // Zap icon placeholder
      case "cable":
        return "T"; // TV icon placeholder
      default:
        return "?";
    }
  };

  /**
   * TODO: Handle empty state
   *
   * If transactions.length === 0, return a message like:
   * "No transactions found"
   */
  // Add empty state check here

  return (
    <div className="bg-white rounded-xl shadow">
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Transactions
        </h2>
      </div>

      {/**
       * TODO: Map over transactions to render the list
       *
       * For each transaction, display:
       * - Type icon
       * - Description
       * - Date (formatted)
       * - Amount (formatted)
       * - Status badge
       */}
      <div className="divide-y divide-gray-100">
        {transactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No transactions yet
          </div>
        ) : (
          transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition"
            >
              {/* Left side: Icon and details */}
              <div className="flex items-center gap-3">
                {/* Type icon */}
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-600">{getTypeIcon(tx.type)}</span>
                </div>

                {/* Transaction details */}
                <div>
                  <p className="font-medium text-gray-900">{tx.description}</p>
                  <p className="text-sm text-gray-500">
                    {formatDate(tx.createdAt)}
                  </p>
                </div>
              </div>

              {/* Right side: Amount and status */}
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  -{formatCurrency(tx.amount)}
                </p>
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(tx.status)}`}
                >
                  {tx.status}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* View all link */}
      <div className="p-4 border-t border-gray-100">
        <a
          href="/transactions"
          className="text-green-600 hover:text-green-700 text-sm font-medium"
        >
          View all transactions
        </a>
      </div>
    </div>
  );
}

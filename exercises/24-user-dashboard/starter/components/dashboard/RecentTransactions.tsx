/**
 * RecentTransactions Component - Starter Template
 *
 * TODO: Build an async Server Component that displays recent transactions
 *
 * Requirements:
 * 1. Make this an async function component
 * 2. Fetch transactions using getRecentTransactions(5)
 * 3. Display empty state if no transactions
 * 4. Show transaction type icon, date, amount, and status
 *
 * Transaction type icons (emoji mapping):
 * - airtime: phone emoji
 * - data: signal emoji
 * - electricity: lightning emoji
 * - cable: tv emoji
 */

import { getRecentTransactions, type Transaction } from "../../lib/data";
import { formatCurrency, formatDate } from "../../lib/utils";

// Icon mapping for transaction types
const typeIcons: Record<string, string> = {
  airtime: "phone",
  data: "signal",
  electricity: "zap",
  cable: "tv",
};

// Status badge component
function StatusBadge({ status }: { status: Transaction["status"] }) {
  const styles = {
    completed: "bg-green-100 text-green-800",
    pending: "bg-yellow-100 text-yellow-800",
    failed: "bg-red-100 text-red-800",
  };

  return (
    <span
      className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// TODO: Make this an async Server Component
export default function RecentTransactions() {
  // TODO: Fetch recent transactions
  // const transactions = await getRecentTransactions(5);

  // Placeholder - replace with actual data
  const transactions: Transaction[] = [];

  // TODO: Handle empty state
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-sm">
        <p className="text-gray-500">No transactions yet</p>
        <a
          href="/services"
          className="text-blue-600 mt-2 inline-block hover:underline"
        >
          Make your first transaction
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm divide-y">
      {/* TODO: Map over transactions and display each one */}
      {transactions.map((tx) => (
        <a
          key={tx.id}
          href={`/transactions/${tx.id}`}
          className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-4">
            {/* Transaction Type Icon */}
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
              <span className="text-gray-600 text-sm font-medium">
                {typeIcons[tx.type]?.[0]?.toUpperCase() || "?"}
              </span>
            </div>
            <div>
              {/* TODO: Display transaction type (capitalized) */}
              <p className="font-medium text-gray-900 capitalize">{tx.type}</p>
              {/* TODO: Display formatted date */}
              <p className="text-sm text-gray-500">{formatDate(tx.createdAt)}</p>
            </div>
          </div>
          <div className="text-right">
            {/* TODO: Display formatted amount */}
            <p className="font-semibold text-gray-900">
              {formatCurrency(tx.amount)}
            </p>
            {/* TODO: Display status badge */}
            <StatusBadge status={tx.status} />
          </div>
        </a>
      ))}
    </div>
  );
}

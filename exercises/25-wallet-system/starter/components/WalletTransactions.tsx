/**
 * Wallet Transactions Component - Starter Template
 *
 * TODO: Build a component that displays transaction history.
 * This is a Server Component that fetches and displays transactions.
 */

import { getWalletTransactions } from "../lib/wallet";
import type { WalletTransaction, TransactionCategory } from "../types/wallet";

/**
 * Helper function to format currency
 */
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Helper function to format date
 */
function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-NG", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * TODO: Create a mapping of transaction categories to icons
 *
 * Map each category to an appropriate icon/emoji:
 * - funding: Money icon (e.g., "+" or a symbol)
 * - purchase: Shopping cart icon
 * - withdrawal: Bank icon
 * - refund: Return/arrow icon
 */
const categoryIcons: Record<TransactionCategory, string> = {
  // Your code here
  funding: "+",
  purchase: "-",
  withdrawal: "-",
  refund: "+",
};

/**
 * TODO: Create a mapping of categories to display labels
 */
const categoryLabels: Record<TransactionCategory, string> = {
  funding: "Wallet Funding",
  purchase: "Purchase",
  withdrawal: "Withdrawal",
  refund: "Refund",
};

/**
 * TODO: Implement the WalletTransactions component
 *
 * This is an async Server Component that:
 * 1. Fetches transactions using getWalletTransactions()
 * 2. Handles empty state with a friendly message
 * 3. Renders transactions in a table format
 *
 * Table columns:
 * - Transaction: Category icon, label, and description
 * - Date: Formatted date
 * - Amount: Formatted with +/- prefix and color (green for credit, red for debit)
 * - Balance: Balance after transaction
 */
export default async function WalletTransactions() {
  // TODO: Fetch transactions
  // const transactions = await getWalletTransactions();
  const transactions: WalletTransaction[] = [];

  // TODO: Handle empty state
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-xl p-12 text-center shadow-sm">
        <p className="text-gray-500">No wallet transactions yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                Transaction
              </th>
              <th className="px-6 py-4 text-left text-sm font-medium text-gray-600">
                Date
              </th>
              <th className="px-6 py-4 text-right text-sm font-medium text-gray-600">
                Amount
              </th>
              <th className="px-6 py-4 text-right text-sm font-medium text-gray-600">
                Balance
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {/* TODO: Map over transactions and render rows */}
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50">
                {/* Transaction column */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {/* TODO: Display category icon */}
                    <span className="text-2xl w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full">
                      {categoryIcons[tx.category as TransactionCategory] || "?"}
                    </span>
                    <div>
                      {/* TODO: Display category label */}
                      <p className="font-medium text-gray-900">
                        {categoryLabels[tx.category as TransactionCategory] ||
                          tx.category}
                      </p>
                      {/* TODO: Display description or reference */}
                      <p className="text-sm text-gray-500">
                        {tx.description || tx.reference}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Date column */}
                <td className="px-6 py-4 text-sm text-gray-600">
                  {/* TODO: Display formatted date */}
                  {formatDate(tx.created_at)}
                </td>

                {/* Amount column */}
                <td className="px-6 py-4 text-right">
                  {/* TODO: Display amount with color based on type */}
                  <span
                    className={`font-semibold ${
                      tx.type === "credit" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {tx.type === "credit" ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </span>
                </td>

                {/* Balance column */}
                <td className="px-6 py-4 text-right font-medium text-gray-900">
                  {/* TODO: Display balance after */}
                  {formatCurrency(tx.balance_after)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

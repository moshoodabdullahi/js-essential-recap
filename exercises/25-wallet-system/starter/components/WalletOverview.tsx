/**
 * Wallet Overview Component - Starter Template
 *
 * TODO: Build a component that displays wallet balance and stats.
 * This is a Server Component that fetches data directly.
 */

import { getWallet, getWalletStats } from "../lib/wallet";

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
 * TODO: Implement the WalletOverview component
 *
 * This is an async Server Component that:
 * 1. Fetches wallet and stats data using Promise.all
 * 2. Displays the main balance in a prominent card
 * 3. Shows action buttons for "Add Money" and "Withdraw"
 * 4. Displays stat cards for Total Funded, Total Spent, Total Withdrawn
 *
 * Layout:
 * - Main balance card (spans 2 columns on large screens)
 * - Stats cards in a column (1 column on large screens)
 *
 * Use the formatCurrency helper for displaying amounts.
 */
export default async function WalletOverview() {
  // TODO: Fetch wallet and stats using Promise.all
  // const [wallet, stats] = await Promise.all([getWallet(), getWalletStats()]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* TODO: Main Balance Card */}
      <div className="lg:col-span-2 bg-gradient-to-r from-green-600 to-green-800 rounded-2xl p-8 text-white">
        <p className="text-white/80">Available Balance</p>
        <p className="text-5xl font-bold mt-2">
          {/* Display formatted balance here */}
          {formatCurrency(0)}
        </p>

        <div className="flex gap-4 mt-8">
          {/* TODO: Add Money button - link to /wallet/fund */}
          <button className="flex-1 py-4 bg-white text-green-600 font-semibold rounded-xl text-center hover:bg-white/90 transition">
            Add Money
          </button>
          {/* TODO: Withdraw button - link to /wallet/withdraw */}
          <button className="flex-1 py-4 bg-white/20 text-white font-semibold rounded-xl text-center hover:bg-white/30 transition">
            Withdraw
          </button>
        </div>
      </div>

      {/* TODO: Stats Cards */}
      <div className="space-y-4">
        {/* Total Funded Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-sm text-gray-600">Total Funded</p>
          <p className="text-2xl font-bold text-gray-900">
            {/* Display totalFunded here */}
            {formatCurrency(0)}
          </p>
        </div>

        {/* Total Spent Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-sm text-gray-600">Total Spent</p>
          <p className="text-2xl font-bold text-gray-900">
            {/* Display totalSpent here */}
            {formatCurrency(0)}
          </p>
        </div>

        {/* Total Withdrawn Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-sm text-gray-600">Total Withdrawn</p>
          <p className="text-2xl font-bold text-gray-900">
            {/* Display totalWithdrawn here */}
            {formatCurrency(0)}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * WalletCard Component - Starter Template
 *
 * TODO: Build an async Server Component that displays the user's wallet balance
 *
 * Requirements:
 * 1. Make this an async function component
 * 2. Fetch wallet data using getWallet()
 * 3. Display the balance using formatCurrency()
 * 4. Style with a gradient background
 *
 * Expected UI:
 * - Card with gradient background (primary color)
 * - "Available Balance" label
 * - Large formatted balance amount
 * - "Add Money" and "Withdraw" action buttons
 */

import { getWallet } from "../../lib/data";
import { formatCurrency } from "../../lib/utils";

// TODO: Make this an async Server Component
export default function WalletCard() {
  // TODO: Fetch wallet data
  // const wallet = await getWallet();

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
      {/* Background Pattern (decorative) */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100">
          <circle cx="80" cy="20" r="40" fill="currentColor" />
          <circle cx="20" cy="80" r="30" fill="currentColor" />
        </svg>
      </div>

      <div className="relative">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/80 text-sm">Available Balance</p>
            {/* TODO: Display formatted wallet balance */}
            <p className="text-4xl font-bold mt-1">
              {/* Replace with: {formatCurrency(wallet.balance)} */}
              Loading...
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-4">
          <a
            href="/wallet/fund"
            className="flex-1 py-3 bg-white text-blue-600 font-medium rounded-lg text-center hover:bg-white/90 transition"
          >
            Add Money
          </a>
          <a
            href="/wallet/withdraw"
            className="flex-1 py-3 bg-white/20 text-white font-medium rounded-lg text-center hover:bg-white/30 transition"
          >
            Withdraw
          </a>
        </div>
      </div>
    </div>
  );
}

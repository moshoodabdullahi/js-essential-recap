/**
 * WalletCard Component - Starter Template
 *
 * This is a CLIENT COMPONENT because it needs:
 * - useState for the show/hide balance toggle
 * - onClick event handlers for the button
 *
 * TODO: Add the "use client" directive at the top of this file
 *
 * The component receives the initial balance as a prop from a Server Component,
 * demonstrating the pattern of passing server-fetched data to client components.
 */

// TODO: Add "use client" directive here

import { useState } from "react";
import { formatCurrency } from "../lib/data";

interface WalletCardProps {
  initialBalance: number;
}

export default function WalletCard({ initialBalance }: WalletCardProps) {
  /**
   * TODO: Create state to track whether the balance is visible
   *
   * Initialize showBalance to true (balance visible by default)
   */
  // const [showBalance, setShowBalance] = useState(???)

  /**
   * TODO: Implement the toggle function
   *
   * This should flip the showBalance state between true and false
   */
  const toggleBalance = () => {
    // Your code here
  };

  return (
    <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-6 text-white shadow-lg">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-green-100 text-sm font-medium">Wallet Balance</p>

          {/**
           * TODO: Conditionally render the balance or asterisks
           *
           * If showBalance is true: show formatCurrency(initialBalance)
           * If showBalance is false: show "****"
           *
           * Hint: Use a ternary operator { condition ? valueIfTrue : valueIfFalse }
           */}
          <p className="text-3xl font-bold mt-1">
            {/* Replace this with conditional rendering */}
            {formatCurrency(initialBalance)}
          </p>
        </div>

        {/**
         * TODO: Add onClick handler to toggle balance visibility
         *
         * The button should call toggleBalance when clicked
         */}
        <button
          // Add onClick here
          className="bg-white/20 hover:bg-white/30 rounded-lg px-3 py-1.5 text-sm font-medium transition"
          aria-label="Toggle balance visibility"
        >
          {/**
           * TODO: Show "Hide" when balance is visible, "Show" when hidden
           */}
          Hide
        </button>
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-green-100 text-xs">
          Last updated: {new Date().toLocaleString()}
        </p>
      </div>
    </div>
  );
}

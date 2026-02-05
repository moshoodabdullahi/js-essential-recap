"use client";

import { useState } from "react";

/**
 * Mini Wallet Component - Starter Template
 *
 * TODO: Build a wallet component with the following features:
 * 1. Display current balance
 * 2. Form to add funds (input + button)
 * 3. Quick action buttons (+₦100, +₦500, +₦1000)
 * 4. Transaction history list
 *
 * Requirements:
 * - Use useState for balance and transactions
 * - Validate input (no negative numbers, no empty input)
 * - Show error messages for invalid input
 * - Display transactions with timestamps
 */

export default function Wallet() {
  // TODO: Initialize state for balance (start at 0)
  const [balance, setBalance] = useState(0);

  // TODO: Initialize state for transactions (empty array)
  const [transactions, setTransactions] = useState([]);

  // TODO: Initialize state for input amount
  const [inputAmount, setInputAmount] = useState("");

  // TODO: Initialize state for error messages
  const [error, setError] = useState("");

  /**
   * TODO: Implement addFunds function
   * - Validate amount is positive
   * - Create a new transaction object with unique id, type, amount, timestamp, description
   * - Update balance
   * - Add transaction to the beginning of the transactions array
   * - Clear any error messages
   */
  const addFunds = (amount, description = "Added funds") => {
    // Your code here
  };

  /**
   * TODO: Implement form submit handler
   * - Prevent default form submission
   * - Parse the input amount
   * - Validate it's a positive number
   * - Call addFunds if valid
   * - Clear the input field
   * - Show error if invalid
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    // Your code here
  };

  /**
   * TODO: Implement quick add handler
   * - Call addFunds with the provided amount
   * - Use a descriptive message like "Quick add ₦100"
   */
  const handleQuickAdd = (amount) => {
    // Your code here
  };

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return `₦${amount.toLocaleString()}`;
  };

  // Helper function to format date
  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg">
      {/* TODO: Balance Display */}
      <div className="text-center mb-6">
        <p className="text-sm text-gray-500">Current Balance</p>
        <p className="text-4xl font-bold text-green-600">
          {/* Display formatted balance here */}
          {formatCurrency(balance)}
        </p>
      </div>

      {/* TODO: Add Funds Form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <div className="flex gap-2">
          <input
            type="number"
            value={inputAmount}
            onChange={(e) => setInputAmount(e.target.value)}
            placeholder="Enter amount"
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            min="0"
            step="any"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            Add
          </button>
        </div>
        {/* TODO: Display error message if there is one */}
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </form>

      {/* TODO: Quick Add Buttons */}
      <div className="flex gap-2 mb-6">
        {/* Map over [100, 500, 1000] to create quick add buttons */}
        {[100, 500, 1000].map((amount) => (
          <button
            key={amount}
            onClick={() => handleQuickAdd(amount)}
            className="flex-1 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-sm font-medium"
          >
            +₦{amount}
          </button>
        ))}
      </div>

      {/* TODO: Transaction History */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Transaction History</h3>
        {/* TODO: Show "No transactions yet" if array is empty */}
        {/* TODO: Otherwise, map over transactions to display them */}
        {transactions.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No transactions yet</p>
        ) : (
          <ul className="space-y-2 max-h-64 overflow-y-auto">
            {transactions.map((tx) => (
              <li
                key={tx.id}
                className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium">{tx.description}</p>
                  <p className="text-xs text-gray-500">
                    {formatDate(tx.timestamp)}
                  </p>
                </div>
                <span
                  className={`font-semibold ${
                    tx.type === "credit" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {tx.type === "credit" ? "+" : "-"}
                  {formatCurrency(tx.amount)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

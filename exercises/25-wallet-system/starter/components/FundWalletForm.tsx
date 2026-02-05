/**
 * Fund Wallet Form Component - Starter Template
 *
 * TODO: Build a form for adding funds to the wallet.
 * This is a Client Component that uses useActionState for form handling.
 */

"use client";

import { useState } from "react";
import { useActionState } from "react";
import { initiateFunding } from "../actions/wallet";
import type { ActionState } from "../types/wallet";

/**
 * Quick amount options for easy selection
 */
const quickAmounts = [1000, 2000, 5000, 10000, 20000, 50000];

/**
 * Helper function to format currency for display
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
 * TODO: Implement the FundWalletForm component
 *
 * Features:
 * 1. Quick amount buttons (1000, 2000, 5000, 10000, 20000, 50000)
 * 2. Custom amount input field
 * 3. Summary section showing amount and total
 * 4. Submit button with loading state
 * 5. Success/error message display
 *
 * State:
 * - amount: string - The selected/entered amount
 * - Use useActionState for form submission handling
 *
 * Behavior:
 * - Clicking a quick amount button sets the amount
 * - Typing in the input updates the amount
 * - Form submits to initiateFunding action
 * - Show loading state while submitting
 * - Display success or error messages
 */
export default function FundWalletForm() {
  // TODO: Initialize state for the amount
  const [amount, setAmount] = useState("");

  // TODO: Initialize useActionState with initiateFunding
  // const [state, formAction, isPending] = useActionState(initiateFunding, {
  //   success: false,
  //   message: "",
  // });
  const state: ActionState<{ reference: string; amount: number }> = {
    success: false,
    message: "",
  };
  const isPending = false;

  // Placeholder formAction - replace with useActionState
  const formAction = (formData: FormData) => {
    console.log("Form submitted", formData);
  };

  return (
    <form action={formAction} className="space-y-6">
      {/* TODO: Display success/error message */}
      {state.message && (
        <div
          className={`p-4 rounded-lg ${
            state.success
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {state.message}
          {/* Show reference on success */}
          {state.success && state.data?.reference && (
            <p className="text-sm mt-1">Reference: {state.data.reference}</p>
          )}
        </div>
      )}

      {/* Quick Amount Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Amount
        </label>
        <div className="grid grid-cols-3 gap-3 mb-4">
          {/* TODO: Map over quickAmounts to create buttons */}
          {quickAmounts.map((quickAmount) => (
            <button
              key={quickAmount}
              type="button"
              onClick={() => setAmount(quickAmount.toString())}
              className={`py-3 rounded-lg border-2 font-medium transition ${
                amount === quickAmount.toString()
                  ? "border-green-600 bg-green-50 text-green-600"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {formatCurrency(quickAmount)}
            </button>
          ))}
        </div>

        {/* Custom Amount Input */}
        <div>
          <label
            htmlFor="amount"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Or enter amount
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            min="100"
            max="1000000"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Amount</span>
          <span className="font-medium">
            {amount ? formatCurrency(Number(amount)) : formatCurrency(0)}
          </span>
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span className="text-gray-600">Fee</span>
          <span className="font-medium text-green-600">Free</span>
        </div>
        <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between">
          <span className="font-medium">Total</span>
          <span className="font-bold text-lg">
            {amount ? formatCurrency(Number(amount)) : formatCurrency(0)}
          </span>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending || !amount}
        className={`w-full py-4 rounded-xl font-semibold text-white transition ${
          isPending || !amount
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        {/* TODO: Show loading state */}
        {isPending ? "Processing..." : "Continue to Payment"}
      </button>
    </form>
  );
}

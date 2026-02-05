/**
 * Airtime Form Component - Starter Template
 *
 * TODO: Build an airtime purchase form using useActionState.
 * This form integrates with the purchaseAirtime Server Action.
 */

"use client";

// TODO: Import useActionState from "react"
// import { useActionState } from "react";

import { useState } from "react";
// TODO: Import the Server Action and types
// import { purchaseAirtime, initialAirtimeState, type AirtimeFormState } from "../actions/airtime";
import { NETWORKS, type Network } from "../lib/validations";
// TODO: Import SubmitButton
// import SubmitButton from "./SubmitButton";

/**
 * Network display data (provided for you)
 */
const networkOptions: { id: Network; name: string; color: string }[] = [
  { id: "mtn", name: "MTN", color: "bg-yellow-500" },
  { id: "airtel", name: "Airtel", color: "bg-red-500" },
  { id: "glo", name: "Glo", color: "bg-green-500" },
  { id: "9mobile", name: "9Mobile", color: "bg-green-700" },
];

/**
 * Quick amount options (provided for you)
 */
const quickAmounts = [100, 200, 500, 1000, 2000, 5000];

/**
 * TODO: Implement the AirtimeForm component
 *
 * Requirements:
 * 1. Use useActionState with purchaseAirtime and initialAirtimeState
 * 2. Track selected network and amount with local state
 * 3. Display success/error messages from state
 * 4. Show network selection with visual cards
 * 5. Show quick amount buttons
 * 6. Display validation errors for each field
 * 7. Use SubmitButton for the submit button
 *
 * useActionState returns: [state, formAction, isPending]
 * - state: Current form state (AirtimeFormState)
 * - formAction: Function to pass to form's action prop
 * - isPending: Boolean indicating if action is running
 *
 * Hints:
 * - const [state, formAction, isPending] = useActionState(purchaseAirtime, initialAirtimeState);
 * - Use form action={formAction} instead of onSubmit
 * - Hidden inputs aren't needed - use name attributes on visible inputs
 * - For radio buttons, use name="network" and value={network.id}
 */
export default function AirtimeForm() {
  // TODO: Set up useActionState
  // const [state, formAction, isPending] = useActionState(purchaseAirtime, initialAirtimeState);

  // Local state for UI (selection highlighting)
  const [selectedNetwork, setSelectedNetwork] = useState<Network>("mtn");
  const [amount, setAmount] = useState("");

  // Placeholder state - replace with useActionState
  const state = { success: false, message: "", errors: undefined, transaction: undefined };
  const isPending = false;

  return (
    <form
      // TODO: Add action={formAction}
      className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold">Buy Airtime</h2>

      {/* TODO: Success/Error Message */}
      {/* Show state.message with appropriate styling based on state.success */}
      {/* If state.transaction exists, show the reference */}

      {/* Network Selection */}
      <div>
        <label className="block text-sm font-medium mb-2">Select Network</label>
        <div className="grid grid-cols-4 gap-3">
          {networkOptions.map((network) => (
            <label
              key={network.id}
              className={`
                flex flex-col items-center p-4 rounded-lg border-2 cursor-pointer
                ${
                  selectedNetwork === network.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }
              `}
            >
              {/* TODO: Add radio input with name="network" */}
              <input
                type="radio"
                name="network"
                value={network.id}
                checked={selectedNetwork === network.id}
                onChange={(e) => setSelectedNetwork(e.target.value as Network)}
                className="sr-only"
              />
              <div className={`w-10 h-10 rounded-full ${network.color}`} />
              <span className="mt-2 text-sm font-medium">{network.name}</span>
            </label>
          ))}
        </div>
        {/* TODO: Show network error if state.errors?.network */}
      </div>

      {/* Phone Number */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          id="phone"
          placeholder="08012345678"
          className="w-full p-3 border border-gray-300 rounded-lg"
          // TODO: Add error styling when state.errors?.phone
        />
        {/* TODO: Show phone error if state.errors?.phone */}
      </div>

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium mb-2">Amount</label>
        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          {quickAmounts.map((quickAmount) => (
            <button
              key={quickAmount}
              type="button"
              onClick={() => setAmount(quickAmount.toString())}
              className={`p-2 rounded border ${
                amount === quickAmount.toString()
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {quickAmount.toLocaleString()}
            </button>
          ))}
        </div>
        <input
          type="number"
          name="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Or enter custom amount"
          min="50"
          max="50000"
          className="w-full p-3 border border-gray-300 rounded-lg"
          // TODO: Add error styling when state.errors?.amount
        />
        {/* TODO: Show amount error if state.errors?.amount */}
      </div>

      {/* TODO: Replace with SubmitButton component */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Processing..." : "Buy Airtime"}
      </button>
    </form>
  );
}

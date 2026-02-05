/**
 * AirtimeForm Component - Starter Template
 *
 * TODO: Build a complete airtime purchase form with two steps:
 * 1. Form step: Network, phone number, and amount selection
 * 2. Confirm step: Review and confirm purchase
 */

"use client";

import { useState } from "react";
import { useActionState } from "react";
import { type NetworkType, type FormStep, QUICK_AMOUNTS } from "../types/services";
import { purchaseAirtimeAction } from "../actions/services";
import NetworkSelector from "./NetworkSelector";
import AmountSelector from "./AmountSelector";

/**
 * TODO: Implement AirtimeForm component
 *
 * Requirements:
 * 1. Manage form state with useState:
 *    - network: NetworkType | ""
 *    - phone: string
 *    - amount: string
 *    - step: FormStep ("form" or "confirm")
 *
 * 2. Use useActionState to connect to purchaseAirtimeAction
 *    Initial state: { success: false, message: "" }
 *
 * 3. Form step should render:
 *    - NetworkSelector component
 *    - Phone number input (type="tel", placeholder="08012345678")
 *    - AmountSelector component
 *    - Continue button (disabled until all fields are filled)
 *
 * 4. Confirm step should render:
 *    - Summary showing network, phone, amount, and total
 *    - Success/error message from server action
 *    - Back button to return to form
 *    - Pay button that submits the form
 *    - Hidden inputs for network, phone, amount
 *
 * Helper function to format currency:
 */
const formatCurrency = (amount: number): string => {
  return `N${amount.toLocaleString()}`;
};

export default function AirtimeForm() {
  // TODO: Add state management with useState
  const [network, setNetwork] = useState<NetworkType | "">("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<FormStep>("form");

  // TODO: Connect to server action with useActionState
  const [state, formAction, isPending] = useActionState(purchaseAirtimeAction, {
    success: false,
    message: "",
  });

  // TODO: Implement handleSubmit to transition to confirm step
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Your code here
  };

  // TODO: Implement confirm step UI
  if (step === "confirm") {
    return (
      <div className="space-y-6">
        <h2 className="text-lg font-semibold">Confirm Purchase</h2>

        {/* TODO: Add purchase summary */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          {/* Network row */}
          <div className="flex justify-between">
            <span className="text-gray-600">Network</span>
            <span className="font-medium uppercase">{/* TODO: Show network */}</span>
          </div>

          {/* Phone row */}
          <div className="flex justify-between">
            <span className="text-gray-600">Phone Number</span>
            <span className="font-medium">{/* TODO: Show phone */}</span>
          </div>

          {/* Amount row */}
          <div className="flex justify-between">
            <span className="text-gray-600">Amount</span>
            <span className="font-medium">{/* TODO: Show formatted amount */}</span>
          </div>

          {/* Total row */}
          <div className="border-t pt-3 flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-bold text-lg">{/* TODO: Show formatted total */}</span>
          </div>
        </div>

        {/* TODO: Add success/error message display */}
        {state.message && (
          <div
            className={`p-4 rounded-lg ${
              state.success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {state.message}
          </div>
        )}

        {/* TODO: Add form with hidden inputs and buttons */}
        <form action={formAction}>
          {/* Hidden inputs */}
          <input type="hidden" name="network" value={network} />
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="amount" value={amount} />

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep("form")}
              className="flex-1 px-4 py-3 border rounded-lg hover:bg-gray-50"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
            >
              {isPending ? "Processing..." : `Pay ${formatCurrency(Number(amount))}`}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // TODO: Implement form step UI
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* TODO: Add NetworkSelector */}
      <NetworkSelector
        value={network}
        onChange={(n) => setNetwork(n)}
      />

      {/* TODO: Add phone input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Phone Number
        </label>
        <input
          type="tel"
          name="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="08012345678"
          required
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
      </div>

      {/* TODO: Add AmountSelector */}
      <AmountSelector
        amounts={[...QUICK_AMOUNTS]}
        value={amount}
        onChange={setAmount}
        label="Amount"
        min={50}
        max={50000}
      />

      {/* TODO: Add submit button - disabled until all fields filled */}
      <button
        type="submit"
        disabled={!network || !phone || !amount}
        className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue
      </button>
    </form>
  );
}

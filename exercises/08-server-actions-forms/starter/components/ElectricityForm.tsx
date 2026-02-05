/**
 * Electricity Form Component - Starter Template
 *
 * TODO: Build an electricity payment form using useActionState.
 * This form integrates with the payElectricity Server Action.
 */

"use client";

// TODO: Import useActionState from "react"
// import { useActionState } from "react";

import { useState } from "react";
// TODO: Import the Server Action and types
// import { payElectricity, initialElectricityState, type ElectricityFormState } from "../actions/electricity";
import { DISCOS, METER_TYPES, type MeterType } from "../lib/validations";
// TODO: Import SubmitButton
// import SubmitButton from "./SubmitButton";

/**
 * TODO: Implement the ElectricityForm component
 *
 * Requirements:
 * 1. Use useActionState with payElectricity and initialElectricityState
 * 2. Display success/error messages from state
 * 3. Show a select dropdown for disco selection
 * 4. Show radio buttons for meter type (prepaid/postpaid)
 * 5. Show an input for meter number
 * 6. Show an input for amount
 * 7. Display validation errors for each field
 * 8. On success, show the transaction reference
 * 9. For prepaid meters, display the token when transaction succeeds
 *
 * Hints:
 * - Use <select name="disco"> with DISCOS.map() for options
 * - Use radio inputs with name="meterType" for meter type
 * - Check state.transaction?.token to display the prepaid token
 */
export default function ElectricityForm() {
  // TODO: Set up useActionState
  // const [state, formAction, isPending] = useActionState(payElectricity, initialElectricityState);

  // Local state for UI
  const [meterType, setMeterType] = useState<MeterType>("prepaid");

  // Placeholder state - replace with useActionState
  const state = { success: false, message: "", errors: undefined, transaction: undefined };
  const isPending = false;

  return (
    <form
      // TODO: Add action={formAction}
      className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-lg space-y-6"
    >
      <h2 className="text-2xl font-bold">Pay Electricity Bill</h2>

      {/* TODO: Success/Error Message */}
      {/* Show state.message with appropriate styling */}
      {/* If state.transaction exists, show the reference */}
      {/* If state.transaction?.token exists (prepaid), show the token prominently */}

      {/* Distribution Company Selection */}
      <div>
        <label htmlFor="disco" className="block text-sm font-medium mb-2">
          Distribution Company
        </label>
        <select
          name="disco"
          id="disco"
          className="w-full p-3 border border-gray-300 rounded-lg"
          // TODO: Add error styling when state.errors?.disco
        >
          <option value="">Select a company</option>
          {DISCOS.map((disco) => (
            <option key={disco.id} value={disco.id}>
              {disco.name}
            </option>
          ))}
        </select>
        {/* TODO: Show disco error if state.errors?.disco */}
      </div>

      {/* Meter Type */}
      <div>
        <label className="block text-sm font-medium mb-2">Meter Type</label>
        <div className="flex gap-4">
          {METER_TYPES.map((type) => (
            <label
              key={type}
              className={`
                flex-1 p-3 rounded-lg border-2 cursor-pointer text-center
                ${
                  meterType === type
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }
              `}
            >
              <input
                type="radio"
                name="meterType"
                value={type}
                checked={meterType === type}
                onChange={(e) => setMeterType(e.target.value as MeterType)}
                className="sr-only"
              />
              <span className="font-medium capitalize">{type}</span>
            </label>
          ))}
        </div>
        {/* TODO: Show meterType error if state.errors?.meterType */}
      </div>

      {/* Meter Number */}
      <div>
        <label htmlFor="meterNumber" className="block text-sm font-medium mb-2">
          Meter Number
        </label>
        <input
          type="text"
          name="meterNumber"
          id="meterNumber"
          placeholder="Enter your meter number"
          className="w-full p-3 border border-gray-300 rounded-lg"
          // TODO: Add error styling when state.errors?.meterNumber
        />
        {/* TODO: Show meterNumber error if state.errors?.meterNumber */}
      </div>

      {/* Amount */}
      <div>
        <label htmlFor="amount" className="block text-sm font-medium mb-2">
          Amount
        </label>
        <input
          type="number"
          name="amount"
          id="amount"
          placeholder="Enter amount (min: 1,000)"
          min="1000"
          max="500000"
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
        {isPending ? "Processing..." : "Pay Bill"}
      </button>
    </form>
  );
}

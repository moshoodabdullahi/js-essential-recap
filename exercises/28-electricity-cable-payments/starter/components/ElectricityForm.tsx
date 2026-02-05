/**
 * ElectricityForm Component - Starter Template
 *
 * TODO: Build a multi-step electricity payment form with meter verification.
 *
 * Steps:
 * 1. "form" - Select disco, meter type, enter meter number
 * 2. "verify" - Display verified meter info, enter phone and amount
 * 3. "confirm" - Review and submit payment
 */

"use client";

import { useState } from "react";
import { useActionState } from "react";
import { purchaseElectricityAction } from "../actions/services";
import type {
  ElectricityProvider,
  MeterInfo,
  MeterType,
} from "../types/services";

interface ElectricityFormProps {
  providers: ElectricityProvider[];
}

/**
 * TODO: Implement the ElectricityForm component
 *
 * State needed:
 * - disco: string (selected provider ID)
 * - meterNumber: string
 * - meterType: MeterType ('prepaid' | 'postpaid')
 * - phone: string
 * - amount: string
 * - meterInfo: MeterInfo | null (verified meter data)
 * - verifying: boolean (loading state for verification)
 * - step: 'form' | 'verify' | 'confirm'
 *
 * Functions to implement:
 * - verifyMeter(): Calls /api/services/verify to validate meter
 * - Render different UI based on current step
 */
export default function ElectricityForm({ providers }: ElectricityFormProps) {
  // TODO: Initialize state variables
  const [disco, setDisco] = useState("");
  const [meterNumber, setMeterNumber] = useState("");
  const [meterType, setMeterType] = useState<MeterType>("prepaid");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [meterInfo, setMeterInfo] = useState<MeterInfo | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [step, setStep] = useState<"form" | "verify" | "confirm">("form");

  // TODO: Set up useActionState for form submission
  const [state, formAction, isPending] = useActionState(
    purchaseElectricityAction,
    { success: false, message: "", token: "" }
  );

  /**
   * TODO: Implement verifyMeter function
   *
   * Steps:
   * 1. Check if disco and meterNumber are provided
   * 2. Set verifying to true
   * 3. Make POST request to /api/services/verify with:
   *    - product_id: disco
   *    - meter_number: meterNumber
   *    - meter_type: meterType
   * 4. If successful, set meterInfo and move to "verify" step
   * 5. If failed, show alert with error message
   * 6. Set verifying to false in finally block
   */
  const verifyMeter = async () => {
    // Your code here
  };

  /**
   * TODO: Implement formatCurrency helper
   * Format number as Nigerian Naira (e.g., 5000 -> "₦5,000")
   */
  const formatCurrency = (value: number): string => {
    // Your code here
    return `₦${value.toLocaleString()}`;
  };

  // TODO: Render Step 1 - Enter meter details
  if (step === "form") {
    return (
      <div className="space-y-6">
        {/* TODO: Disco Select dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Distribution Company
          </label>
          <select
            value={disco}
            onChange={(e) => setDisco(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          >
            <option value="">Select your electricity provider</option>
            {/* TODO: Map over providers to create options */}
          </select>
        </div>

        {/* TODO: Meter Type Selection (prepaid/postpaid buttons) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Meter Type
          </label>
          <div className="grid grid-cols-2 gap-4">
            {/* TODO: Create buttons for prepaid and postpaid */}
            {/* Active button should have primary styling */}
          </div>
        </div>

        {/* TODO: Meter Number Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Meter Number
          </label>
          <input
            type="text"
            value={meterNumber}
            onChange={(e) => setMeterNumber(e.target.value)}
            placeholder="Enter your meter number"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        {/* TODO: Verify Button */}
        <button
          type="button"
          onClick={verifyMeter}
          disabled={!disco || !meterNumber || verifying}
          className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          {verifying ? "Verifying..." : "Verify Meter"}
        </button>
      </div>
    );
  }

  // TODO: Render Step 2 - Confirm meter and enter amount
  if (step === "verify" && meterInfo) {
    return (
      <div className="space-y-6">
        {/* TODO: Display verified meter info in a green success box */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-sm text-green-600 font-medium mb-2">
            Meter Verified Successfully
          </p>
          {/* TODO: Show customer name, address, meter number */}
        </div>

        {/* TODO: Phone number input */}

        {/* TODO: Amount input (min 1000, max 500000) */}

        {/* TODO: Back and Continue buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => {
              setStep("form");
              setMeterInfo(null);
            }}
            className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setStep("confirm")}
            disabled={!phone || !amount}
            className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  // TODO: Render Step 3 - Confirm and pay
  if (step === "confirm" && meterInfo) {
    return (
      <div className="space-y-6">
        <h2 className="text-lg font-semibold">Confirm Payment</h2>

        {/* TODO: Payment summary card */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          {/* TODO: Display customer, meter number, type, phone, amount */}
        </div>

        {/* TODO: Display success/error message from state */}
        {state.message && (
          <div
            className={`p-4 rounded-lg ${
              state.success
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {state.message}
            {/* TODO: Display token if successful */}
            {state.token && (
              <div className="mt-2 p-3 bg-white rounded font-mono text-lg">
                Token: {state.token}
              </div>
            )}
          </div>
        )}

        {/* TODO: Payment form with hidden fields */}
        <form action={formAction}>
          {/* Hidden inputs for all form data */}
          <input type="hidden" name="disco" value={disco} />
          <input type="hidden" name="meterNumber" value={meterNumber} />
          <input type="hidden" name="meterType" value={meterType} />
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="amount" value={amount} />
          <input
            type="hidden"
            name="customerName"
            value={meterInfo.customer_name}
          />

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep("verify")}
              className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition"
            >
              {isPending ? "Processing..." : `Pay ${formatCurrency(Number(amount))}`}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return null;
}

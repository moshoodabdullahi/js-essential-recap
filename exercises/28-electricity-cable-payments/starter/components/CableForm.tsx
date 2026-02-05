/**
 * CableForm Component - Starter Template
 *
 * TODO: Build a multi-step cable TV subscription form with smart card verification.
 *
 * Steps:
 * 1. "provider" - Select cable TV provider (DSTV, GOtv, StarTimes)
 * 2. "details" - Enter smart card number, verify, select package
 * 3. "confirm" - Review and submit subscription
 */

"use client";

import { useState, useEffect } from "react";
import { useActionState } from "react";
import { purchaseCableAction } from "../actions/services";
import type {
  CableProvider,
  CablePackage,
  SmartCardInfo,
} from "../types/services";

interface CableFormProps {
  providers: CableProvider[];
}

/**
 * TODO: Implement the CableForm component
 *
 * State needed:
 * - provider: string (selected provider ID)
 * - smartCardNumber: string
 * - packageId: string (selected package ID)
 * - phone: string
 * - packages: CablePackage[] (fetched packages for selected provider)
 * - cardInfo: SmartCardInfo | null (verified smart card data)
 * - loading: boolean (loading state for fetching packages)
 * - verifying: boolean (loading state for verification)
 * - step: 'provider' | 'details' | 'confirm'
 *
 * Effects to implement:
 * - Fetch packages when provider changes
 *
 * Functions to implement:
 * - verifySmartCard(): Calls /api/services/verify to validate smart card
 */
export default function CableForm({ providers }: CableFormProps) {
  // TODO: Initialize state variables
  const [provider, setProvider] = useState("");
  const [smartCardNumber, setSmartCardNumber] = useState("");
  const [packageId, setPackageId] = useState("");
  const [phone, setPhone] = useState("");
  const [packages, setPackages] = useState<CablePackage[]>([]);
  const [cardInfo, setCardInfo] = useState<SmartCardInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [step, setStep] = useState<"provider" | "details" | "confirm">(
    "provider"
  );

  // TODO: Set up useActionState for form submission
  const [state, formAction, isPending] = useActionState(purchaseCableAction, {
    success: false,
    message: "",
  });

  // Helper to find selected package
  const selectedPackage = packages.find((p) => p.id === packageId);

  /**
   * TODO: Implement useEffect to fetch packages when provider changes
   *
   * Steps:
   * 1. Check if provider is selected
   * 2. Set loading to true
   * 3. Fetch from /api/services/cable-packages?provider={provider}
   * 4. Parse response and set packages
   * 5. Handle errors (log to console)
   * 6. Set loading to false in finally block
   */
  useEffect(() => {
    if (!provider) return;

    async function fetchPackages() {
      // Your code here
    }

    fetchPackages();
  }, [provider]);

  /**
   * TODO: Implement verifySmartCard function
   *
   * Steps:
   * 1. Check if smartCardNumber is provided
   * 2. Set verifying to true
   * 3. Make POST request to /api/services/verify with:
   *    - product_id: provider
   *    - smart_card_number: smartCardNumber
   * 4. If successful, set cardInfo
   * 5. If failed, show alert with error message
   * 6. Set verifying to false in finally block
   */
  const verifySmartCard = async () => {
    // Your code here
  };

  /**
   * TODO: Implement formatCurrency helper
   */
  const formatCurrency = (value: number): string => {
    return `₦${value.toLocaleString()}`;
  };

  // TODO: Render Step 1 - Select provider
  if (step === "provider") {
    return (
      <div className="space-y-6">
        <label className="block text-sm font-medium text-gray-700">
          Select Provider
        </label>

        {/* TODO: Create a grid of provider buttons with logos */}
        <div className="grid grid-cols-3 gap-4">
          {providers.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setProvider(p.id);
                setStep("details");
              }}
              className={`flex flex-col items-center p-6 rounded-xl border-2 transition ${
                provider === p.id
                  ? "border-green-500 bg-green-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <span className="text-4xl">{p.logo}</span>
              <span className="mt-2 font-medium">{p.name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // TODO: Render Step 2 - Enter details and verify
  if (step === "details") {
    return (
      <div className="space-y-6">
        {/* TODO: Back to providers button */}
        <button
          type="button"
          onClick={() => setStep("provider")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          ← Back to providers
        </button>

        {/* TODO: Smart Card Number Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Smart Card / IUC Number
          </label>
          <input
            type="text"
            value={smartCardNumber}
            onChange={(e) => {
              setSmartCardNumber(e.target.value);
              setCardInfo(null); // Reset verification on change
            }}
            placeholder="Enter your smart card number"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
        </div>

        {/* TODO: Verify button (only show if not verified) */}
        {!cardInfo && (
          <button
            type="button"
            onClick={verifySmartCard}
            disabled={!smartCardNumber || verifying}
            className="w-full py-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:bg-gray-100 disabled:cursor-not-allowed transition"
          >
            {verifying ? "Verifying..." : "Verify Smart Card"}
          </button>
        )}

        {/* TODO: Show verified card info and package selection */}
        {cardInfo && (
          <>
            {/* Verification success box */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-sm text-green-600 font-medium mb-2">
                Smart Card Verified
              </p>
              <div className="space-y-1 text-sm">
                {/* TODO: Display customer name, current bouquet, due date */}
              </div>
            </div>

            {/* TODO: Package selection dropdown */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Package
              </label>
              {loading ? (
                <div className="h-12 bg-gray-100 animate-pulse rounded-lg" />
              ) : (
                <select
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="">Select a package</option>
                  {/* TODO: Map over packages to create options */}
                </select>
              )}
            </div>

            {/* TODO: Phone number input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08012345678"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                required
              />
            </div>

            {/* TODO: Continue button */}
            <button
              type="button"
              onClick={() => setStep("confirm")}
              disabled={!packageId || !phone}
              className="w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
            >
              Continue
            </button>
          </>
        )}
      </div>
    );
  }

  // TODO: Render Step 3 - Confirm and pay
  if (step === "confirm" && cardInfo && selectedPackage) {
    return (
      <div className="space-y-6">
        <h2 className="text-lg font-semibold">Confirm Subscription</h2>

        {/* TODO: Subscription summary card */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          {/* TODO: Display provider, customer, smart card, package, amount */}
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
          </div>
        )}

        {/* TODO: Payment form with hidden fields */}
        <form action={formAction}>
          <input type="hidden" name="provider" value={provider} />
          <input type="hidden" name="smartCardNumber" value={smartCardNumber} />
          <input type="hidden" name="packageId" value={packageId} />
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="amount" value={selectedPackage.amount} />

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep("details")}
              className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition"
            >
              {isPending
                ? "Processing..."
                : `Pay ${formatCurrency(Number(selectedPackage.amount))}`}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return null;
}

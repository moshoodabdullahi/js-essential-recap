/**
 * DataForm Component - Starter Template
 *
 * TODO: Build a data purchase form with:
 * 1. Network selection
 * 2. Dynamic plan fetching based on selected network
 * 3. Phone number input
 * 4. Confirmation step
 */

"use client";

import { useState, useEffect } from "react";
import { useActionState } from "react";
import { type NetworkType, type DataPlan, type FormStep } from "../types/services";
import { purchaseDataAction } from "../actions/services";
import NetworkSelector from "./NetworkSelector";

/**
 * TODO: Define DataFormProps interface
 *
 * Properties:
 * - initialPlans: DataPlan[] (pre-fetched plans from server component)
 */
interface DataFormProps {
  // Your code here
}

/**
 * TODO: Implement formatCurrency helper
 */
const formatCurrency = (amount: number): string => {
  return `N${amount.toLocaleString()}`;
};

/**
 * TODO: Implement DataForm component
 *
 * Requirements:
 * 1. Manage form state with useState:
 *    - network: NetworkType (default to "mtn")
 *    - phone: string
 *    - planId: string
 *    - plans: DataPlan[] (starts with initialPlans)
 *    - loading: boolean (for plan fetching state)
 *    - step: FormStep
 *
 * 2. Use useEffect to fetch plans when network changes:
 *    - Set loading to true
 *    - Clear current planId
 *    - Fetch from `/api/services/data-plans?network=${network}`
 *    - Update plans state with response
 *    - Set loading to false
 *
 * 3. Create selectedPlan computed value:
 *    - Find the plan in plans array where p.id === planId
 *
 * 4. Form step should render:
 *    - NetworkSelector
 *    - Phone number input
 *    - Plan selector (show loading skeleton if loading)
 *    - Continue button
 *
 * 5. Confirm step should render:
 *    - Summary with network, phone, plan name, validity, and total
 *    - Hidden inputs for network, phone, planId, amount
 *    - Back and Pay buttons
 */
export default function DataForm({ initialPlans }: DataFormProps) {
  // TODO: Add state management
  const [network, setNetwork] = useState<NetworkType>("mtn");
  const [phone, setPhone] = useState("");
  const [planId, setPlanId] = useState("");
  const [plans, setPlans] = useState<DataPlan[]>(initialPlans);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<FormStep>("form");

  // TODO: Connect to server action
  const [state, formAction, isPending] = useActionState(purchaseDataAction, {
    success: false,
    message: "",
  });

  // TODO: Find selected plan
  const selectedPlan = plans.find((p) => p.id === planId);

  // TODO: Implement useEffect to fetch plans when network changes
  useEffect(() => {
    async function fetchPlans() {
      // Your code here
      // 1. Set loading to true
      // 2. Clear planId
      // 3. Fetch plans from API
      // 4. Update plans state
      // 5. Set loading to false
    }

    fetchPlans();
  }, [network]);

  // TODO: Implement handleSubmit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Your code here
  };

  // TODO: Implement confirm step UI
  if (step === "confirm" && selectedPlan) {
    return (
      <div className="space-y-6">
        <h2 className="text-lg font-semibold">Confirm Purchase</h2>

        {/* TODO: Add purchase summary */}
        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Network</span>
            <span className="font-medium uppercase">{network}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Phone Number</span>
            <span className="font-medium">{phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Data Plan</span>
            <span className="font-medium">{selectedPlan.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Validity</span>
            <span className="font-medium">{selectedPlan.validity}</span>
          </div>
          <div className="border-t pt-3 flex justify-between">
            <span className="font-semibold">Total</span>
            <span className="font-bold text-lg">
              {formatCurrency(Number(selectedPlan.amount))}
            </span>
          </div>
        </div>

        {/* Message display */}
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

        {/* TODO: Add form with hidden inputs */}
        <form action={formAction}>
          <input type="hidden" name="network" value={network} />
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="planId" value={planId} />
          <input type="hidden" name="amount" value={selectedPlan.amount} />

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
              {isPending
                ? "Processing..."
                : `Pay ${formatCurrency(Number(selectedPlan.amount))}`}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // TODO: Implement form step UI
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <NetworkSelector value={network} onChange={(n) => setNetwork(n)} />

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

      {/* TODO: Add plan selector with loading state */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Data Plan
        </label>
        {loading ? (
          // Loading skeleton
          <div className="h-12 bg-gray-100 animate-pulse rounded-lg" />
        ) : (
          // TODO: Add select dropdown for plans
          <select
            name="plan"
            value={planId}
            onChange={(e) => setPlanId(e.target.value)}
            required
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="">Select a data plan</option>
            {/* TODO: Map over plans to create options */}
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {/* TODO: Format option label */}
                {plan.name} ({plan.validity}) - {formatCurrency(Number(plan.amount))}
              </option>
            ))}
          </select>
        )}
      </div>

      <button
        type="submit"
        disabled={!network || !phone || !planId}
        className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Continue
      </button>
    </form>
  );
}

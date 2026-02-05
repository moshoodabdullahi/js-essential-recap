/**
 * Service Actions - Starter Template
 *
 * TODO: Implement server actions for electricity and cable TV payments.
 */

"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ElectricitySchema, CableSchema } from "../lib/validations";
import type { ElectricityFormState, CableFormState } from "../types/services";

/**
 * Mock session helper - in real app, use your auth library
 */
async function getSession() {
  // Simulated session for exercise purposes
  return {
    user: {
      id: "user-123",
      email: "user@example.com",
    },
  };
}

/**
 * Mock transaction processor - in real app, call your payment API
 */
async function processTransaction(data: {
  userId: string;
  type: string;
  amount: number;
  metadata: Record<string, unknown>;
}): Promise<{
  success: boolean;
  message: string;
  token?: string;
  transaction?: { id: string };
}> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate successful transaction with token for prepaid meters
  if (data.type === "electricity") {
    return {
      success: true,
      message: "Electricity payment successful",
      token: "1234-5678-9012-3456-7890", // Mock token
      transaction: { id: `TXN-${Date.now()}` },
    };
  }

  return {
    success: true,
    message: "Cable subscription successful",
    transaction: { id: `TXN-${Date.now()}` },
  };
}

/**
 * TODO: Implement purchaseElectricityAction
 *
 * This server action handles electricity bill payments.
 *
 * Steps:
 * 1. Get the user session (return error if not authenticated)
 * 2. Extract form data: disco, meterNumber, meterType, phone, amount, customerName
 * 3. Validate the data using ElectricitySchema
 * 4. If validation fails, return the first error message
 * 5. Process the transaction with the mock function
 * 6. Revalidate '/transactions' and '/wallet' paths
 * 7. Return success/failure state with token for prepaid meters
 *
 * @param prevState - Previous form state
 * @param formData - Form submission data
 * @returns Updated form state with success/message/token
 */
export async function purchaseElectricityAction(
  prevState: ElectricityFormState,
  formData: FormData
): Promise<ElectricityFormState> {
  // TODO: Implement this function
  // Your code here

  return { success: false, message: "Not implemented" };
}

/**
 * TODO: Implement purchaseCableAction
 *
 * This server action handles cable TV subscription payments.
 *
 * Steps:
 * 1. Get the user session (return error if not authenticated)
 * 2. Extract form data: provider, smartCardNumber, packageId, phone, amount
 * 3. Validate the data using CableSchema
 * 4. If validation fails, return the first error message
 * 5. Process the transaction with the mock function
 * 6. Revalidate '/transactions' and '/wallet' paths
 * 7. On success, redirect to transaction details page
 * 8. On failure, return error message
 *
 * @param prevState - Previous form state
 * @param formData - Form submission data
 * @returns Updated form state with success/message
 */
export async function purchaseCableAction(
  prevState: CableFormState,
  formData: FormData
): Promise<CableFormState> {
  // TODO: Implement this function
  // Your code here

  return { success: false, message: "Not implemented" };
}

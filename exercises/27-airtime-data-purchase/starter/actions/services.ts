/**
 * Service Actions - Starter Template
 *
 * TODO: Implement server actions for airtime and data purchases.
 * These actions validate input, simulate processing, and return results.
 */

"use server";

import { AirtimeSchema, DataSchema } from "../lib/validations";

/**
 * Action state interface for consistent response shape
 */
interface ActionState {
  success: boolean;
  message: string;
}

/**
 * TODO: Implement purchaseAirtimeAction
 *
 * This server action should:
 * 1. Extract form data (network, phone, amount)
 * 2. Parse and validate using AirtimeSchema.safeParse()
 * 3. If validation fails, return { success: false, message: error }
 * 4. Simulate processing delay: await new Promise(r => setTimeout(r, 1000))
 * 5. Return success message with transaction reference
 *
 * Note: Server Actions with useActionState must accept prevState as first param
 */
export async function purchaseAirtimeAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  // TODO: Extract data from formData
  const rawData = {
    network: formData.get("network") as string,
    phone: formData.get("phone") as string,
    amount: Number(formData.get("amount")),
  };

  // TODO: Validate with Zod schema
  const result = AirtimeSchema.safeParse(rawData);

  if (!result.success) {
    // TODO: Return first validation error
    return {
      success: false,
      message: "Validation failed", // Replace with actual error
    };
  }

  // TODO: Simulate processing
  // await new Promise((r) => setTimeout(r, 1000));

  // TODO: Return success response
  return {
    success: false,
    message: "Not implemented",
  };
}

/**
 * TODO: Implement purchaseDataAction
 *
 * This server action should:
 * 1. Extract form data (network, phone, planId, amount)
 * 2. Parse and validate using DataSchema.safeParse()
 * 3. If validation fails, return { success: false, message: error }
 * 4. Simulate processing delay
 * 5. Return success message with transaction reference
 */
export async function purchaseDataAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  // TODO: Extract data from formData
  const rawData = {
    network: formData.get("network") as string,
    phone: formData.get("phone") as string,
    planId: formData.get("planId") as string,
    amount: Number(formData.get("amount")),
  };

  // TODO: Validate with Zod schema
  const result = DataSchema.safeParse(rawData);

  if (!result.success) {
    // TODO: Return first validation error
    return {
      success: false,
      message: "Validation failed", // Replace with actual error
    };
  }

  // TODO: Simulate processing
  // await new Promise((r) => setTimeout(r, 1000));

  // TODO: Return success response
  return {
    success: false,
    message: "Not implemented",
  };
}

/**
 * Helper function to generate a transaction reference
 * (Provided for you)
 */
function generateReference(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `TXN-${timestamp}-${random}`.toUpperCase();
}

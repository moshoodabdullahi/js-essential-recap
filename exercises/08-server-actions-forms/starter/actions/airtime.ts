/**
 * Airtime Server Action - Starter Template
 *
 * TODO: Implement a Server Action for airtime purchase.
 * This action will be used with useActionState in the form component.
 */

"use server";

import { airtimeSchema } from "../lib/validations";

/**
 * Form state interface (provided for you)
 *
 * This is what the Server Action will return to the form.
 */
export interface AirtimeFormState {
  success: boolean;
  message: string;
  errors?: {
    network?: string[];
    phone?: string[];
    amount?: string[];
  };
  transaction?: {
    id: string;
    reference: string;
  };
}

/**
 * Initial state for the form (provided for you)
 */
export const initialAirtimeState: AirtimeFormState = {
  success: false,
  message: "",
};

/**
 * TODO: Implement the purchaseAirtime Server Action
 *
 * This function should:
 * 1. Accept prevState (AirtimeFormState) and formData (FormData) as parameters
 * 2. Extract network, phone, and amount from formData
 * 3. Parse and validate data using airtimeSchema.safeParse()
 * 4. If validation fails, return an error state with field errors
 * 5. Simulate a purchase (use setTimeout with Promise for delay)
 * 6. Return success state with a mock transaction reference
 *
 * Hints:
 * - Use formData.get("fieldName") to extract values
 * - Convert amount to number with Number()
 * - Use safeParse() to avoid throwing on validation errors
 * - result.error.flatten().fieldErrors gives you field-level errors
 * - Generate a mock reference like: `AIR-${Date.now()}`
 *
 * @param prevState - Previous form state
 * @param formData - Form data from submission
 * @returns Promise<AirtimeFormState>
 */
export async function purchaseAirtime(
  prevState: AirtimeFormState,
  formData: FormData
): Promise<AirtimeFormState> {
  // TODO: Extract form data
  // const network = ...
  // const phone = ...
  // const amount = ...

  // TODO: Create raw data object for validation
  // const rawData = { ... };

  // TODO: Validate with safeParse
  // const result = airtimeSchema.safeParse(rawData);

  // TODO: Handle validation errors
  // if (!result.success) {
  //   return { ... };
  // }

  // TODO: Simulate processing delay
  // await new Promise((resolve) => setTimeout(resolve, 1000));

  // TODO: Return success state with transaction details
  // return { ... };

  throw new Error("Not implemented");
}

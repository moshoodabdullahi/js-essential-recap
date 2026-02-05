/**
 * Electricity Server Action - Starter Template
 *
 * TODO: Implement a Server Action for electricity bill payment.
 * This follows the same pattern as the airtime action.
 */

"use server";

import { electricitySchema } from "../lib/validations";

/**
 * Form state interface (provided for you)
 */
export interface ElectricityFormState {
  success: boolean;
  message: string;
  errors?: {
    disco?: string[];
    meterNumber?: string[];
    meterType?: string[];
    amount?: string[];
  };
  transaction?: {
    id: string;
    reference: string;
    token?: string; // Prepaid meters receive a token
  };
}

/**
 * Initial state for the form (provided for you)
 */
export const initialElectricityState: ElectricityFormState = {
  success: false,
  message: "",
};

/**
 * TODO: Implement the payElectricity Server Action
 *
 * This function should:
 * 1. Accept prevState and formData as parameters
 * 2. Extract disco, meterNumber, meterType, and amount from formData
 * 3. Validate using electricitySchema.safeParse()
 * 4. If validation fails, return error state with field errors
 * 5. Simulate payment processing
 * 6. For prepaid meters, include a mock token in the response
 * 7. Return success state with transaction details
 *
 * Hints:
 * - Generate a mock reference like: `ELEC-${Date.now()}`
 * - Generate a mock token for prepaid: `${Math.random().toString().slice(2, 22)}`
 * - Check if meterType === "prepaid" to include token
 *
 * @param prevState - Previous form state
 * @param formData - Form data from submission
 * @returns Promise<ElectricityFormState>
 */
export async function payElectricity(
  prevState: ElectricityFormState,
  formData: FormData
): Promise<ElectricityFormState> {
  // TODO: Extract form data

  // TODO: Create raw data object for validation

  // TODO: Validate with safeParse

  // TODO: Handle validation errors

  // TODO: Simulate processing delay

  // TODO: Return success state (include token for prepaid)

  throw new Error("Not implemented");
}

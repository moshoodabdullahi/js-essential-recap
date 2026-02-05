"use server";

/**
 * User Profile Server Action - Starter Template
 *
 * TODO: Implement the updateProfile Server Action
 *
 * Requirements:
 * 1. Define a Zod schema for profile validation
 * 2. Accept prevState and formData parameters
 * 3. Validate the form data using Zod
 * 4. Return success/error state
 *
 * Validation rules:
 * - name: at least 2 characters
 * - email: valid email format
 * - phone: Nigerian phone number format (0[789][01]xxxxxxxx)
 */

import { z } from "zod";

/**
 * TODO: Define the ProfileSchema using Zod
 *
 * const ProfileSchema = z.object({
 *   name: z.string().min(2, "Name must be at least 2 characters"),
 *   email: z.string().email("Invalid email address"),
 *   phone: z.string().regex(/^0[789][01]\d{8}$/, "Invalid phone number"),
 * });
 */

// State type for the form
interface FormState {
  success: boolean;
  message: string;
}

/**
 * TODO: Implement the updateProfile Server Action
 *
 * Steps:
 * 1. Extract form data (name, email, phone) from formData
 * 2. Validate using ProfileSchema.safeParse()
 * 3. If validation fails, return error message
 * 4. If validation succeeds, return success message
 *
 * Note: In a real app, you would also:
 * - Check user authentication
 * - Update the database
 * - Revalidate the page cache
 */
export async function updateProfile(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  // TODO: Implement this function

  // Extract form data
  const rawData = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
  };

  console.log("Updating profile with:", rawData);

  // TODO: Validate with Zod schema
  // const result = ProfileSchema.safeParse(rawData);

  // TODO: Handle validation errors
  // if (!result.success) {
  //   return {
  //     success: false,
  //     message: result.error.errors[0].message,
  //   };
  // }

  // TODO: Simulate database update (add delay for realism)
  // await new Promise((resolve) => setTimeout(resolve, 1000));

  // Placeholder return - replace with proper implementation
  return {
    success: false,
    message: "Not implemented yet",
  };
}

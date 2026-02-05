"use server";

/**
 * Server Action: Create Beneficiary
 *
 * This server action creates a new beneficiary for the authenticated user.
 * Server actions run on the server and can be called directly from client components.
 */

import type {
  Beneficiary,
  CreateBeneficiaryInput,
  ActionResult,
} from "../lib/types";

// Mock Supabase server client creator for exercise purposes
async function createClient() {
  return {
    from: (table: string) => ({
      insert: (data: unknown) => ({
        select: () => ({
          single: async () => ({ data: null, error: null }),
        }),
      }),
    }),
    auth: {
      getUser: async () => ({
        data: { user: { id: "mock-user-id" } },
        error: null,
      }),
    },
  };
}

// Mock revalidatePath for exercise purposes
function revalidatePath(path: string) {
  // In real implementation: import { revalidatePath } from 'next/cache'
  console.log(`Revalidating path: ${path}`);
}

/**
 * TODO: Implement createBeneficiary server action
 *
 * Creates a new beneficiary for the current user.
 *
 * Steps:
 * 1. Create the Supabase client using await createClient()
 * 2. Get the current user using supabase.auth.getUser()
 * 3. If no user, return error: "Not authenticated"
 * 4. Insert into 'beneficiaries' table with:
 *    - All fields from input
 *    - user_id from authenticated user
 * 5. Use .select().single() to get the created record
 * 6. If error, return { success: false, error: error.message }
 * 7. Call revalidatePath('/dashboard/beneficiaries') to refresh cache
 * 8. Return { success: true, data: beneficiary }
 *
 * @param input - The beneficiary data to create
 * @returns Promise<ActionResult<Beneficiary>>
 */
export async function createBeneficiary(
  input: CreateBeneficiaryInput
): Promise<ActionResult<Beneficiary>> {
  // TODO: Implement this server action

  // Step 1: Create Supabase client
  // Hint: const supabase = await createClient()

  // Step 2: Get authenticated user
  // Hint: const { data: { user }, error: authError } = await supabase.auth.getUser()

  // Step 3: Check if user exists
  // Hint: if (!user) return { success: false, error: "Not authenticated" }

  // Step 4-5: Insert beneficiary with user_id
  // Hint: const { data, error } = await supabase
  //   .from('beneficiaries')
  //   .insert({ ...input, user_id: user.id })
  //   .select()
  //   .single()

  // Step 6: Handle errors
  // Hint: if (error) return { success: false, error: error.message }

  // Step 7: Revalidate cache
  // Hint: revalidatePath('/dashboard/beneficiaries')

  // Step 8: Return success
  // Hint: return { success: true, data }

  return {
    success: false,
    error: "Not implemented",
  };
}

/**
 * TODO: Implement deleteBeneficiary server action
 *
 * Deletes a beneficiary by ID.
 *
 * Steps:
 * 1. Create Supabase client
 * 2. Get current user
 * 3. Delete from 'beneficiaries' where id matches AND user_id matches
 *    (This ensures users can only delete their own beneficiaries)
 * 4. Handle errors
 * 5. Revalidate path
 * 6. Return success result
 *
 * @param beneficiaryId - The ID of the beneficiary to delete
 * @returns Promise<ActionResult<{ deleted: boolean }>>
 */
export async function deleteBeneficiary(
  beneficiaryId: string
): Promise<ActionResult<{ deleted: boolean }>> {
  // TODO: Implement this server action

  return {
    success: false,
    error: "Not implemented",
  };
}

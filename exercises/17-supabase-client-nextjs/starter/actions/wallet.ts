"use server";

/**
 * Server Action: Update Wallet Balance
 *
 * This server action handles wallet balance updates (credit/debit).
 * It includes validation to prevent negative balances.
 */

import type { Wallet, UpdateWalletInput, ActionResult } from "../lib/types";

// Mock Supabase server client creator for exercise purposes
async function createClient() {
  return {
    from: (table: string) => ({
      select: (columns?: string) => ({
        eq: (column: string, value: unknown) => ({
          single: async () => ({ data: null, error: null }),
        }),
      }),
      update: (data: unknown) => ({
        eq: (column: string, value: unknown) => ({
          select: () => ({
            single: async () => ({ data: null, error: null }),
          }),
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
  console.log(`Revalidating path: ${path}`);
}

/**
 * TODO: Implement updateWalletBalance server action
 *
 * Updates a wallet's balance (credit or debit).
 *
 * Steps:
 * 1. Create the Supabase client
 * 2. Get the current user
 * 3. If no user, return error: "Not authenticated"
 * 4. Validate input:
 *    - amount must be > 0
 *    - type must be 'credit' or 'debit'
 * 5. Fetch current wallet balance:
 *    - Query 'wallets' table
 *    - Filter by wallet_id
 *    - Use .single()
 * 6. If wallet not found, return error
 * 7. Calculate new balance:
 *    - If type is 'credit': newBalance = currentBalance + amount
 *    - If type is 'debit': newBalance = currentBalance - amount
 * 8. Validate new balance:
 *    - If newBalance < 0, return error: "Insufficient balance"
 * 9. Update the wallet:
 *    - Update 'wallets' table
 *    - Set balance to newBalance
 *    - Filter by wallet_id
 *    - Return updated wallet with .select().single()
 * 10. Handle errors
 * 11. Revalidate '/dashboard' path
 * 12. Return success with updated wallet
 *
 * @param input - The wallet update data
 * @returns Promise<ActionResult<Wallet>>
 */
export async function updateWalletBalance(
  input: UpdateWalletInput
): Promise<ActionResult<Wallet>> {
  // TODO: Implement this server action

  // Step 1: Create Supabase client
  // Hint: const supabase = await createClient()

  // Step 2-3: Get and verify user
  // Hint: const { data: { user } } = await supabase.auth.getUser()
  // Hint: if (!user) return { success: false, error: "Not authenticated" }

  // Step 4: Validate input
  // Hint: if (input.amount <= 0) return { success: false, error: "Amount must be positive" }

  // Step 5-6: Fetch current wallet
  // Hint: const { data: wallet, error: fetchError } = await supabase
  //   .from('wallets')
  //   .select('balance')
  //   .eq('id', input.wallet_id)
  //   .single()

  // Step 7: Calculate new balance
  // Hint: const newBalance = input.type === 'credit'
  //   ? wallet.balance + input.amount
  //   : wallet.balance - input.amount

  // Step 8: Check for insufficient balance
  // Hint: if (newBalance < 0) return { success: false, error: "Insufficient balance" }

  // Step 9-10: Update wallet
  // Hint: const { data, error } = await supabase
  //   .from('wallets')
  //   .update({ balance: newBalance })
  //   .eq('id', input.wallet_id)
  //   .select()
  //   .single()

  // Step 11: Revalidate cache
  // Hint: revalidatePath('/dashboard')

  // Step 12: Return success
  // Hint: return { success: true, data }

  return {
    success: false,
    error: "Not implemented",
  };
}

/**
 * TODO: Implement createTransaction server action
 *
 * Creates a new transaction and updates wallet balance atomically.
 *
 * For this exercise, we'll implement a simplified version.
 * In production, you would use a database transaction or RPC function.
 *
 * Steps:
 * 1. Create Supabase client and get user
 * 2. Validate input (amount > 0)
 * 3. For debit transactions, check sufficient balance
 * 4. Update wallet balance using updateWalletBalance
 * 5. Create transaction record in 'transactions' table
 * 6. Return the created transaction
 *
 * @param data - Transaction data
 * @returns Promise<ActionResult<Transaction>>
 */
export async function createTransaction(data: {
  wallet_id: string;
  amount: number;
  type: "credit" | "debit";
  description?: string;
}): Promise<ActionResult<{ id: string; amount: number; type: string }>> {
  // TODO: Implement this server action
  // This is a bonus/stretch goal

  return {
    success: false,
    error: "Not implemented",
  };
}

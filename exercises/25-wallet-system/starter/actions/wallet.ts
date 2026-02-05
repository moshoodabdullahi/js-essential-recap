/**
 * Wallet Actions - Starter Template
 *
 * TODO: Implement server actions for wallet operations.
 * These actions handle funding, crediting, and debiting the wallet.
 */

"use server";

import { z } from "zod";
import type { ActionState, WalletTransaction } from "../types/wallet";
import { mockWallet, mockTransactions } from "../lib/wallet";

/**
 * TODO: Create a Zod schema for funding validation
 *
 * Requirements:
 * - amount: number, minimum 100 with message "Minimum amount is 100"
 *          maximum 1000000 with message "Maximum amount is 1,000,000"
 */
const FundingSchema = z.object({
  // Your code here
  amount: z.number(),
});

/**
 * TODO: Create a Zod schema for withdrawal validation
 *
 * Requirements:
 * - amount: number, minimum 500 with message "Minimum withdrawal is 500"
 *          maximum 500000 with message "Maximum withdrawal is 500,000"
 * - bankCode: string, minimum 3 characters
 * - accountNumber: string, exactly 10 digits with message "Account number must be 10 digits"
 */
const WithdrawalSchema = z.object({
  // Your code here
  amount: z.number(),
  bankCode: z.string(),
  accountNumber: z.string(),
});

// Mock state for simulating wallet operations
let walletBalance = mockWallet.balance;
const transactions = [...mockTransactions];

/**
 * TODO: Implement initiateFunding server action
 *
 * This action validates the funding amount and creates a payment reference.
 * In a real app, this would integrate with a payment gateway.
 *
 * @param prevState - Previous action state (for useActionState)
 * @param formData - Form data containing the amount
 * @returns Promise<ActionState<{ reference: string; amount: number }>>
 *
 * Steps:
 * 1. Extract amount from formData and convert to number
 * 2. Validate using FundingSchema.safeParse
 * 3. If validation fails, return { success: false, message: error message }
 * 4. Generate a unique reference: `fund_${Date.now()}_${random string}`
 * 5. Return { success: true, message: "Funding initiated", data: { reference, amount } }
 */
export async function initiateFunding(
  prevState: ActionState<{ reference: string; amount: number }>,
  formData: FormData
): Promise<ActionState<{ reference: string; amount: number }>> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Your code here
  throw new Error("Not implemented");
}

/**
 * TODO: Implement creditWallet function
 *
 * Credits the wallet and creates a transaction record.
 *
 * @param amount - Amount to credit
 * @param reference - Unique transaction reference
 * @param description - Transaction description
 * @param category - Transaction category (default: "funding")
 * @returns Promise<WalletTransaction> - The created transaction
 *
 * Steps:
 * 1. Store current balance as balance_before
 * 2. Calculate new balance (add amount)
 * 3. Update walletBalance
 * 4. Create a new WalletTransaction object with:
 *    - Unique id: `tx_${Date.now()}`
 *    - type: "credit"
 *    - All other required fields
 * 5. Add transaction to the beginning of transactions array
 * 6. Return the new transaction
 */
export async function creditWallet(
  amount: number,
  reference: string,
  description: string,
  category: "funding" | "refund" = "funding"
): Promise<WalletTransaction> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  // Your code here
  throw new Error("Not implemented");
}

/**
 * TODO: Implement debitWallet function
 *
 * Debits the wallet and creates a transaction record.
 *
 * @param amount - Amount to debit
 * @param reference - Unique transaction reference
 * @param description - Transaction description
 * @param category - Transaction category (default: "purchase")
 * @returns Promise<WalletTransaction> - The created transaction
 * @throws Error if insufficient balance
 *
 * Steps:
 * 1. Check if walletBalance >= amount, throw Error("Insufficient balance") if not
 * 2. Store current balance as balance_before
 * 3. Calculate new balance (subtract amount)
 * 4. Update walletBalance
 * 5. Create a new WalletTransaction object with:
 *    - Unique id: `tx_${Date.now()}`
 *    - type: "debit"
 *    - All other required fields
 * 6. Add transaction to the beginning of transactions array
 * 7. Return the new transaction
 */
export async function debitWallet(
  amount: number,
  reference: string,
  description: string,
  category: "purchase" | "withdrawal" = "purchase"
): Promise<WalletTransaction> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  // Your code here
  throw new Error("Not implemented");
}

/**
 * TODO: Implement initiateWithdrawal server action
 *
 * Validates withdrawal request and processes the withdrawal.
 *
 * @param prevState - Previous action state
 * @param formData - Form data containing amount, bankCode, accountNumber
 * @returns Promise<ActionState<{ reference: string; amount: number }>>
 *
 * Steps:
 * 1. Extract fields from formData
 * 2. Validate using WithdrawalSchema.safeParse
 * 3. If validation fails, return error state
 * 4. Check if wallet has sufficient balance
 * 5. Call debitWallet with category "withdrawal"
 * 6. Return success state with reference
 */
export async function initiateWithdrawal(
  prevState: ActionState<{ reference: string; amount: number }>,
  formData: FormData
): Promise<ActionState<{ reference: string; amount: number }>> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Your code here
  throw new Error("Not implemented");
}

// Helper to get current wallet balance (for testing)
export function getWalletBalance(): number {
  return walletBalance;
}

// Helper to reset state (for testing)
export function resetWalletState(): void {
  walletBalance = mockWallet.balance;
  transactions.length = 0;
  transactions.push(...mockTransactions);
}

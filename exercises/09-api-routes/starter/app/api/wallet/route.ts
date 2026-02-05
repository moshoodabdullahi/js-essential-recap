/**
 * Wallet API Route - Starter Template
 *
 * TODO: Implement GET handler to return wallet balance
 *
 * GET /api/wallet
 * - Check if user is authenticated (use mock getSession)
 * - Return wallet balance
 *
 * Response format:
 * { success: true, data: { id, userId, balance, currency } }
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  unauthorizedResponse,
} from "../../../lib/api-helpers";
import type { Wallet } from "../../../types/api";

// Mock session function - in real app, this would verify JWT/session
async function getSession(): Promise<{ userId: string } | null> {
  // Simulate authenticated user
  return { userId: "user_123" };
}

// Mock wallet data - in real app, this would come from database
const mockWallet: Wallet = {
  id: "wallet_123",
  userId: "user_123",
  balance: 5000,
  currency: "NGN",
};

/**
 * TODO: Implement GET handler
 *
 * Steps:
 * 1. Get session using await getSession()
 * 2. If no session, return unauthorizedResponse()
 * 3. Return successResponse with wallet data
 */
export async function GET(request: NextRequest) {
  // Your code here
  throw new Error("Not implemented");
}

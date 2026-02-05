/**
 * Transactions API Route - Starter Template
 *
 * TODO: Implement GET and POST handlers for transactions
 *
 * GET /api/transactions
 * - Support query params: type, status, page, limit
 * - Return paginated transaction list
 *
 * POST /api/transactions
 * - Validate request body
 * - Create new transaction
 * - Return created transaction
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  validationError,
  unauthorizedResponse,
  paginatedResponse,
} from "../../../lib/api-helpers";
import {
  CreateTransactionSchema,
  TransactionFiltersSchema,
} from "../../../lib/validations";
import type { Transaction, TransactionType, TransactionStatus } from "../../../types/api";

// Mock session function
async function getSession(): Promise<{ userId: string } | null> {
  return { userId: "user_123" };
}

// Mock transactions data
const mockTransactions: Transaction[] = [
  {
    id: "tx_001",
    userId: "user_123",
    type: "airtime",
    amount: 500,
    status: "completed",
    reference: "REF001",
    description: "MTN Airtime",
    createdAt: "2025-01-15T10:30:00Z",
  },
  {
    id: "tx_002",
    userId: "user_123",
    type: "data",
    amount: 1000,
    status: "completed",
    reference: "REF002",
    description: "Airtel 1GB Data",
    createdAt: "2025-01-14T15:45:00Z",
  },
  {
    id: "tx_003",
    userId: "user_123",
    type: "electricity",
    amount: 5000,
    status: "pending",
    reference: "REF003",
    description: "IKEDC Prepaid",
    createdAt: "2025-01-13T09:00:00Z",
  },
  {
    id: "tx_004",
    userId: "user_123",
    type: "cable",
    amount: 3500,
    status: "failed",
    reference: "REF004",
    description: "DSTV Subscription",
    createdAt: "2025-01-12T18:20:00Z",
  },
];

/**
 * TODO: Implement GET handler
 *
 * Steps:
 * 1. Check authentication
 * 2. Get query params using request.nextUrl.searchParams
 * 3. Extract type, status, page, limit from searchParams
 * 4. Validate with TransactionFiltersSchema.safeParse()
 * 5. Filter transactions by type and status if provided
 * 6. Implement pagination: slice the array based on page and limit
 * 7. Return paginatedResponse with filtered data
 *
 * Query params are strings, so create an object:
 * { type: searchParams.get('type'), status: searchParams.get('status'), ... }
 */
export async function GET(request: NextRequest) {
  // Your code here
  throw new Error("Not implemented");
}

/**
 * TODO: Implement POST handler
 *
 * Steps:
 * 1. Check authentication
 * 2. Parse request body
 * 3. Validate with CreateTransactionSchema.safeParse()
 * 4. Create new transaction object with:
 *    - Auto-generated id (use `tx_${Date.now()}`)
 *    - Auto-generated reference (use `REF${Date.now()}`)
 *    - Status: 'pending'
 *    - Current timestamp for createdAt
 * 5. Return successResponse with created transaction (status 201)
 */
export async function POST(request: NextRequest) {
  // Your code here
  throw new Error("Not implemented");
}

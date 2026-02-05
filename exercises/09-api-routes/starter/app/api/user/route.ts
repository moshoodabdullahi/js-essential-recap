/**
 * User Profile API Route - Starter Template
 *
 * TODO: Implement GET and PATCH handlers for user profile
 *
 * GET /api/user
 * - Return authenticated user's profile
 *
 * PATCH /api/user
 * - Update user profile fields
 * - Validate request body
 * - Return updated profile
 */

import { NextRequest } from "next/server";
import {
  successResponse,
  errorResponse,
  validationError,
  unauthorizedResponse,
} from "../../../lib/api-helpers";
import { UpdateUserSchema } from "../../../lib/validations";
import type { User } from "../../../types/api";

// Mock session function
async function getSession(): Promise<{ userId: string } | null> {
  return { userId: "user_123" };
}

// Mock user data - mutable for demo
let mockUser: User = {
  id: "user_123",
  email: "john@example.com",
  fullName: "John Doe",
  phone: "08012345678",
  createdAt: "2025-01-01T00:00:00Z",
};

/**
 * TODO: Implement GET handler
 *
 * Steps:
 * 1. Check authentication
 * 2. Return user profile data
 */
export async function GET(request: NextRequest) {
  // Your code here
  throw new Error("Not implemented");
}

/**
 * TODO: Implement PATCH handler
 *
 * Steps:
 * 1. Check authentication
 * 2. Parse request body
 * 3. Validate with UpdateUserSchema.safeParse()
 * 4. If no valid fields provided, return error "No valid fields to update"
 * 5. Update mockUser with provided fields (use spread operator)
 * 6. Return successResponse with updated user
 *
 * Hint: Check if result.data has any keys with Object.keys(result.data).length
 */
export async function PATCH(request: NextRequest) {
  // Your code here
  throw new Error("Not implemented");
}

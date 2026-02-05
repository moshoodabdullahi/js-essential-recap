/**
 * Airtime Networks API Route - Starter Template
 *
 * TODO: Implement GET handler to return available airtime networks
 *
 * GET /api/services/airtime
 * - Return list of available networks for airtime purchase
 * - This is a public endpoint (no auth required)
 *
 * Response format:
 * { success: true, data: Network[] }
 */

import { NextRequest } from "next/server";
import { successResponse } from "../../../../lib/api-helpers";
import type { Network } from "../../../../types/api";

// Mock networks data
const networks: Network[] = [
  {
    id: "net_mtn",
    name: "MTN",
    code: "mtn",
    logoUrl: "/images/networks/mtn.png",
    minAmount: 50,
    maxAmount: 50000,
  },
  {
    id: "net_airtel",
    name: "Airtel",
    code: "airtel",
    logoUrl: "/images/networks/airtel.png",
    minAmount: 50,
    maxAmount: 50000,
  },
  {
    id: "net_glo",
    name: "Glo",
    code: "glo",
    logoUrl: "/images/networks/glo.png",
    minAmount: 50,
    maxAmount: 50000,
  },
  {
    id: "net_9mobile",
    name: "9mobile",
    code: "9mobile",
    logoUrl: "/images/networks/9mobile.png",
    minAmount: 50,
    maxAmount: 50000,
  },
];

/**
 * TODO: Implement GET handler
 *
 * This is simpler than the other endpoints because:
 * - No authentication required (public data)
 * - No validation needed (no input)
 *
 * Just return successResponse with the networks array
 */
export async function GET(request: NextRequest) {
  // Your code here
  throw new Error("Not implemented");
}

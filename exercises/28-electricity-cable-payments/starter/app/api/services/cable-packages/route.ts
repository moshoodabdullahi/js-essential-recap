/**
 * Cable Packages API Route - Starter Template
 *
 * TODO: Implement an API route to fetch cable TV packages for a provider.
 */

import { NextRequest, NextResponse } from "next/server";

/**
 * Mock session helper - in real app, use your auth library
 */
async function getSession() {
  return {
    user: {
      id: "user-123",
      email: "user@example.com",
    },
  };
}

/**
 * Mock cable packages data - in real app, fetch from your payment API
 */
const cablePackages: Record<
  string,
  Array<{ id: string; name: string; amount: string }>
> = {
  dstv: [
    { id: "dstv-padi", name: "DStv Padi", amount: "2500" },
    { id: "dstv-yanga", name: "DStv Yanga", amount: "3500" },
    { id: "dstv-confam", name: "DStv Confam", amount: "6200" },
    { id: "dstv-compact", name: "DStv Compact", amount: "10500" },
    { id: "dstv-compact-plus", name: "DStv Compact Plus", amount: "16600" },
    { id: "dstv-premium", name: "DStv Premium", amount: "24500" },
  ],
  gotv: [
    { id: "gotv-smallie", name: "GOtv Smallie", amount: "1100" },
    { id: "gotv-jinja", name: "GOtv Jinja", amount: "2250" },
    { id: "gotv-jolli", name: "GOtv Jolli", amount: "3300" },
    { id: "gotv-max", name: "GOtv Max", amount: "4850" },
    { id: "gotv-supa", name: "GOtv Supa", amount: "6400" },
  ],
  startimes: [
    { id: "startimes-nova", name: "StarTimes Nova", amount: "1200" },
    { id: "startimes-basic", name: "StarTimes Basic", amount: "1850" },
    { id: "startimes-smart", name: "StarTimes Smart", amount: "2600" },
    { id: "startimes-classic", name: "StarTimes Classic", amount: "2750" },
    { id: "startimes-super", name: "StarTimes Super", amount: "4900" },
  ],
};

/**
 * TODO: Implement GET handler for fetching cable packages
 *
 * Steps:
 * 1. Check user session (return 401 if not authenticated)
 * 2. Get the 'provider' query parameter from the URL
 * 3. Validate provider is provided (return 400 if missing)
 * 4. Get packages for the provider from mock data
 * 5. Return the packages array
 *
 * Query Parameters:
 * - provider: string (required) - 'dstv', 'gotv', or 'startimes'
 *
 * Response formats:
 * - Success (200): { packages: [...] }
 * - Unauthorized (401): { error: "Unauthorized" }
 * - Bad Request (400): { error: "Provider required" }
 * - Not Found (404): { error: "Provider not found" }
 */
export async function GET(request: NextRequest) {
  // TODO: Implement this function

  // Step 1: Check session
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Step 2: Get provider from query params
  const { searchParams } = new URL(request.url);
  const provider = searchParams.get("provider");

  // TODO: Continue implementation
  // Your code here

  return NextResponse.json(
    { error: "Not implemented" },
    { status: 501 }
  );
}

/**
 * Supabase Middleware Utilities - Starter Template
 *
 * TODO: Create utilities for refreshing Supabase sessions in middleware.
 * This ensures authentication tokens are refreshed on each request.
 *
 * Usage:
 * - Called from middleware.ts in the project root
 * - Runs on every matching request
 * - Refreshes expired sessions automatically
 */

// TODO: Import createServerClient from @supabase/ssr
// Your import here

// TODO: Import NextResponse and NextRequest types from next/server
// Your import here

// TODO: Import your environment utility functions
// Your import here

/**
 * TODO: Implement updateSession function
 *
 * Refreshes the Supabase session on each request.
 * This function should be called from the root middleware.
 *
 * Steps:
 * 1. Create an initial NextResponse using NextResponse.next({ request })
 * 2. Get the Supabase URL and anon key
 * 3. Create a server client with cookie handlers that:
 *    - getAll(): Gets cookies from request.cookies
 *    - setAll(cookiesToSet): Sets cookies on both request and response
 * 4. Call supabase.auth.getUser() to refresh the session
 * 5. Return the response with updated cookies
 *
 * IMPORTANT: Do not add code between createServerClient and getUser()
 * as this could introduce security vulnerabilities.
 *
 * @param request - The incoming Next.js request
 * @returns NextResponse with refreshed session cookies
 */
export async function updateSession(request: NextRequest) {
  // Your code here
}

/**
 * Supabase Server Client - Starter Template
 *
 * TODO: Create a Supabase client for use in Server Components and Server Actions.
 * This client accesses cookies from the request to maintain authentication state.
 *
 * Usage:
 * - Server Components
 * - Server Actions
 * - API Route Handlers
 */

// TODO: Import createServerClient from @supabase/ssr
// Your import here

// TODO: Import cookies from next/headers
// Your import here

// TODO: Import your environment utility functions
// Your import here

/**
 * TODO: Implement createClient function
 *
 * Creates a Supabase client for server-side usage.
 * Uses createServerClient from @supabase/ssr with cookie handling.
 *
 * Steps:
 * 1. Get the cookie store using await cookies()
 * 2. Get the Supabase URL and anon key
 * 3. Create the server client with cookie handlers:
 *    - getAll(): Returns all cookies from the cookie store
 *    - setAll(cookiesToSet): Sets cookies (wrap in try/catch for Server Components)
 *
 * Note: Setting cookies in Server Components will throw an error.
 * The try/catch in setAll handles this case gracefully.
 *
 * @returns Promise<SupabaseClient>
 */
export async function createClient() {
  // Your code here
}

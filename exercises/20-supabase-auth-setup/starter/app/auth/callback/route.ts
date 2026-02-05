/**
 * Auth Callback Route Handler - Starter Template
 *
 * This route handles OAuth and email confirmation callbacks from Supabase.
 * When a user confirms their email or completes OAuth, they are redirected here.
 *
 * TODO: Implement the GET handler that:
 * 1. Extracts the authorization code from the URL
 * 2. Exchanges the code for a session
 * 3. Redirects to the appropriate page
 */

import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // TODO: Extract the URL and search params from the request
  // Hint: Use new URL(request.url) to parse the URL
  // Extract 'code' and 'next' (default to '/dashboard') from searchParams

  // TODO: If there's a code, create a Supabase client and exchange the code
  // Hint: Use await createClient() to get the Supabase client
  // Then call supabase.auth.exchangeCodeForSession(code)

  // TODO: If the exchange was successful (no error), redirect the user
  // In development, redirect to: `${origin}${next}`
  // Check process.env.NODE_ENV === 'development' for local environment
  // For production with forwarded host, use: `https://${forwardedHost}${next}`
  // Otherwise use: `${origin}${next}`
  // Hint: Get forwarded host from request.headers.get('x-forwarded-host')

  // TODO: If there was an error or no code, redirect to an error page
  // Redirect to: `${origin}/auth/auth-code-error`

  // Replace this with your implementation
  return NextResponse.redirect(new URL("/", request.url));
}

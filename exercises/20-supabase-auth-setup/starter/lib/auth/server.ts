/**
 * Server-Side Auth Utilities - Starter Template
 *
 * These utility functions provide a clean API for common auth operations.
 * They are used in Server Components and Server Actions.
 *
 * TODO: Implement the following functions:
 * - getUser(): Get the current authenticated user
 * - requireAuth(): Require authentication or redirect to login
 * - getUserProfile(): Get the user's profile from the database
 */

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

/**
 * TODO: Implement getUser()
 *
 * This function retrieves the current authenticated user.
 *
 * Steps:
 * 1. Create a Supabase client using await createClient()
 * 2. Call supabase.auth.getUser() to get the user
 * 3. Return an object with { user, error }
 *
 * @returns {Promise<{ user: User | null, error: AuthError | null }>}
 */
export async function getUser() {
  // Your implementation here
  return { user: null, error: null };
}

/**
 * TODO: Implement requireAuth()
 *
 * This function ensures a user is authenticated.
 * If not authenticated, redirect to the login page.
 *
 * Steps:
 * 1. Call getUser() to get the current user
 * 2. If there's an error OR no user, redirect to '/login'
 * 3. Return the user if authenticated
 *
 * @returns {Promise<User>} The authenticated user
 * @throws Redirects to /login if not authenticated
 */
export async function requireAuth() {
  // Your implementation here
  // Hint: Use redirect('/login') from next/navigation
  return null as never;
}

/**
 * TODO: Implement getUserProfile()
 *
 * This function retrieves the user's profile from the database.
 *
 * Steps:
 * 1. Create a Supabase client
 * 2. Get the current user with supabase.auth.getUser()
 * 3. If no user, return null
 * 4. Query the 'users' table where 'auth_id' equals user.id
 * 5. Return the profile or null
 *
 * @returns {Promise<UserProfile | null>} The user's profile or null
 */
export async function getUserProfile() {
  // Your implementation here
  return null;
}

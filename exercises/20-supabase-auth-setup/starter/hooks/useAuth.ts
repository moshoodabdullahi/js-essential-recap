/**
 * Client-Side Auth Hook - Starter Template
 *
 * This hook provides auth state to client components.
 * It initializes with the current session and subscribes to auth state changes.
 *
 * TODO: Implement the useAuth hook that:
 * 1. Manages user state and loading state
 * 2. Gets the initial user on mount
 * 3. Subscribes to auth state changes
 * 4. Cleans up the subscription on unmount
 */

"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

/**
 * TODO: Implement the useAuth hook
 *
 * Steps:
 * 1. Create state for 'user' (User | null, initial: null)
 * 2. Create state for 'loading' (boolean, initial: true)
 * 3. Create the Supabase client using createClient()
 *
 * 4. In a useEffect:
 *    a. Create an async function to get the initial user
 *       - Call supabase.auth.getUser()
 *       - Set the user state with the result
 *       - Set loading to false
 *
 *    b. Call the async function
 *
 *    c. Subscribe to auth state changes:
 *       - Call supabase.auth.onAuthStateChange()
 *       - The callback receives (event, session)
 *       - Set user to session?.user ?? null
 *       - Set loading to false
 *
 *    d. Return a cleanup function that unsubscribes
 *       - Call subscription.unsubscribe()
 *
 * 5. Return { user, loading }
 *
 * @returns {{ user: User | null, loading: boolean }}
 */
export function useAuth() {
  // TODO: Create state for user and loading
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // TODO: Create the Supabase client

  // TODO: Use useEffect to handle auth state

  // TODO: Return user and loading state
  return { user, loading };
}

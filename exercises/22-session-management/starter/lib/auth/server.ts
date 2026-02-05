/**
 * Server-Side Auth Helpers - Starter Template
 *
 * TODO: Implement server-side authentication helpers for protected routes.
 * These functions will be used in Server Components and Server Actions.
 */

import { cache } from "react";
import { redirect } from "next/navigation";
// Note: In a real app, you would import from "@/lib/supabase/server"
// For this exercise, we'll use mock implementations

/**
 * Mock Supabase client type (provided for you)
 */
interface MockSupabaseClient {
  auth: {
    getUser: () => Promise<{
      data: { user: User | null };
      error: Error | null;
    }>;
  };
  from: (table: string) => {
    select: (columns: string) => {
      eq: (column: string, value: string) => {
        single: () => Promise<{ data: UserProfile | null; error: Error | null }>;
      };
    };
  };
}

/**
 * User type from Supabase Auth (provided for you)
 */
export interface User {
  id: string;
  email?: string;
  phone?: string;
  created_at: string;
}

/**
 * User profile from database (provided for you)
 */
export interface UserProfile {
  id: string;
  auth_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
  is_onboarded: boolean;
  role: "user" | "admin" | "super_admin";
  wallets?: Wallet[];
}

/**
 * Wallet type (provided for you)
 */
export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  currency: string;
}

/**
 * Mock createClient function (provided for you)
 * In a real app, this would be imported from your Supabase client setup
 */
export async function createClient(): Promise<MockSupabaseClient> {
  // This is a mock - in real app, use actual Supabase client
  return {
    auth: {
      getUser: async () => ({ data: { user: null }, error: null }),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({ data: null, error: null }),
        }),
      }),
    }),
  };
}

/**
 * TODO: Implement getUser function
 *
 * This function should:
 * 1. Be wrapped with React's cache() for request deduplication
 * 2. Create a Supabase client using createClient()
 * 3. Call supabase.auth.getUser() to get the authenticated user
 * 4. Return null if there's an error (log the error for debugging)
 * 5. Return the user object if successful
 *
 * Why cache()?
 * - Multiple components may need user data in the same request
 * - cache() ensures we only make one auth call per request
 *
 * @returns Promise<User | null>
 */
export const getUser = cache(async (): Promise<User | null> => {
  // TODO: Create Supabase client
  // const supabase = await createClient();

  // TODO: Get authenticated user
  // const { data: { user }, error } = await supabase.auth.getUser();

  // TODO: Handle errors (log and return null)
  // if (error) { ... }

  // TODO: Return user
  throw new Error("Not implemented");
});

/**
 * TODO: Implement getUserProfile function
 *
 * This function should:
 * 1. Be wrapped with React's cache() for request deduplication
 * 2. First call getUser() to get the authenticated user
 * 3. Return null if no user is authenticated
 * 4. Query the 'users' table for the user's profile using auth_id
 * 5. Include related wallets in the query: select('*, wallets(*)')
 * 6. Return the profile or null if not found
 *
 * @returns Promise<UserProfile | null>
 */
export const getUserProfile = cache(async (): Promise<UserProfile | null> => {
  // TODO: Get authenticated user first
  // const user = await getUser();
  // if (!user) return null;

  // TODO: Create Supabase client
  // const supabase = await createClient();

  // TODO: Query user profile with wallets
  // const { data: profile } = await supabase
  //   .from('users')
  //   .select('*, wallets(*)')
  //   .eq('auth_id', user.id)
  //   .single();

  // TODO: Return profile
  throw new Error("Not implemented");
});

/**
 * TODO: Implement requireAuth function
 *
 * This function should:
 * 1. Call getUser() to get the authenticated user
 * 2. If no user is found, redirect to '/login'
 * 3. Return the user object if authenticated
 *
 * Usage in Server Components:
 * ```tsx
 * export default async function ProtectedPage() {
 *   const user = await requireAuth();
 *   // Page only renders if user is authenticated
 * }
 * ```
 *
 * @returns Promise<User>
 */
export async function requireAuth(): Promise<User> {
  // TODO: Get user
  // const user = await getUser();

  // TODO: Redirect if not authenticated
  // if (!user) {
  //   redirect('/login');
  // }

  // TODO: Return user
  throw new Error("Not implemented");
}

/**
 * TODO: Implement requireProfile function
 *
 * This function should:
 * 1. Call getUserProfile() to get the user's profile
 * 2. If no profile is found, redirect to '/login'
 * 3. Return the profile if found
 *
 * This is useful when you need the full profile with wallet data.
 *
 * @returns Promise<UserProfile>
 */
export async function requireProfile(): Promise<UserProfile> {
  // TODO: Get profile
  // const profile = await getUserProfile();

  // TODO: Redirect if not found
  // if (!profile) {
  //   redirect('/login');
  // }

  // TODO: Return profile
  throw new Error("Not implemented");
}

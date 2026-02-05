/**
 * Server Actions for Authentication - Starter Template
 *
 * Server Actions encapsulate auth logic and can be called directly
 * from client components. Each action handles a specific auth operation.
 *
 * TODO: Implement the following server actions:
 * - signUp: Register a new user with email and password
 * - signIn: Sign in an existing user
 * - signOut: Sign out the current user
 * - resetPassword: Send a password reset email
 * - updatePassword: Update the user's password
 */

"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

/**
 * TODO: Implement signUp action
 *
 * Steps:
 * 1. Create a Supabase client
 * 2. Extract email, password, and fullName from formData
 * 3. Call supabase.auth.signUp() with:
 *    - email
 *    - password
 *    - options.data.full_name = fullName
 *    - options.emailRedirectTo = process.env.NEXT_PUBLIC_SITE_URL + '/auth/callback'
 * 4. If error, return { error: error.message }
 * 5. If user exists but no session (email confirmation required):
 *    - Return { success: true, message: 'Please check your email...' }
 * 6. On success:
 *    - Call revalidatePath('/', 'layout')
 *    - Call redirect('/dashboard')
 *
 * @param formData - Form data with email, password, fullName
 */
export async function signUp(formData: FormData) {
  // Your implementation here
  return { error: "Not implemented" };
}

/**
 * TODO: Implement signIn action
 *
 * Steps:
 * 1. Create a Supabase client
 * 2. Extract email and password from formData
 * 3. Call supabase.auth.signInWithPassword({ email, password })
 * 4. If error, return { error: error.message }
 * 5. On success:
 *    - Call revalidatePath('/', 'layout')
 *    - Call redirect('/dashboard')
 *
 * @param formData - Form data with email and password
 */
export async function signIn(formData: FormData) {
  // Your implementation here
  return { error: "Not implemented" };
}

/**
 * TODO: Implement signOut action
 *
 * Steps:
 * 1. Create a Supabase client
 * 2. Call supabase.auth.signOut()
 * 3. Call revalidatePath('/', 'layout')
 * 4. Call redirect('/login')
 */
export async function signOut() {
  // Your implementation here
}

/**
 * TODO: Implement resetPassword action
 *
 * Steps:
 * 1. Create a Supabase client
 * 2. Extract email from formData
 * 3. Call supabase.auth.resetPasswordForEmail(email, {
 *      redirectTo: process.env.NEXT_PUBLIC_SITE_URL + '/auth/callback?next=/reset-password'
 *    })
 * 4. If error, return { error: error.message }
 * 5. On success, return { success: true, message: 'Check your email...' }
 *
 * @param formData - Form data with email
 */
export async function resetPassword(formData: FormData) {
  // Your implementation here
  return { error: "Not implemented" };
}

/**
 * TODO: Implement updatePassword action
 *
 * Steps:
 * 1. Create a Supabase client
 * 2. Extract password from formData
 * 3. Call supabase.auth.updateUser({ password })
 * 4. If error, return { error: error.message }
 * 5. On success:
 *    - Call revalidatePath('/', 'layout')
 *    - Call redirect('/dashboard')
 *
 * @param formData - Form data with password
 */
export async function updatePassword(formData: FormData) {
  // Your implementation here
  return { error: "Not implemented" };
}

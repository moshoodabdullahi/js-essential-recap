/**
 * Supabase Environment Configuration - Starter Template
 *
 * TODO: Create utilities to validate and access Supabase environment variables.
 * This ensures configuration errors are caught early during development.
 */

/**
 * TODO: Define the required environment variable names
 *
 * Create a constant array containing the names of required Supabase environment variables:
 * - NEXT_PUBLIC_SUPABASE_URL
 * - NEXT_PUBLIC_SUPABASE_ANON_KEY
 */
export const REQUIRED_ENV_VARS = [
  // Your code here
] as const;

/**
 * TODO: Define the SupabaseEnv interface
 *
 * Properties:
 * - url: string (the Supabase project URL)
 * - anonKey: string (the anonymous/public key)
 */
export interface SupabaseEnv {
  // Your code here
}

/**
 * TODO: Implement getSupabaseUrl function
 *
 * Returns the NEXT_PUBLIC_SUPABASE_URL environment variable.
 * Should throw an error if the variable is not defined.
 *
 * @returns The Supabase project URL
 * @throws Error if NEXT_PUBLIC_SUPABASE_URL is not defined
 */
export function getSupabaseUrl(): string {
  // Your code here
  return "";
}

/**
 * TODO: Implement getSupabaseAnonKey function
 *
 * Returns the NEXT_PUBLIC_SUPABASE_ANON_KEY environment variable.
 * Should throw an error if the variable is not defined.
 *
 * @returns The Supabase anonymous key
 * @throws Error if NEXT_PUBLIC_SUPABASE_ANON_KEY is not defined
 */
export function getSupabaseAnonKey(): string {
  // Your code here
  return "";
}

/**
 * TODO: Implement validateSupabaseEnv function
 *
 * Validates that all required environment variables are set.
 * Returns an object with:
 * - isValid: boolean
 * - missingVars: string[] (list of missing variable names)
 *
 * @returns Validation result with isValid flag and list of missing variables
 */
export function validateSupabaseEnv(): {
  isValid: boolean;
  missingVars: string[];
} {
  // Your code here
  return {
    isValid: false,
    missingVars: [],
  };
}

/**
 * TODO: Implement getSupabaseEnv function
 *
 * Returns an object containing all Supabase environment variables.
 * Should validate the environment first and throw if invalid.
 *
 * @returns SupabaseEnv object with url and anonKey
 * @throws Error if any required environment variables are missing
 */
export function getSupabaseEnv(): SupabaseEnv {
  // Your code here
  return {
    url: "",
    anonKey: "",
  };
}

/**
 * TODO: Implement isValidSupabaseUrl function
 *
 * Validates that a URL is a valid Supabase project URL.
 * Valid URLs match the pattern: https://*.supabase.co
 *
 * @param url - The URL to validate
 * @returns true if the URL is a valid Supabase URL
 */
export function isValidSupabaseUrl(url: string): boolean {
  // Your code here
  return false;
}

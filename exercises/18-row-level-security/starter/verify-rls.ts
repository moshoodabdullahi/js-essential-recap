/**
 * RLS Policy Verification - Starter Template
 *
 * These functions test that Row Level Security policies
 * are working correctly by attempting various data access patterns.
 */

import { createClient } from "@supabase/supabase-js";

// Types for our database tables
export interface User {
  id: string;
  auth_id: string;
  email: string;
  full_name: string;
  phone: string;
  role: "user" | "admin";
  created_at: string;
  updated_at: string;
}

export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  currency: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  reference: string;
  wallet_id: string;
  user_id: string;
  type: "credit" | "debit";
  status: "pending" | "processing" | "completed" | "failed";
  amount: number;
  fee: number;
  total_amount: number;
  balance_before: number;
  balance_after: number;
  product_id: string | null;
  bill_account: string | null;
  description: string | null;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  category: string;
  name: string;
  provider: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}

export interface Beneficiary {
  id: string;
  user_id: string;
  product_id: string;
  name: string;
  account_number: string;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
}

// Test result type
export interface RLSTestResult {
  testName: string;
  passed: boolean;
  message: string;
  details?: unknown;
}

/**
 * TODO: Implement function to test user profile access
 *
 * Test that:
 * 1. User can read their own profile
 * 2. User cannot read other users' profiles (returns empty, not error)
 * 3. User can update their own profile
 *
 * @param supabase - Authenticated Supabase client
 * @param currentUserId - The authenticated user's internal ID
 * @param otherUserId - Another user's ID to test unauthorized access
 */
export async function testUsersPolicies(
  supabase: ReturnType<typeof createClient>,
  currentUserId: string,
  otherUserId: string
): Promise<RLSTestResult[]> {
  const results: RLSTestResult[] = [];

  // TODO: Test 1 - Can read own profile
  // Query users table without filter, should only get current user's data
  // Hint: const { data, error } = await supabase.from('users').select('*');



  // TODO: Test 2 - Cannot read other user's profile
  // Query with explicit filter for other user's ID
  // Should return empty array, not an error
  // Hint: const { data } = await supabase.from('users').select('*').eq('id', otherUserId);



  // TODO: Test 3 - Can update own profile
  // Update the current user's full_name
  // Should succeed without error
  // Hint: const { error } = await supabase.from('users').update({ full_name: 'Test Name' }).eq('id', currentUserId);



  return results;
}

/**
 * TODO: Implement function to test wallet access
 *
 * Test that:
 * 1. User can read their own wallet(s)
 * 2. User cannot read other users' wallets
 * 3. User cannot directly update wallet balance
 *
 * @param supabase - Authenticated Supabase client
 * @param currentUserId - The authenticated user's internal ID
 * @param otherUserId - Another user's ID to test unauthorized access
 */
export async function testWalletsPolicies(
  supabase: ReturnType<typeof createClient>,
  currentUserId: string,
  otherUserId: string
): Promise<RLSTestResult[]> {
  const results: RLSTestResult[] = [];

  // TODO: Test 1 - Can read own wallet
  // Query wallets table, should only return current user's wallets



  // TODO: Test 2 - Cannot read other user's wallet
  // Query with explicit filter for other user's wallet
  // Should return empty array



  // TODO: Test 3 - Cannot directly update balance
  // Attempt to update balance field should fail or have no effect
  // This tests that balance updates must go through secure functions



  return results;
}

/**
 * TODO: Implement function to test transaction access
 *
 * Test that:
 * 1. User can read their own transactions
 * 2. User cannot read other users' transactions
 * 3. User cannot delete transactions (no DELETE policy)
 * 4. User cannot update transactions (no UPDATE policy)
 *
 * @param supabase - Authenticated Supabase client
 * @param currentUserId - The authenticated user's internal ID
 * @param otherUserId - Another user's ID to test unauthorized access
 */
export async function testTransactionsPolicies(
  supabase: ReturnType<typeof createClient>,
  currentUserId: string,
  otherUserId: string
): Promise<RLSTestResult[]> {
  const results: RLSTestResult[] = [];

  // TODO: Test 1 - Can read own transactions
  // Query transactions table, should only return current user's transactions



  // TODO: Test 2 - Cannot read other user's transactions
  // Query with explicit filter for other user's transactions
  // Should return empty array



  // TODO: Test 3 - Cannot delete transactions
  // Attempt to delete a transaction should fail



  // TODO: Test 4 - Cannot update transactions
  // Attempt to update transaction status should fail



  return results;
}

/**
 * TODO: Implement function to test product access
 *
 * Test that:
 * 1. Anyone can read active products (even without auth)
 * 2. Inactive products are not visible
 * 3. Regular users cannot create/update/delete products
 *
 * @param supabase - Authenticated Supabase client
 * @param anonSupabase - Anonymous (unauthenticated) Supabase client
 */
export async function testProductsPolicies(
  supabase: ReturnType<typeof createClient>,
  anonSupabase: ReturnType<typeof createClient>
): Promise<RLSTestResult[]> {
  const results: RLSTestResult[] = [];

  // TODO: Test 1 - Authenticated user can read active products
  // Should return list of active products



  // TODO: Test 2 - Anonymous user can read active products
  // Using unauthenticated client, should still return products



  // TODO: Test 3 - Cannot see inactive products
  // Query for inactive products should return empty



  // TODO: Test 4 - Cannot create products
  // Attempt to insert a product should fail



  return results;
}

/**
 * TODO: Implement function to test beneficiary access
 *
 * Test that:
 * 1. User can read their own beneficiaries
 * 2. User cannot read other users' beneficiaries
 * 3. User can create their own beneficiaries
 * 4. User can update their own beneficiaries
 * 5. User can delete their own beneficiaries
 *
 * @param supabase - Authenticated Supabase client
 * @param currentUserId - The authenticated user's internal ID
 * @param otherUserId - Another user's ID to test unauthorized access
 */
export async function testBeneficiariesPolicies(
  supabase: ReturnType<typeof createClient>,
  currentUserId: string,
  otherUserId: string
): Promise<RLSTestResult[]> {
  const results: RLSTestResult[] = [];

  // TODO: Test 1 - Can read own beneficiaries
  // Query beneficiaries table, should only return current user's beneficiaries



  // TODO: Test 2 - Cannot read other user's beneficiaries
  // Query with explicit filter for other user's beneficiaries
  // Should return empty array



  // TODO: Test 3 - Can create own beneficiary
  // Insert a new beneficiary with current user's ID
  // Should succeed



  // TODO: Test 4 - Cannot create beneficiary for other user
  // Attempt to insert beneficiary with other user's ID should fail



  // TODO: Test 5 - Can update own beneficiary
  // Update an existing beneficiary
  // Should succeed



  // TODO: Test 6 - Can delete own beneficiary
  // Delete an existing beneficiary
  // Should succeed



  return results;
}

/**
 * TODO: Implement function to run all RLS tests
 *
 * This function orchestrates all the RLS policy tests
 * and returns a comprehensive report.
 *
 * @param supabase - Authenticated Supabase client for current user
 * @param anonSupabase - Anonymous Supabase client
 * @param currentUserId - Current user's internal ID
 * @param otherUserId - Another user's ID for cross-user tests
 */
export async function runAllRLSTests(
  supabase: ReturnType<typeof createClient>,
  anonSupabase: ReturnType<typeof createClient>,
  currentUserId: string,
  otherUserId: string
): Promise<{
  totalTests: number;
  passed: number;
  failed: number;
  results: RLSTestResult[];
}> {
  // TODO: Run all test functions and aggregate results
  // Return summary with total tests, passed, failed counts

  return {
    totalTests: 0,
    passed: 0,
    failed: 0,
    results: [],
  };
}

/**
 * Helper function to format test results as a string report
 */
export function formatTestReport(results: {
  totalTests: number;
  passed: number;
  failed: number;
  results: RLSTestResult[];
}): string {
  let report = `\n=== RLS Policy Test Report ===\n`;
  report += `Total: ${results.totalTests} | Passed: ${results.passed} | Failed: ${results.failed}\n`;
  report += `=================================\n\n`;

  for (const result of results.results) {
    const status = result.passed ? "[PASS]" : "[FAIL]";
    report += `${status} ${result.testName}\n`;
    report += `       ${result.message}\n`;
    if (result.details) {
      report += `       Details: ${JSON.stringify(result.details)}\n`;
    }
    report += `\n`;
  }

  return report;
}

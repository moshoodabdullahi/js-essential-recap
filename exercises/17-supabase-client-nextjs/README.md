# Supabase Data Layer

**Difficulty:** intermediate
**Estimated Time:** 120-180 minutes

## Description

Implement complete data access patterns using Supabase in Next.js, including server components for data fetching, server actions for mutations, and client components with real-time subscriptions

## Learning Objectives

- Fetch data in Server Components using the Supabase server client
- Create Server Actions for database mutations with proper error handling
- Build Client Components with real-time subscriptions
- Implement type-safe queries using TypeScript interfaces
- Handle loading and error states appropriately

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/17-supabase-client-nextjs` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use 'await createClient()' for server-side Supabase client
- Use 'createClient()' (no await) for browser client
- Remember to call revalidatePath() after mutations to refresh cached data
- Clean up real-time subscriptions in useEffect return function
- Use .single() when expecting exactly one result
- Handle both success and error cases from Supabase queries

</details>

## Files to Edit

- `starter/lib/types.ts` - TypeScript types for database entities
- `starter/lib/queries.ts` - Server-side data fetching functions
- `starter/actions/beneficiary.ts` - Server action for creating beneficiaries
- `starter/actions/wallet.ts` - Server action for updating wallet balance
- `starter/components/TransactionFeed.tsx` - Client component with real-time transaction updates

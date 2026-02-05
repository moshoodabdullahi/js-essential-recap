# Dashboard & Profile Management

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Build a user dashboard with wallet display, recent transactions, stats, and profile settings using React Server Components and Server Actions

## Learning Objectives

- Create async Server Components that fetch and display data
- Build a ProfileForm with useActionState for form handling
- Implement Server Actions with Zod validation
- Use Suspense for loading states
- Display wallet balance and dashboard statistics

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/24-user-dashboard` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Server Components can be async and directly await data fetching functions
- Use useActionState hook with the server action and initial state
- Server Actions must accept prevState as first parameter when used with useActionState
- Zod safeParse returns { success, data, error } for validation
- Use conditional styling based on changeType: positive, negative, or neutral

</details>

## Files to Edit

- `starter/lib/data.ts` - Mock data fetching functions (getUser, getWallet, getStats, getRecentTransactions)
- `starter/lib/utils.ts` - Utility functions for formatting currency and dates
- `starter/components/dashboard/WalletCard.tsx` - Server component displaying wallet balance
- `starter/components/dashboard/DashboardStats.tsx` - Server component displaying account statistics
- `starter/components/dashboard/RecentTransactions.tsx` - Server component displaying recent transactions
- `starter/components/settings/ProfileForm.tsx` - Client component for editing user profile
- `starter/actions/user.ts` - Server Action for updating user profile

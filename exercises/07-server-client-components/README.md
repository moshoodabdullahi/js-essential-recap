# Dashboard Components

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Build a dashboard with proper Server/Client component separation. Learn when to use 'use client' directive and how to compose Server and Client components together.

## Learning Objectives

- Understand when to use Server vs Client components
- Add 'use client' directive for interactive components
- Pass server-fetched data to client components as props
- Use composition patterns to combine Server and Client components
- Implement interactive UI with state and event handlers

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/07-server-client-components` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Client components need 'use client' at the top of the file
- Server components can be async and fetch data directly
- Pass server-fetched data to client components via props
- useState and onClick handlers require client components
- Server components can import and render client components

</details>

## Files to Edit

- `starter/components/WalletCard.tsx` - Client component with balance hide/show toggle
- `starter/components/QuickActions.tsx` - Client component with interactive service buttons
- `starter/components/TransactionList.tsx` - Server component that fetches and displays transactions
- `starter/components/TransactionFilters.tsx` - Client component with filter state management
- `starter/components/DashboardStats.tsx` - Server component that fetches and displays statistics
- `starter/lib/data.ts` - Mock data fetching functions (simulates server-side data access)

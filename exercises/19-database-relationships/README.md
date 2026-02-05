# Data Access Layer with Relationships

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Build a complete data access layer with complex queries, JOINs, and Supabase nested selects for a bill payment platform

## Learning Objectives

- Write SQL queries with multiple JOINs
- Use Supabase nested select syntax for related data
- Implement cursor-based pagination
- Build aggregation queries for analytics
- Create TypeScript functions for data fetching

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/19-database-relationships` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use nested select syntax: select('*, products(name, provider)')
- For INNER JOIN in Supabase, use !inner: select('*, wallets!inner(balance)')
- Cursor pagination uses .lt('created_at', cursor) with ordering
- Use DATE_TRUNC for grouping by time periods in SQL
- Remember to create indexes on foreign keys for JOIN performance

</details>

## Files to Edit

- `starter/queries/dashboard.ts` - Dashboard data fetching functions
- `starter/queries/transactions.ts` - Transaction queries with filters and pagination
- `starter/queries/beneficiaries.ts` - Beneficiary queries with product info
- `starter/queries/analytics.sql` - SQL analytics queries

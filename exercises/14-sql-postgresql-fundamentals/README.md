# Database Queries

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Write SQL queries for common platform operations including user management, wallet operations, and transaction analytics

## Learning Objectives

- Write basic CRUD queries for user management
- Use aggregate functions and GROUP BY for analytics
- Implement JOIN queries for related data
- Use subqueries and CTEs for complex operations
- Apply PostgreSQL-specific features like DATE functions

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/14-sql-postgresql-fundamentals` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use NOW() - INTERVAL '30 days' for date calculations
- LEFT JOIN users with transactions via wallets to find users without transactions
- GROUP BY with HAVING filters groups after aggregation
- CTEs (WITH clause) make complex queries more readable
- DATE_TRUNC() is useful for grouping by time periods

</details>

## Files to Edit

- `starter/01-schema.sql` - Database schema setup (run first)
- `starter/02-user-queries.sql` - User management queries
- `starter/03-wallet-queries.sql` - Wallet operation queries
- `starter/04-transaction-queries.sql` - Transaction analytics queries
- `starter/05-complex-queries.sql` - Complex queries with joins and subqueries

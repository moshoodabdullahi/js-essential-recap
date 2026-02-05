# RizPay Database Schema

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Design and implement a complete database schema for a bill payment platform with users, wallets, products, transactions, and beneficiaries

## Learning Objectives

- Create normalized database tables with proper relationships
- Define PostgreSQL enums for type safety
- Implement constraints for data integrity
- Add appropriate indexes for query optimization
- Create corresponding TypeScript types for type safety
- Write a migration script with proper dependency order

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/16-database-schema-design` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Create enums before tables that reference them
- Order table creation by foreign key dependencies (users -> wallets -> transactions)
- Use UUID for primary keys with DEFAULT gen_random_uuid()
- Add CHECK constraints for business rules like positive balances
- Create indexes on foreign keys and commonly queried columns
- Use TIMESTAMPTZ for timezone-aware timestamps
- Consider soft deletes with deleted_at column for important data

</details>

## Files to Edit

- `starter/schema.sql` - Complete database schema with tables, enums, constraints, and indexes
- `starter/types/database.ts` - TypeScript type definitions matching the database schema

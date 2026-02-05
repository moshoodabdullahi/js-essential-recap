# Row Level Security Policies

**Difficulty:** advanced
**Estimated Time:** 90-120 minutes

## Description

Implement Row Level Security (RLS) policies to secure database tables and create TypeScript verification tests

## Learning Objectives

- Enable Row Level Security on database tables
- Create helper functions for user identification
- Define SELECT, INSERT, UPDATE, DELETE policies for each table
- Implement secure functions with SECURITY DEFINER
- Verify RLS policies work correctly with TypeScript tests

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/18-row-level-security` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use auth.uid() to get the current user's authentication ID from the JWT
- Create a get_user_id() helper function to map auth_id to user's internal id
- USING clause filters existing rows (for SELECT, UPDATE, DELETE)
- WITH CHECK clause validates new/modified rows (for INSERT, UPDATE)
- Use SECURITY DEFINER for functions that need elevated privileges
- Products table should be publicly readable (TO PUBLIC) for active products
- No DELETE policy = deletion not allowed for that table
- Test policies by attempting to access another user's data

</details>

## Files to Edit

- `starter/rls-policies.sql` - SQL migration with RLS policies
- `starter/verify-rls.ts` - TypeScript functions to verify RLS policies

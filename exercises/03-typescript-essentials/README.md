# Transaction Type System

**Difficulty:** intermediate
**Estimated Time:** 45-60 minutes

## Description

Create TypeScript types and interfaces for a transaction system, then build a typed form component

## Learning Objectives

- Define union types for transaction types and statuses
- Create interfaces with optional properties
- Build generic types for API responses
- Type React components with proper props and state
- Use type inference with event handlers

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/03-typescript-essentials` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use union types with literal strings for TransactionType
- Optional properties use the ? syntax: phoneNumber?: string
- Generic types use angle brackets: ApiResponse<T>
- Type event handlers as React.ChangeEvent<HTMLInputElement>
- Use 'as const' for readonly arrays of options

</details>

## Files to Edit

- `starter/types/transactions.ts` - Transaction type definitions
- `starter/components/TransactionForm.tsx` - Typed form component

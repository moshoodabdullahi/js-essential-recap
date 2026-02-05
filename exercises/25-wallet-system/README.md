# Wallet Features

**Difficulty:** intermediate
**Estimated Time:** 120-180 minutes

## Description

Build a complete wallet system with balance display, funding, transaction history, and wallet stats calculation

## Learning Objectives

- Implement wallet balance and statistics fetching
- Create wallet credit and debit operations with proper balance tracking
- Build transaction history with filtering capabilities
- Use Zod validation for funding amounts
- Implement proper TypeScript types for wallet operations

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/25-wallet-system` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use Decimal type operations to avoid floating-point errors in financial calculations
- Track balance_before and balance_after for each transaction to maintain audit trail
- Use unique references for each transaction to prevent duplicates
- When filtering transactions, combine category and type filters properly
- Calculate wallet stats by aggregating transactions by category

</details>

## Files to Edit

- `starter/types/wallet.ts` - TypeScript types for wallet and transactions
- `starter/lib/wallet.ts` - Wallet data fetching functions
- `starter/actions/wallet.ts` - Server actions for wallet operations
- `starter/components/WalletOverview.tsx` - Wallet balance and stats display component
- `starter/components/WalletTransactions.tsx` - Transaction history list component
- `starter/components/FundWalletForm.tsx` - Form for adding funds to wallet

# Mini Wallet Component

**Difficulty:** beginner
**Estimated Time:** 45-60 minutes

## Description

Build a React wallet component with balance display, transactions, and fund management

## Learning Objectives

- Use useState for state management
- Handle form events and user input
- Render dynamic lists with proper keys
- Implement input validation
- Apply conditional rendering

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/02-react-fundamentals` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Initialize balance and transactions with useState
- Use a form onSubmit handler to add funds
- Validate that amount is positive before adding
- Map over transactions array to render the history
- Use Date.now() or new Date().toISOString() for timestamps

</details>

## Files to Edit

- `starter/Wallet.jsx` - Main wallet component with balance and transactions

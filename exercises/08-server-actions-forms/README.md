# Service Payment Forms

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Build bill payment forms with Server Actions, Zod validation, and form state management using useActionState

## Learning Objectives

- Create Server Actions for form submissions
- Implement Zod validation schemas
- Use useActionState for form state management
- Build a reusable SubmitButton with useFormStatus
- Display validation errors and success feedback

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/08-server-actions-forms` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use 'use server' directive at the top of action files or inside functions
- Server Actions with useActionState must accept prevState as first parameter
- Use safeParse() instead of parse() to handle validation errors gracefully
- useFormStatus must be used in a component that is a child of the form
- Return a consistent state shape from Server Actions for easy error display

</details>

## Files to Edit

- `starter/lib/validations.ts` - Zod validation schemas for airtime and electricity forms
- `starter/actions/airtime.ts` - Server Action for airtime purchase
- `starter/actions/electricity.ts` - Server Action for electricity payment
- `starter/components/SubmitButton.tsx` - Reusable submit button with loading state
- `starter/components/AirtimeForm.tsx` - Airtime purchase form component
- `starter/components/ElectricityForm.tsx` - Electricity payment form component

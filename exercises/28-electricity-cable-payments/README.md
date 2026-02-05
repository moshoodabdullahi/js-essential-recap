# Utility Payments: Electricity & Cable TV

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Build electricity and cable TV payment features with meter/smart card verification, multi-step forms, and transaction receipts

## Learning Objectives

- Create multi-step forms with state management
- Implement meter and smart card verification flows
- Build API routes for verification and package fetching
- Handle server actions for payment processing
- Display electricity tokens for prepaid meters
- Create printable transaction receipts

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/28-electricity-cable-payments` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use useState to track the current step in multi-step forms
- Store verification data (meter info, smart card info) in component state
- Call verification API before allowing the user to proceed to payment
- Use hidden form fields to pass all data to the server action
- Return the electricity token in the server action response for prepaid meters
- Use window.print() for the print receipt functionality

</details>

## Files to Edit

- `starter/types/services.ts` - TypeScript interfaces for electricity and cable TV services
- `starter/lib/validations.ts` - Zod validation schemas for electricity and cable payments
- `starter/actions/services.ts` - Server actions for electricity and cable TV purchases
- `starter/components/ElectricityForm.tsx` - Multi-step electricity payment form with meter verification
- `starter/components/CableForm.tsx` - Multi-step cable TV subscription form with smart card verification
- `starter/components/TransactionReceipt.tsx` - Printable receipt component with share functionality
- `starter/app/api/services/verify/route.ts` - API route for meter and smart card verification
- `starter/app/api/services/cable-packages/route.ts` - API route for fetching cable TV packages

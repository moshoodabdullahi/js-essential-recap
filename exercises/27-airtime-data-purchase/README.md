# Airtime & Data Purchase

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Build airtime and data purchase flows with network selection, plan selection, and transaction confirmation using React forms and server actions

## Learning Objectives

- Create network selection component with visual indicators
- Build airtime purchase form with amount selection
- Implement data plan fetching and selection
- Create confirmation step before purchase
- Handle purchase actions with validation
- Display success/error feedback to users

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/27-airtime-data-purchase` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use useState to manage form state and track current step (form vs confirm)
- NetworkSelector should display network logos/colors for visual identification
- AmountSelector combines quick-select buttons with a custom input field
- Use useEffect to fetch data plans when the network changes
- Hidden form inputs pass data to server actions in the confirmation step
- Zod validation should validate Nigerian phone number format
- Server actions return { success, message } for consistent error handling

</details>

## Files to Edit

- `starter/types/services.ts` - TypeScript interfaces for networks, plans, and purchase data
- `starter/lib/validations.ts` - Zod validation schemas for airtime and data purchases
- `starter/components/NetworkSelector.tsx` - Network selection component with visual styling
- `starter/components/AmountSelector.tsx` - Quick amount selection with custom input
- `starter/components/AirtimeForm.tsx` - Complete airtime purchase form with confirmation step
- `starter/components/DataForm.tsx` - Data purchase form with plan selection
- `starter/actions/services.ts` - Server actions for airtime and data purchases

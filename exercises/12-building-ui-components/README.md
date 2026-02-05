# UI Component Library

**Difficulty:** intermediate
**Estimated Time:** 120-180 minutes

## Description

Build reusable UI components including Avatar, Checkbox, Alert, and AmountInput for a bill payment platform

## Learning Objectives

- Create accessible UI components with proper ARIA attributes
- Implement component variants using utility classes
- Handle user input with formatting and validation
- Use forwardRef for ref forwarding in form components
- Apply the cn utility for conditional class merging

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/12-building-ui-components` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use forwardRef to allow parent components to access the DOM element
- The cn utility combines clsx and tailwind-merge for class merging
- For Avatar fallback, extract initials from the name prop
- AmountInput should format numbers with thousand separators
- Use aria-invalid and aria-describedby for accessibility
- Checkbox should support controlled and uncontrolled modes

</details>

## Files to Edit

- `starter/components/ui/Avatar.tsx` - Avatar component with image and fallback initials
- `starter/components/ui/Checkbox.tsx` - Styled checkbox with label support
- `starter/components/ui/Alert.tsx` - Alert component with success, warning, error, and info variants
- `starter/components/ui/AmountInput.tsx` - Currency input with Naira formatting

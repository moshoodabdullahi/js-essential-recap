# Design System Components

**Difficulty:** beginner
**Estimated Time:** 60-90 minutes

## Description

Create reusable UI components styled with Tailwind CSS v4, including Button, Card, Badge, Input, Avatar, and Spinner components

## Learning Objectives

- Use Tailwind utility classes for styling components
- Create components with multiple variants using props
- Implement responsive design with Tailwind breakpoints
- Apply hover, focus, and disabled states
- Build a consistent design system

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/11-tailwind-setup` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use template literals to combine base styles with variant styles
- Create a variants object to map variant names to Tailwind classes
- Use the 'group' class for parent-child hover interactions
- Apply transition utilities for smooth state changes
- Use Tailwind's built-in animate-spin for the spinner

</details>

## Files to Edit

- `starter/components/Button.tsx` - Button component with primary, secondary, outline, and ghost variants
- `starter/components/Card.tsx` - Card component with default, elevated, and bordered variants
- `starter/components/Badge.tsx` - Badge component for status indicators
- `starter/components/Input.tsx` - Input component with label and error state
- `starter/components/Avatar.tsx` - Avatar component with image and fallback initials
- `starter/components/Spinner.tsx` - Loading spinner component

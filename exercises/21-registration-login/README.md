# Authentication Forms with Validation

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Build complete authentication forms with Zod validation, password strength indicator, and proper error handling

## Learning Objectives

- Create Zod validation schemas for sign-up and sign-in forms
- Build a registration form with password strength indicator
- Build a login form with error handling
- Create reusable Alert and PasswordInput components
- Handle form state with validation errors

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/21-registration-login` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use z.string().email() for email validation with Zod
- Use z.refine() to validate password confirmation matches
- Password regex: /[A-Z]/ for uppercase, /[a-z]/ for lowercase, /[0-9]/ for numbers
- Use useMemo to calculate password strength only when password changes
- Use safeParse() to validate without throwing errors

</details>

## Files to Edit

- `starter/validations/auth.ts` - Zod validation schemas for authentication
- `starter/components/Alert.tsx` - Reusable alert component for success/error messages
- `starter/components/PasswordStrength.tsx` - Password strength indicator component
- `starter/components/RegisterForm.tsx` - Registration form with validation
- `starter/components/LoginForm.tsx` - Login form with error handling

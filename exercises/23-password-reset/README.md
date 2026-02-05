# Password Reset & Email Verification Flows

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Build complete password reset and email verification flows including validation schemas, server actions, and form components with proper error handling

## Learning Objectives

- Create Zod validation schemas for password operations
- Implement Server Actions for forgot and reset password
- Build form components with useActionState
- Handle success and error states properly
- Create resend verification functionality

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/23-password-reset` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use z.refine() for custom validations like password matching
- Server Actions should return consistent state objects with error/errors/success properties
- The password strength component should check for length, uppercase, lowercase, and numbers
- Use useState for managing the countdown timer in ResendVerificationButton
- Always return success for forgot password (security: prevent email enumeration)

</details>

## Files to Edit

- `starter/lib/validations/auth.ts` - Zod validation schemas for password forms
- `starter/actions/password.ts` - Server Actions for password reset flows
- `starter/components/ForgotPasswordForm.tsx` - Forgot password form with email input
- `starter/components/ResetPasswordForm.tsx` - Reset password form with password validation
- `starter/components/PasswordStrength.tsx` - Password strength indicator component
- `starter/components/ResendVerificationButton.tsx` - Resend verification email button with countdown

# Supabase Auth Configuration

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Configure Supabase authentication for a Next.js application with email/password auth, auth callbacks, server-side helpers, and client-side hooks

## Learning Objectives

- Create an auth callback route handler
- Implement server-side auth utility functions
- Build a custom useAuth hook for client components
- Create an AuthContext provider for app-wide auth state
- Implement server actions for signUp, signIn, signOut, and password reset

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/20-supabase-auth-setup` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use createClient() from @/lib/supabase/server for server-side operations
- Use createClient() from @/lib/supabase/client for client-side operations
- The auth callback exchanges the code for a session using supabase.auth.exchangeCodeForSession()
- useAuth hook should subscribe to auth state changes with onAuthStateChange()
- Server actions should use redirect() from next/navigation for navigation
- Always call revalidatePath('/', 'layout') after auth state changes

</details>

## Files to Edit

- `starter/app/auth/callback/route.ts` - Auth callback route handler for OAuth and email confirmation
- `starter/lib/auth/server.ts` - Server-side auth utility functions
- `starter/hooks/useAuth.ts` - Client-side auth hook
- `starter/contexts/AuthContext.tsx` - Auth context provider
- `starter/app/actions/auth.ts` - Server actions for auth operations

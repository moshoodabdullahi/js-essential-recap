# Session Management & Protected Routes

**Difficulty:** advanced
**Estimated Time:** 90-120 minutes

## Description

Implement complete session management with middleware protection, auth context, protected routes, and session expiry handling

## Learning Objectives

- Create middleware for route protection with session refresh
- Build an AuthContext provider for client-side auth state
- Implement requireAuth helper for server-side protection
- Create session expiry detection and handling
- Build a sign-out flow with proper cleanup

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/22-session-management` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use React's cache() to deduplicate auth requests within a render pass
- getUser() validates the JWT with Supabase, getSession() only reads local data
- Middleware must return NextResponse.next() with updated cookies after session refresh
- Use onAuthStateChange to listen for auth events like SIGNED_OUT and TOKEN_REFRESHED
- Check session validity on document visibility change for better UX

</details>

## Files to Edit

- `starter/lib/auth/server.ts` - Server-side auth helpers (getUser, requireAuth, requireProfile)
- `starter/middleware/routeProtection.ts` - Route protection logic with session validation
- `starter/contexts/AuthContext.tsx` - Client-side auth context provider
- `starter/hooks/useSessionExpiry.ts` - Hook to monitor session expiry
- `starter/components/auth/SessionRefresh.tsx` - Component to handle session refresh events

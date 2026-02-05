# Loading & Error States

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Implement comprehensive loading and error states including skeleton components, error boundaries, and toast notifications

## Learning Objectives

- Create reusable skeleton components for loading states
- Build error boundary components with retry functionality
- Implement toast notification system with context
- Create not-found pages for missing resources
- Use Suspense for streaming UI patterns

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/10-error-handling-loading` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use animate-pulse class for skeleton loading animations
- Error boundaries must be Client Components ('use client')
- Toast context needs useCallback to prevent unnecessary re-renders
- Not found pages should provide navigation options back to valid routes
- Use useEffect to log errors for monitoring services

</details>

## Files to Edit

- `starter/components/skeletons.tsx` - Skeleton components for loading states
- `starter/components/ErrorBoundary.tsx` - Reusable error boundary component
- `starter/components/Toast.tsx` - Toast notification system with context
- `starter/app/error.tsx` - Global error page with retry
- `starter/app/not-found.tsx` - Global 404 page

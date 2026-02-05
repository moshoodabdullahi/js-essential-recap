# Next.js App Structure

**Difficulty:** beginner
**Estimated Time:** 45-60 minutes

## Description

Create the route structure for a bill payment application using Next.js App Router

## Learning Objectives

- Understand file-based routing in Next.js
- Create page components with proper exports
- Use route groups for organization
- Implement layouts for shared UI
- Add metadata for SEO

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/05-nextjs-introduction` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Each route folder needs a page.tsx file to be accessible
- Route groups (parentheses) organize routes without affecting URLs
- Layouts wrap child pages and preserve state during navigation
- Use async params in Next.js 16 for dynamic routes
- Export metadata object for static SEO data

</details>

## Files to Edit

- `starter/app/page.tsx` - Home page component
- `starter/app/layout.tsx` - Root layout with metadata
- `starter/app/(auth)/login/page.tsx` - Login page
- `starter/app/(auth)/register/page.tsx` - Registration page
- `starter/app/(dashboard)/layout.tsx` - Dashboard layout with sidebar
- `starter/app/(dashboard)/dashboard/page.tsx` - Dashboard overview page
- `starter/app/services/page.tsx` - Services listing page
- `starter/app/services/[service]/page.tsx` - Dynamic service page

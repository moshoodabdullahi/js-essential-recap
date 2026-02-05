# Navigation System

**Difficulty:** intermediate
**Estimated Time:** 60-90 minutes

## Description

Build a complete navigation system with active states, breadcrumbs, and responsive sidebar

## Learning Objectives

- Create NavLink component with active state detection
- Build responsive Sidebar with navigation items
- Implement Breadcrumbs for nested route display
- Use Next.js navigation hooks (usePathname, useRouter)

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/06-routing-navigation` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use usePathname() from 'next/navigation' to get the current path
- For exact matching, compare pathname === href; for prefix matching, use pathname.startsWith(href)
- Split the pathname by '/' to create breadcrumb segments
- Use the cn() utility to conditionally apply CSS classes
- For mobile sidebar, track open/closed state with useState

</details>

## Files to Edit

- `starter/NavLink.tsx` - Reusable navigation link with active state styling
- `starter/Sidebar.tsx` - Dashboard sidebar with navigation and mobile support
- `starter/Breadcrumbs.tsx` - Breadcrumb component for nested routes

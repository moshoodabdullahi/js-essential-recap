# Dashboard Layout with Sidebar and Header

**Difficulty:** intermediate
**Estimated Time:** 120-180 minutes

## Description

Build a responsive dashboard layout with navigation sidebar, header, and mobile navigation drawer

## Learning Objectives

- Create a dashboard layout structure with multiple zones
- Build a responsive sidebar with navigation and active state
- Implement a sticky header with search and notifications
- Handle mobile-responsive layouts with slide-out drawer
- Use layout composition patterns with TypeScript

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/13-dashboard-layout` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use usePathname() from next/navigation to detect active routes
- Hide sidebar on mobile with 'hidden lg:flex' and show on desktop with 'lg:fixed'
- Use useState to manage mobile nav open/close state
- The header should be sticky with 'sticky top-0 z-40'
- For mobile nav transitions, use CSS transforms and opacity
- Pass onMenuClick callback from DashboardLayout to Header

</details>

## Files to Edit

- `starter/components/layout/Sidebar.tsx` - Navigation sidebar with logo, nav items, and user section
- `starter/components/layout/Header.tsx` - Sticky header with search, notifications, and mobile menu toggle
- `starter/components/layout/MobileNav.tsx` - Mobile slide-out navigation drawer
- `starter/components/layout/DashboardLayout.tsx` - Main layout wrapper composing all layout components

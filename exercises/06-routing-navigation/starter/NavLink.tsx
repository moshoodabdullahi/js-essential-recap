"use client";

/**
 * NavLink Component - Starter Template
 *
 * TODO: Build a navigation link component with active state styling.
 *
 * Features to implement:
 * 1. Wrap Next.js Link component
 * 2. Detect if current route matches the href
 * 3. Apply different styles for active vs inactive states
 * 4. Support exact matching (for dashboard) vs prefix matching (for nested routes)
 *
 * Required Next.js imports:
 * - Link from "next/link"
 * - usePathname from "next/navigation"
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Utility function to conditionally join class names
 * In a real project, you would import this from @/lib/utils
 */
export const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

export interface NavLinkProps {
  /** The URL path to navigate to */
  href: string;
  /** The link content (text or elements) */
  children: React.ReactNode;
  /** If true, only highlight when pathname exactly matches href */
  exact?: boolean;
  /** Optional additional CSS classes */
  className?: string;
  /** Optional icon component to display before text */
  icon?: React.ReactNode;
}

/**
 * NavLink - A navigation link with active state styling
 *
 * TODO: Implement the component with these requirements:
 *
 * 1. Get the current pathname using usePathname()
 *
 * 2. Determine if the link is active:
 *    - If exact is true: pathname === href
 *    - If exact is false: pathname.startsWith(href)
 *    - Special case: "/" should only be active when exactly matched
 *
 * 3. Apply conditional styles:
 *    - Active: "bg-green-100 text-green-700 font-medium"
 *    - Inactive: "text-gray-600 hover:bg-gray-100"
 *    - Base styles: "flex items-center gap-3 px-4 py-2 rounded-lg transition-colors"
 *
 * 4. Render a Link component with the combined classes
 */
export default function NavLink({
  href,
  children,
  exact = false,
  className,
  icon,
}: NavLinkProps) {
  // TODO: Get the current pathname using the usePathname hook
  const pathname = usePathname();

  // TODO: Determine if this link is active
  // Hint: For exact matching, compare pathname === href
  // Hint: For prefix matching, use pathname.startsWith(href)
  // Hint: The root path "/" should always use exact matching
  const isActive = false; // Replace with your implementation

  // TODO: Return a Link component with:
  // - The href passed through
  // - Conditional className based on isActive state
  // - The icon (if provided) and children

  return (
    <Link
      href={href}
      className={cn(
        // Base styles
        "flex items-center gap-3 px-4 py-2 rounded-lg transition-colors",
        // TODO: Add conditional styles based on isActive
        // Active styles: "bg-green-100 text-green-700 font-medium"
        // Inactive styles: "text-gray-600 hover:bg-gray-100"
        className
      )}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </Link>
  );
}

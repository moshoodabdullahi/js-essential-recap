"use client";

/**
 * Breadcrumbs Component - Starter Template
 *
 * TODO: Build a breadcrumb navigation component for nested routes.
 *
 * Features to implement:
 * 1. Parse current pathname into segments
 * 2. Generate cumulative paths for each segment
 * 3. Display as clickable links with separators
 * 4. Highlight current (last) segment
 * 5. Handle route groups (parenthesized folders)
 *
 * Required imports:
 * - Link from "next/link"
 * - usePathname from "next/navigation"
 */

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Represents a single breadcrumb item
 */
export interface BreadcrumbItem {
  /** Display label (formatted from path segment) */
  label: string;
  /** Full path to this segment */
  href: string;
  /** Whether this is the current/last segment */
  isCurrent: boolean;
}

export interface BreadcrumbsProps {
  /** Custom home label (default: "Home") */
  homeLabel?: string;
  /** Custom separator element */
  separator?: React.ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Custom label overrides (path segment -> display label) */
  labelOverrides?: Record<string, string>;
}

/**
 * Helper function to format a path segment into a display label
 *
 * TODO: Implement this function to:
 * 1. Replace hyphens with spaces
 * 2. Capitalize first letter of each word
 *
 * Examples:
 * - "dashboard" -> "Dashboard"
 * - "my-transactions" -> "My Transactions"
 * - "user-settings" -> "User Settings"
 */
export const formatSegment = (segment: string): string => {
  // TODO: Implement the formatting logic
  // Hint: Use split('-'), map to capitalize, then join(' ')
  return segment; // Replace with your implementation
};

/**
 * Helper function to check if a segment is a route group
 *
 * Route groups are wrapped in parentheses, e.g., "(dashboard)"
 * These should be skipped in breadcrumbs as they don't appear in URLs
 */
export const isRouteGroup = (segment: string): boolean => {
  // TODO: Check if segment starts with "(" and ends with ")"
  return false; // Replace with your implementation
};

/**
 * Helper function to generate breadcrumb items from a pathname
 *
 * TODO: Implement this function to:
 * 1. Split pathname by "/"
 * 2. Filter out empty segments and route groups
 * 3. Build cumulative paths for each segment
 * 4. Apply label overrides if provided
 * 5. Mark the last segment as current
 *
 * Example:
 * pathname: "/dashboard/transactions/123"
 * returns: [
 *   { label: "Dashboard", href: "/dashboard", isCurrent: false },
 *   { label: "Transactions", href: "/dashboard/transactions", isCurrent: false },
 *   { label: "123", href: "/dashboard/transactions/123", isCurrent: true }
 * ]
 */
export const generateBreadcrumbs = (
  pathname: string,
  labelOverrides?: Record<string, string>
): BreadcrumbItem[] => {
  // TODO: Implement breadcrumb generation
  // Step 1: Split pathname by "/" and filter empty strings
  // Step 2: Filter out route group segments (those in parentheses)
  // Step 3: Build cumulative paths
  // Step 4: Create BreadcrumbItem objects
  // Step 5: Mark the last item as current

  return []; // Replace with your implementation
};

/**
 * Default separator component
 */
const DefaultSeparator = () => (
  <span className="mx-2 text-gray-400">/</span>
);

/**
 * Breadcrumbs - Display the current route hierarchy
 *
 * TODO: Implement the component with these requirements:
 *
 * 1. Get current pathname using usePathname()
 *
 * 2. Generate breadcrumb items using generateBreadcrumbs()
 *
 * 3. Render structure:
 *    - Home link (always first)
 *    - Separator after home
 *    - Map over breadcrumb items
 *    - Separator between each item
 *    - Current item styled differently (not a link)
 *
 * 4. Styling:
 *    - Container: flex items-center text-sm
 *    - Links: text-gray-500 hover:text-gray-700
 *    - Current: text-gray-900 font-medium
 */
export default function Breadcrumbs({
  homeLabel = "Home",
  separator,
  className,
  labelOverrides,
}: BreadcrumbsProps) {
  // TODO: Get current pathname
  const pathname = usePathname();

  // TODO: Generate breadcrumb items
  const breadcrumbs = generateBreadcrumbs(pathname, labelOverrides);

  // Use custom separator or default
  const Separator = separator || <DefaultSeparator />;

  // Don't render breadcrumbs on home page
  if (pathname === "/") {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center text-sm ${className || ""}`}>
      {/* TODO: Home Link */}
      <Link href="/" className="text-gray-500 hover:text-gray-700">
        {homeLabel}
      </Link>

      {/* TODO: Render breadcrumb items with separators */}
      {breadcrumbs.map((item, index) => (
        <span key={item.href} className="flex items-center">
          {/* Separator */}
          {Separator}

          {/* TODO: Render link or span based on isCurrent */}
          {item.isCurrent ? (
            // Current page - not clickable
            <span className="text-gray-900 font-medium">{item.label}</span>
          ) : (
            // Previous pages - clickable links
            <Link href={item.href} className="text-gray-500 hover:text-gray-700">
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

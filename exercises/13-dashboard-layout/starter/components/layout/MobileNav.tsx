"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * MobileNav Component - Starter Template
 *
 * TODO: Build a mobile slide-out navigation drawer with:
 * 1. Backdrop overlay that closes the drawer on click
 * 2. Slide-in panel from the left
 * 3. Close button
 * 4. Logo/brand section
 * 5. Navigation links with active state
 *
 * Requirements:
 * - Only render when isOpen is true
 * - Close when clicking backdrop or close button
 * - Close when clicking a navigation link
 * - Use CSS transitions for smooth animation
 */

/**
 * Simple icon components
 */
const XMarkIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18 18 6M6 6l12 12"
    />
  </svg>
);

const HomeIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
    />
  </svg>
);

const WalletIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"
    />
  </svg>
);

const BanknotesIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z"
    />
  </svg>
);

const DocumentTextIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
    />
  </svg>
);

const Cog6ToothIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  </svg>
);

/**
 * Navigation item interface
 */
interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * TODO: Define navigation items array (same as Sidebar)
 */
const navigation: NavItem[] = [
  // TODO: Add navigation items here
];

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Utility function to combine class names
 */
function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  /**
   * TODO: Implement isActive function
   */
  const isActive = (href: string): boolean => {
    // Your code here
    return false;
  };

  // Don't render anything if not open
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="relative z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      data-testid="mobile-nav"
    >
      {/* TODO: Backdrop */}
      {/*
        Create a backdrop div that:
        - Covers the entire screen (fixed inset-0)
        - Has a semi-transparent dark background
        - Calls onClose when clicked
        - data-testid="mobile-nav-backdrop"
      */}

      {/* TODO: Slide-out Panel */}
      <div className="fixed inset-0 flex">
        {/*
          Create a panel that:
          - Slides in from the left
          - Has max-width of 280px (max-w-xs)
          - Contains:
            1. Close button in top-right area
            2. Logo section
            3. Navigation links
        */}

        <div
          className="relative flex w-full max-w-xs flex-1 flex-col bg-white"
          data-testid="mobile-nav-panel"
        >
          {/* TODO: Close Button */}
          {/*
            Position a close button:
            - Absolute positioned in top-right
            - XMarkIcon inside
            - Calls onClose when clicked
            - data-testid="mobile-nav-close"
          */}

          {/* TODO: Logo Section */}
          <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-200">
            {/*
              Create logo similar to Sidebar:
              - Logo icon with "R"
              - Brand name "RizPay"
            */}
          </div>

          {/* TODO: Navigation Links */}
          <nav className="flex flex-1 flex-col px-6 py-4">
            <ul className="space-y-1">
              {/*
                Map over navigation array:
                - Create li > Link for each item
                - Apply active styles based on current path
                - Call onClose when a link is clicked
                - Include icon and name for each link
              */}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default MobileNav;

"use client";

import { useState } from "react";

/**
 * Header Component - Starter Template
 *
 * TODO: Build a sticky header with the following features:
 * 1. Mobile menu toggle button (visible only on mobile)
 * 2. Search bar with icon
 * 3. Notification bell with badge
 * 4. User avatar (desktop only)
 *
 * Requirements:
 * - Header should be sticky at the top
 * - Mobile menu button should call onMenuClick when clicked
 * - Search bar should be controlled input with local state
 * - Notification badge should show when there are notifications
 */

/**
 * Simple icon components for demonstration
 */
const Bars3Icon = ({ className }: { className?: string }) => (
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
      d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
    />
  </svg>
);

const MagnifyingGlassIcon = ({ className }: { className?: string }) => (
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
      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
    />
  </svg>
);

const BellIcon = ({ className }: { className?: string }) => (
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
      d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
    />
  </svg>
);

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  // TODO: Initialize state for search query
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header
      className="sticky top-0 z-40 bg-white border-b border-gray-200"
      data-testid="header"
    >
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* TODO: Mobile Menu Button */}
        {/*
          Create a button that:
          - Is only visible on mobile (lg:hidden)
          - Calls onMenuClick when clicked
          - Has the Bars3Icon (hamburger menu)
          - Has aria-label="Open sidebar"
        */}
        <button
          type="button"
          className="lg:hidden p-2 -ml-2 text-gray-500 hover:text-gray-600"
          onClick={onMenuClick}
          aria-label="Open sidebar"
          data-testid="mobile-menu-button"
        >
          {/* Add Bars3Icon here */}
        </button>

        {/* TODO: Search Bar */}
        <div className="flex-1 max-w-md mx-4 lg:mx-0">
          {/*
            Create a search input:
            - Relative container for positioning the icon
            - MagnifyingGlassIcon positioned absolute on the left
            - Input with padding-left for the icon
            - Controlled input with searchQuery state
            - Placeholder: "Search transactions..."
            - data-testid="search-input"
          */}
        </div>

        {/* TODO: Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* TODO: Notification Button */}
          {/*
            Create a notification button:
            - BellIcon inside
            - Red badge indicator (small red circle)
            - data-testid="notification-button"
          */}

          {/* TODO: User Avatar (Desktop Only) */}
          {/*
            Create a user avatar:
            - Only visible on desktop (hidden lg:flex)
            - Circular avatar with initials "JD"
            - data-testid="user-avatar"
          */}
        </div>
      </div>
    </header>
  );
}

export default Header;

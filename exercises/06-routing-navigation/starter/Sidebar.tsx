"use client";

/**
 * Sidebar Component - Starter Template
 *
 * TODO: Build a responsive sidebar navigation component.
 *
 * Features to implement:
 * 1. Display logo and navigation links
 * 2. Highlight active navigation item
 * 3. Mobile responsive (collapsible drawer)
 * 4. Toggle button for mobile menu
 *
 * Required imports:
 * - useState from "react"
 * - NavLink from "./NavLink"
 */

import { useState } from "react";
import NavLink from "./NavLink";

/**
 * Navigation item configuration
 */
export interface NavItem {
  href: string;
  label: string;
  icon?: React.ReactNode;
  exact?: boolean;
}

/**
 * Default navigation items for the dashboard
 */
export const defaultNavItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", exact: true },
  { href: "/wallet", label: "Wallet" },
  { href: "/transactions", label: "Transactions" },
  { href: "/services", label: "Services" },
  { href: "/settings", label: "Settings" },
];

export interface SidebarProps {
  /** Navigation items to display */
  navItems?: NavItem[];
  /** Logo element or text */
  logo?: React.ReactNode;
  /** Additional CSS classes for the sidebar container */
  className?: string;
}

/**
 * Sidebar - A responsive navigation sidebar
 *
 * TODO: Implement the component with these requirements:
 *
 * 1. Desktop (default):
 *    - Fixed width sidebar (w-64)
 *    - Always visible
 *    - Contains logo at top, navigation links below
 *
 * 2. Mobile:
 *    - Hidden by default
 *    - Slide-out drawer when open
 *    - Overlay background when open
 *    - Toggle button to open/close
 *
 * 3. State management:
 *    - Track isOpen state for mobile menu
 *    - Close menu when clicking overlay
 *    - Close menu when clicking a nav link (optional)
 */
export default function Sidebar({
  navItems = defaultNavItems,
  logo = "RizPay",
  className,
}: SidebarProps) {
  // TODO: Add state for mobile menu open/closed
  const [isOpen, setIsOpen] = useState(false);

  // TODO: Implement toggle function
  const toggleSidebar = () => {
    // Your code here
  };

  // TODO: Implement close function (for overlay click)
  const closeSidebar = () => {
    // Your code here
  };

  return (
    <>
      {/* TODO: Mobile Toggle Button (visible only on mobile) */}
      {/*
        Requirements:
        - Fixed position at top-left
        - Only visible on mobile (md:hidden)
        - Hamburger icon when closed, X icon when open
        - Calls toggleSidebar on click
      */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md md:hidden"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {/* TODO: Add hamburger/close icon */}
        <span className="block w-6 h-0.5 bg-gray-600 mb-1.5"></span>
        <span className="block w-6 h-0.5 bg-gray-600 mb-1.5"></span>
        <span className="block w-6 h-0.5 bg-gray-600"></span>
      </button>

      {/* TODO: Mobile Overlay (visible only when sidebar is open on mobile) */}
      {/*
        Requirements:
        - Fixed position covering entire screen
        - Semi-transparent black background
        - Only visible when isOpen is true AND on mobile
        - Clicking it closes the sidebar
      */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* TODO: Sidebar Container */}
      {/*
        Requirements:
        - Desktop: Fixed position, always visible, w-64
        - Mobile: Transform translate based on isOpen state
        - White background, border on right side
        - Flex column layout
      */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200
          flex flex-col z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          ${className || ""}
        `}
      >
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-green-600">{logo}</h1>
        </div>

        {/* TODO: Navigation Links */}
        {/*
          Requirements:
          - Use NavLink component for each item
          - Pass href, exact, and icon props
          - Display label as children
          - Add padding and spacing
        */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {/* TODO: Map over navItems and render NavLink for each */}
            {navItems.map((item) => (
              <li key={item.href}>
                {/* Replace with NavLink component */}
                <a href={item.href} className="block px-4 py-2">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer Section (optional) */}
        <div className="p-4 border-t border-gray-200">
          <p className="text-sm text-gray-500 text-center">v1.0.0</p>
        </div>
      </aside>
    </>
  );
}

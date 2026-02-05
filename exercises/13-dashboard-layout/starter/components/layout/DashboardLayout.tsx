"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";

/**
 * DashboardLayout Component - Starter Template
 *
 * TODO: Build the main dashboard layout wrapper that:
 * 1. Manages mobile navigation state
 * 2. Renders the sidebar (hidden on mobile, fixed on desktop)
 * 3. Renders the header with mobile menu toggle
 * 4. Renders the mobile navigation drawer
 * 5. Wraps children in a responsive main content area
 *
 * Layout Structure:
 * +--------------------------------------------------+
 * |                    Header                         |
 * +----------+---------------------------------------+
 * |          |                                       |
 * | Sidebar  |           Main Content                |
 * | (Desktop)|           (children)                  |
 * |          |                                       |
 * +----------+---------------------------------------+
 *
 * Mobile: Sidebar is hidden, Header has menu toggle, MobileNav is a drawer
 * Desktop: Sidebar is fixed 256px, content has left padding
 */

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  // TODO: Initialize state for mobile navigation open/close
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  /**
   * TODO: Implement handler to open mobile nav
   * This will be passed to Header's onMenuClick prop
   */
  const handleOpenMobileNav = () => {
    // Your code here
  };

  /**
   * TODO: Implement handler to close mobile nav
   * This will be passed to MobileNav's onClose prop
   */
  const handleCloseMobileNav = () => {
    // Your code here
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="dashboard-layout">
      {/* TODO: Mobile Navigation Drawer */}
      {/*
        Render MobileNav component with:
        - isOpen={mobileNavOpen}
        - onClose={handleCloseMobileNav}
      */}

      {/* TODO: Desktop Sidebar */}
      {/*
        Render Sidebar component with className:
        - hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-64 lg:flex-col
        This hides it on mobile and shows it fixed on desktop
      */}

      {/* TODO: Main Content Area */}
      {/*
        Create a wrapper div with:
        - lg:pl-64 (padding-left for sidebar on desktop)
        Inside this wrapper:
        1. Header with onMenuClick={handleOpenMobileNav}
        2. main element with:
           - py-6 px-4 sm:px-6 lg:px-8
           - mx-auto max-w-7xl
           - Contains {children}
      */}
    </div>
  );
}

export default DashboardLayout;

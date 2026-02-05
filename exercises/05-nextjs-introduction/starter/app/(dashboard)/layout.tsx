/**
 * Dashboard Layout - Starter Template
 *
 * TODO: Create a layout for the dashboard section
 *
 * Requirements:
 * 1. Create a two-column layout with:
 *    - Sidebar (fixed width) with navigation links
 *    - Main content area (flexible) for children
 *
 * 2. Sidebar should include:
 *    - Dashboard logo or title
 *    - Navigation links: Dashboard, Wallet, Transactions, Settings
 *    - Each link should go to the appropriate route
 *
 * Note: This layout wraps all pages in the (dashboard) route group
 */

// TODO: Import Link from next/link

// Define navigation items for the sidebar
const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/wallet", label: "Wallet" },
  { href: "/transactions", label: "Transactions" },
  { href: "/settings", label: "Settings" },
];

// TODO: Create and export the DashboardLayout component
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Return JSX with sidebar and main content area
  // Use flexbox or grid for the two-column layout
  throw new Error("Not implemented");
}

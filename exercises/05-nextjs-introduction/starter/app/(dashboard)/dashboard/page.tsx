/**
 * Dashboard Page - Starter Template
 *
 * TODO: Create the main dashboard page
 *
 * Requirements:
 * 1. Export metadata with title "Dashboard | RizPay"
 * 2. Display dashboard content with:
 *    - Page heading: "Dashboard"
 *    - Stats cards showing: Wallet Balance, Total Transactions, This Month
 *    - Quick actions section with buttons for common tasks
 *
 * This is a Server Component - no "use client" needed
 */

import type { Metadata } from "next";

// TODO: Export metadata for this page
export const metadata: Metadata = {
  // Your code here
};

// Sample stats data (in real app, this would come from a database)
const stats = [
  { label: "Wallet Balance", value: "0.00", prefix: "N" },
  { label: "Total Transactions", value: "0", prefix: "" },
  { label: "This Month", value: "0.00", prefix: "N" },
];

// Quick action buttons
const quickActions = ["Buy Airtime", "Buy Data", "Pay Electricity", "Pay Cable"];

// TODO: Create and export the DashboardPage component
export default function DashboardPage() {
  // TODO: Return JSX with:
  // - Page heading
  // - Stats cards grid
  // - Quick actions section
  throw new Error("Not implemented");
}

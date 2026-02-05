/**
 * Root Layout - Starter Template
 *
 * TODO: Create the root layout for the application
 *
 * Requirements:
 * 1. Export metadata with title and description
 * 2. Return valid HTML structure with <html> and <body>
 * 3. Render children in the body
 * 4. Add a header with navigation links
 * 5. Add a footer with copyright text
 *
 * Metadata should include:
 * - title: "RizPay - Bill Payment Platform"
 * - description: "Pay bills easily - Airtime, Data, Electricity, Cable TV"
 */

import type { Metadata } from "next";

// TODO: Export metadata object with title and description
export const metadata: Metadata = {
  // Your code here
};

// TODO: Define the RootLayout component
// It should receive children prop and return the HTML structure
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Return the HTML structure
  // Include: <html>, <body>, header with nav, main with children, footer
  throw new Error("Not implemented");
}

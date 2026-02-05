/**
 * Services Page - Starter Template
 *
 * TODO: Create the services listing page
 *
 * Requirements:
 * 1. Export metadata with title "Services | RizPay"
 * 2. Display a list of available services:
 *    - Airtime, Data, Electricity, Cable TV
 *    - Each service should link to its detail page
 *
 * Use Link component for navigation to service detail pages
 */

import type { Metadata } from "next";

// TODO: Import Link from next/link

// TODO: Export metadata for this page
export const metadata: Metadata = {
  // Your code here
};

// Services data
const services = [
  {
    id: "airtime",
    name: "Airtime",
    description: "Top up your phone with airtime",
  },
  {
    id: "data",
    name: "Data",
    description: "Purchase data bundles for browsing",
  },
  {
    id: "electricity",
    name: "Electricity",
    description: "Pay your electricity bills",
  },
  {
    id: "cable",
    name: "Cable TV",
    description: "Subscribe to your favorite TV packages",
  },
];

// TODO: Create and export the ServicesPage component
export default function ServicesPage() {
  // TODO: Return JSX with:
  // - Page heading: "Our Services"
  // - Grid of service cards with links to /services/[service]
  throw new Error("Not implemented");
}

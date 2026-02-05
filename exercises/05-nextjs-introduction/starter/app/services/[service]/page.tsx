/**
 * Dynamic Service Page - Starter Template
 *
 * TODO: Create a dynamic page for individual services
 *
 * Requirements:
 * 1. Use async params (Next.js 16 pattern)
 * 2. Implement generateMetadata for dynamic titles
 * 3. Display service-specific content based on the route parameter
 *
 * Valid services: airtime, data, electricity, cable
 *
 * In Next.js 16, params is a Promise that must be awaited
 */

import type { Metadata } from "next";

// Type for the page props with async params
type Props = {
  params: Promise<{ service: string }>;
};

// Service details (in real app, this might come from a database)
const serviceDetails: Record<
  string,
  { name: string; description: string; features: string[] }
> = {
  airtime: {
    name: "Airtime",
    description: "Top up your phone with airtime instantly",
    features: ["All networks supported", "Instant delivery", "24/7 availability"],
  },
  data: {
    name: "Data",
    description: "Purchase data bundles for internet access",
    features: ["Multiple plans available", "All networks", "Auto-renewal options"],
  },
  electricity: {
    name: "Electricity",
    description: "Pay your electricity bills easily",
    features: ["All discos supported", "Prepaid & postpaid", "Instant token"],
  },
  cable: {
    name: "Cable TV",
    description: "Subscribe to your favorite TV packages",
    features: ["DSTV, GOTV, Startimes", "All packages", "Instant activation"],
  },
};

/**
 * TODO: Implement generateMetadata function
 *
 * This function generates dynamic metadata based on the service parameter.
 * Remember to await params since it's a Promise in Next.js 16.
 *
 * Return: { title: "ServiceName | RizPay" }
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // TODO: Await params, get service name, return metadata
  throw new Error("Not implemented");
}

/**
 * TODO: Create and export the ServicePage component
 *
 * Remember: params is a Promise in Next.js 16, so use async/await
 */
export default async function ServicePage({ params }: Props) {
  // TODO: Await params to get the service parameter
  // TODO: Look up service details from serviceDetails object
  // TODO: Return JSX with service name, description, and features list
  throw new Error("Not implemented");
}

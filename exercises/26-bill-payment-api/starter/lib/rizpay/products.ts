/**
 * RizPay Products API - Starter Template
 *
 * This module provides functions to fetch available products from the RizPay API.
 * Products include airtime, data plans, electricity, and cable TV packages.
 *
 * TODO: Implement the product fetching functions.
 */
import { rizpayRequest } from "./client";

/**
 * Airtime product from RizPay API
 */
export interface AirtimeProduct {
  id: string;
  name: string;
  type: "airtime";
  network: string;
  min_amount: string;
  max_amount: string;
  fee: string;
}

/**
 * Data plan product from RizPay API
 */
export interface DataPlanProduct {
  id: string;
  name: string;
  type: "data";
  network: string;
  bundle_size: string;
  bundle_type: "daily" | "weekly" | "monthly";
  duration: string;
  amount: string;
  fee: string;
}

/**
 * Electricity product from RizPay API
 */
export interface ElectricityProduct {
  id: string;
  name: string;
  type: "electricity";
  distributor: string;
  meter_type: "prepaid" | "postpaid";
  min_amount: string;
  max_amount: string;
  fee: string;
}

/**
 * Cable TV product from RizPay API
 */
export interface CableTVProduct {
  id: string;
  name: string;
  type: "cabletv";
  provider: string;
  package: string;
  amount: string;
  fee: string;
}

/**
 * TODO: Get airtime products for a network
 *
 * Requirements:
 * - Endpoint: GET /products/airtimes
 * - If network is provided, add ?network={network} query parameter
 * - Return array of AirtimeProduct
 *
 * @param network - Optional network filter (e.g., "MTN", "AIRTEL")
 * @returns Array of airtime products
 */
export async function getAirtimeProducts(
  network?: string
): Promise<AirtimeProduct[]> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Get data plans for a network
 *
 * Requirements:
 * - Endpoint: GET /products/dataplans
 * - If network is provided, add network query parameter
 * - If bundleType is provided, add bundle_type query parameter
 * - Use URLSearchParams to build query string
 * - Return array of DataPlanProduct
 *
 * @param network - Optional network filter
 * @param bundleType - Optional bundle type filter (daily, weekly, monthly)
 * @returns Array of data plan products
 */
export async function getDataPlans(
  network?: string,
  bundleType?: string
): Promise<DataPlanProduct[]> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Get electricity products for a distributor
 *
 * Requirements:
 * - Endpoint: GET /products/electricity
 * - If distributor is provided, add ?distributor={distributor} query parameter
 * - Return array of ElectricityProduct
 *
 * @param distributor - Optional distributor filter (e.g., "IKEDC", "EKEDC")
 * @returns Array of electricity products
 */
export async function getElectricityProducts(
  distributor?: string
): Promise<ElectricityProduct[]> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Get cable TV packages for a provider
 *
 * Requirements:
 * - Endpoint: GET /products/cabletv
 * - If provider is provided, add ?provider={provider} query parameter
 * - Return array of CableTVProduct
 *
 * @param provider - Optional provider filter (e.g., "DSTV", "GOTV")
 * @returns Array of cable TV products
 */
export async function getCableTVPackages(
  provider?: string
): Promise<CableTVProduct[]> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

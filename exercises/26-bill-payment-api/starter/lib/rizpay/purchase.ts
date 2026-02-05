/**
 * RizPay Purchase API - Starter Template
 *
 * This module provides functions to make purchases through the RizPay API.
 * All purchases go through POST /purchases with different parameters.
 *
 * TODO: Implement the purchase functions.
 */
import { rizpayRequest, generateReference } from "./client";

/**
 * Purchase response from RizPay API
 */
export interface PurchaseResponse {
  id: string;
  external_reference: string;
  product_id: string;
  amount: string;
  fee: string;
  total: string;
  status: "pending" | "successful" | "failed";
  phone_number?: string;
  meter_number?: string;
  smart_number?: string;
  token?: string; // For prepaid electricity
  units?: string; // For electricity (e.g., "45.5 kWh")
  new_package?: string; // For cable TV
  new_due_date?: string; // For cable TV
  created_at: string;
  completed_at?: string;
}

/**
 * TODO: Purchase airtime
 *
 * Requirements:
 * - Endpoint: POST /purchases
 * - Body: { product_id, phone_number, amount, external_reference }
 * - Generate a unique external_reference using generateReference()
 * - Return PurchaseResponse
 *
 * @param productId - The airtime product ID
 * @param phoneNumber - The phone number to credit
 * @param amount - The amount to purchase
 * @returns Purchase response with transaction details
 */
export async function purchaseAirtime(
  productId: string,
  phoneNumber: string,
  amount: string
): Promise<PurchaseResponse> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Purchase data plan
 *
 * Requirements:
 * - Endpoint: POST /purchases
 * - Body: { product_id, phone_number, external_reference }
 * - Note: Amount is determined by the plan, not specified in request
 * - Generate a unique external_reference using generateReference()
 * - Return PurchaseResponse
 *
 * @param productId - The data plan product ID
 * @param phoneNumber - The phone number to credit
 * @returns Purchase response with transaction details
 */
export async function purchaseData(
  productId: string,
  phoneNumber: string
): Promise<PurchaseResponse> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Purchase electricity
 *
 * Requirements:
 * - Endpoint: POST /purchases
 * - Body: { product_id, meter_number, amount, phone_number, external_reference }
 * - Generate a unique external_reference using generateReference()
 * - Return PurchaseResponse (may include token for prepaid meters)
 *
 * @param productId - The electricity product ID
 * @param meterNumber - The meter number to credit
 * @param amount - The amount to purchase
 * @param phoneNumber - Phone number to send token/receipt
 * @returns Purchase response with transaction details
 */
export async function purchaseElectricity(
  productId: string,
  meterNumber: string,
  amount: string,
  phoneNumber: string
): Promise<PurchaseResponse> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Subscribe to cable TV
 *
 * Requirements:
 * - Endpoint: POST /purchases
 * - Body: { product_id, smart_number, phone_number, external_reference }
 * - Note: Amount is determined by the package, not specified in request
 * - Generate a unique external_reference using generateReference()
 * - Return PurchaseResponse
 *
 * @param productId - The cable TV package product ID
 * @param smartNumber - The smart card/decoder number
 * @param phoneNumber - Phone number to send receipt
 * @returns Purchase response with transaction details
 */
export async function purchaseCable(
  productId: string,
  smartNumber: string,
  phoneNumber: string
): Promise<PurchaseResponse> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Check purchase status
 *
 * Requirements:
 * - Endpoint: GET /purchases/{purchaseId}
 * - Return PurchaseResponse with current status
 *
 * @param purchaseId - The RizPay purchase ID
 * @returns Current purchase status
 */
export async function getPurchaseStatus(
  purchaseId: string
): Promise<PurchaseResponse> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * RizPay Verification API - Starter Template
 *
 * This module provides functions to verify meter numbers and smart card numbers
 * before making purchases. Verification is required for electricity and cable TV.
 *
 * TODO: Implement the verification functions.
 */
import { rizpayRequest } from "./client";

/**
 * Meter verification response from RizPay API
 */
export interface MeterVerification {
  verified: boolean;
  customer_name: string;
  customer_address: string;
  meter_type: "prepaid" | "postpaid";
  meter_number: string;
}

/**
 * Smart card verification response from RizPay API
 */
export interface SmartCardVerification {
  verified: boolean;
  customer_name: string;
  smart_number: string;
  current_package: string;
  due_date: string;
}

/**
 * TODO: Verify electricity meter before purchase
 *
 * Requirements:
 * - Endpoint: POST /purchases/verify
 * - Body: { product_id, meter_number }
 * - Return MeterVerification if successful
 * - Return null if verification fails (catch errors)
 *
 * @param productId - The electricity product ID
 * @param meterNumber - The meter number to verify
 * @returns Verification result or null if invalid
 */
export async function verifyMeter(
  productId: string,
  meterNumber: string
): Promise<MeterVerification | null> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Verify cable TV smart card/decoder before purchase
 *
 * Requirements:
 * - Endpoint: POST /purchases/verify
 * - Body: { product_id, smart_number }
 * - Return SmartCardVerification if successful
 * - Return null if verification fails (catch errors)
 *
 * @param productId - The cable TV product ID
 * @param smartNumber - The smart card/decoder number to verify
 * @returns Verification result or null if invalid
 */
export async function verifySmartCard(
  productId: string,
  smartNumber: string
): Promise<SmartCardVerification | null> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

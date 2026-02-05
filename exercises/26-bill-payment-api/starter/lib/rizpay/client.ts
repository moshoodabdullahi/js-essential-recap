/**
 * RizPay API Client - Starter Template
 *
 * This module provides the core API client for communicating with the RizPay API.
 * It handles authentication, request formatting, and response parsing.
 *
 * TODO: Implement the API client functions.
 */
import "server-only";

const RIZPAY_API_URL = process.env.RIZPAY_API_URL!;
const RIZPAY_API_KEY = process.env.RIZPAY_API_KEY!;

/**
 * RizPay API response structure
 * All responses from the API follow this format.
 */
export interface RizPayResponse<T = unknown> {
  status: {
    code: number;
    message: string;
  };
  data: T;
}

/**
 * TODO: Implement the generic request function for all RizPay API calls
 *
 * Requirements:
 * - Build the full URL by combining RIZPAY_API_URL with the endpoint
 * - Set the Content-Type header to "application/json"
 * - Set the Authorization header to "Bearer {RIZPAY_API_KEY}"
 * - Parse the response as JSON
 * - Check if status.code >= 400 and throw an Error with status.message
 * - Return the data property from the response
 *
 * @param endpoint - The API endpoint (e.g., "/products/airtimes")
 * @param options - Optional fetch options (method, body, headers)
 * @returns The data property from the API response
 */
export async function rizpayRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

/**
 * TODO: Generate external reference for duplicate prevention
 *
 * Requirements:
 * - Must be exactly 16 characters
 * - First 10 characters: Unix timestamp in seconds (Math.floor(Date.now() / 1000))
 * - Last 6 characters: Random alphanumeric (A-Z, a-z, 0-9)
 *
 * Example output: "1736234400A1B2C3"
 *
 * @returns A 16-character external reference string
 */
export function generateReference(): string {
  // TODO: Implement this function
  throw new Error("Not implemented");
}

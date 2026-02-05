/**
 * Validation Schemas - Starter Template
 *
 * TODO: Implement Zod validation schemas for bill payment forms.
 * These schemas will be used by Server Actions to validate form data.
 */

import { z } from "zod";

/**
 * TODO: Create a Nigerian phone number schema
 *
 * Requirements:
 * - Must be a string
 * - Must match the pattern for Nigerian phone numbers: 0[789][01]\d{8}
 * - Should have a custom error message: "Invalid Nigerian phone number"
 *
 * Examples of valid numbers: 08012345678, 09012345678, 07012345678
 */
export const phoneNumberSchema = z.string(); // Replace with your implementation

/**
 * TODO: Create the airtime purchase validation schema
 *
 * Fields:
 * - network: Must be one of "mtn", "airtel", "glo", "9mobile" (use z.enum)
 * - phone: Use the phoneNumberSchema defined above
 * - amount: Number between 50 (min) and 50000 (max)
 *   - Min error: "Minimum amount is 50"
 *   - Max error: "Maximum amount is 50,000"
 */
export const airtimeSchema = z.object({
  // Your code here
  network: z.string(),
  phone: z.string(),
  amount: z.number(),
});

/**
 * TODO: Create the electricity payment validation schema
 *
 * Fields:
 * - disco: String, minimum 1 character with error "Please select a distribution company"
 * - meterNumber: String, between 11 and 13 characters
 * - meterType: Must be either "prepaid" or "postpaid" (use z.enum)
 * - amount: Number between 1000 (min) and 500000 (max)
 *   - Min error: "Minimum amount is 1,000"
 *   - Max error: "Maximum amount is 500,000"
 */
export const electricitySchema = z.object({
  // Your code here
  disco: z.string(),
  meterNumber: z.string(),
  meterType: z.string(),
  amount: z.number(),
});

/**
 * Network options for airtime/data (provided for you)
 */
export const NETWORKS = ["mtn", "airtel", "glo", "9mobile"] as const;
export type Network = (typeof NETWORKS)[number];

/**
 * Distribution companies (provided for you)
 */
export const DISCOS = [
  { id: "ikedc", name: "Ikeja Electric" },
  { id: "ekedc", name: "Eko Electric" },
  { id: "aedc", name: "Abuja Electric" },
  { id: "phed", name: "Port Harcourt Electric" },
  { id: "kedco", name: "Kano Electric" },
] as const;

/**
 * Meter types (provided for you)
 */
export const METER_TYPES = ["prepaid", "postpaid"] as const;
export type MeterType = (typeof METER_TYPES)[number];

/**
 * Infer types from schemas (will work once schemas are complete)
 */
export type AirtimeInput = z.infer<typeof airtimeSchema>;
export type ElectricityInput = z.infer<typeof electricitySchema>;

/**
 * Validation Schemas - Starter Template
 *
 * TODO: Define Zod validation schemas for electricity and cable TV payments.
 */

import { z } from "zod";

/**
 * Nigerian phone number regex
 * Matches: 08012345678, 07012345678, 09012345678
 * Pattern: starts with 0, followed by 7, 8, or 9, then 0 or 1, then 8 more digits
 */
const nigerianPhoneRegex = /^0[789][01]\d{8}$/;

/**
 * TODO: Define ElectricitySchema
 *
 * Validates electricity payment requests:
 * - disco: string, min 1 char (distribution company ID)
 * - meterNumber: string, min 11 chars, max 15 chars
 * - meterType: enum of 'prepaid' or 'postpaid'
 * - phone: string, matches Nigerian phone format
 * - amount: number, min 1000, max 500000
 */
export const ElectricitySchema = z.object({
  // Your code here
});

/**
 * TODO: Define CableSchema
 *
 * Validates cable TV subscription requests:
 * - provider: enum of 'dstv', 'gotv', 'startimes'
 * - smartCardNumber: string, min 10 chars, max 15 chars
 * - packageId: string, min 1 char
 * - phone: string, matches Nigerian phone format
 * - amount: number, positive
 */
export const CableSchema = z.object({
  // Your code here
});

/**
 * TODO: Define MeterVerificationSchema
 *
 * Validates meter verification requests:
 * - product_id: string, min 1 char (disco ID)
 * - meter_number: string, min 11 chars, max 15 chars
 * - meter_type: enum of 'prepaid' or 'postpaid'
 */
export const MeterVerificationSchema = z.object({
  // Your code here
});

/**
 * TODO: Define SmartCardVerificationSchema
 *
 * Validates smart card verification requests:
 * - product_id: string, min 1 char (provider ID)
 * - smart_card_number: string, min 10 chars, max 15 chars
 */
export const SmartCardVerificationSchema = z.object({
  // Your code here
});

/**
 * Export inferred types from schemas
 */
export type ElectricityInput = z.infer<typeof ElectricitySchema>;
export type CableInput = z.infer<typeof CableSchema>;
export type MeterVerificationInput = z.infer<typeof MeterVerificationSchema>;
export type SmartCardVerificationInput = z.infer<
  typeof SmartCardVerificationSchema
>;

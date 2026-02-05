/**
 * Transaction Type System - Starter Template
 *
 * TODO: Define TypeScript types and interfaces for a transaction system.
 * This will be used by the TransactionForm component.
 */

/**
 * TODO: Define TransactionType as a union type
 * Should include: 'airtime' | 'data' | 'electricity' | 'cable'
 *
 * Currently set to string - replace with the specific union type
 */
export type TransactionType = "airtime" | "data" | "electricity" | "cable"; // This one is done for you as an example

/**
 * TODO: Define TransactionStatus as a union type
 * Should include: 'pending' | 'processing' | 'completed' | 'failed'
 */
export type TransactionStatus = string; // Replace with union type

/**
 * TODO: Define the Transaction interface
 *
 * Required properties:
 * - id: string
 * - type: TransactionType
 * - amount: number
 * - status: TransactionStatus
 * - createdAt: Date
 * - updatedAt: Date
 *
 * Optional properties (use ?):
 * - phoneNumber: string (for airtime/data)
 * - meterNumber: string (for electricity)
 * - decoderNumber: string (for cable)
 * - provider: string
 */
export interface Transaction {
  // Required properties
  id: string;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
  createdAt: Date;
  updatedAt: Date;
  // Optional properties - TODO: verify these are marked as optional with ?
  phoneNumber?: string;
  meterNumber?: string;
  decoderNumber?: string;
  provider?: string;
}

/**
 * TODO: Define CreateTransactionInput interface
 *
 * This is what the form will submit. It should NOT include:
 * - id (auto-generated)
 * - status (starts as 'pending')
 * - createdAt/updatedAt (auto-generated)
 *
 * Required:
 * - type: TransactionType
 * - amount: number
 *
 * Optional:
 * - phoneNumber, meterNumber, decoderNumber, provider
 */
export interface CreateTransactionInput {
  // Required properties
  type: TransactionType;
  amount: number;
  // Optional properties - TODO: verify these are marked as optional with ?
  phoneNumber?: string;
  meterNumber?: string;
  decoderNumber?: string;
  provider?: string;
}

/**
 * TODO: Define a generic ApiResponse<T> interface
 *
 * Properties:
 * - success: boolean
 * - data?: T (optional, contains the response data)
 * - message?: string (optional, for error/success messages)
 * - errors?: Record<string, string[]> (optional, field-specific errors)
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

/**
 * TODO: Define ProcessTransaction function type
 *
 * A function that:
 * - Takes CreateTransactionInput as parameter
 * - Returns Promise<ApiResponse<Transaction>>
 */
// TODO: Define as a function type that takes CreateTransactionInput and returns Promise<ApiResponse<Transaction>>
export type ProcessTransaction = (
  input: CreateTransactionInput
) => Promise<ApiResponse<Transaction>>;

/**
 * TODO: Define TransactionFormState interface
 *
 * This represents the form's internal state.
 * All fields are strings (form inputs return strings).
 *
 * Properties:
 * - type: TransactionType
 * - amount: string
 * - phoneNumber: string
 * - meterNumber: string
 * - decoderNumber: string
 * - provider: string
 */
export interface TransactionFormState {
  // TODO: Add all form field properties as strings
  type: TransactionType;
  amount: string;
  phoneNumber: string;
  meterNumber: string;
  decoderNumber: string;
  provider: string;
}

/**
 * TODO: Define FormErrors type
 *
 * Use Partial<Record<...>> to create a type where each key
 * from TransactionFormState can optionally have a string error message.
 *
 * Hint: Partial<Record<keyof TransactionFormState, string>>
 */
// TODO: Use Partial<Record<keyof TransactionFormState, string>> to define error messages per field
export type FormErrors = Partial<Record<keyof TransactionFormState, string>>;

/**
 * Provider options per transaction type (provided for you)
 */
export const PROVIDERS: Record<TransactionType, readonly string[]> = {
  airtime: ["MTN", "Airtel", "Glo", "9mobile"] as const,
  data: ["MTN", "Airtel", "Glo", "9mobile"] as const,
  electricity: ["IKEDC", "EKEDC", "AEDC", "PHED", "KEDCO"] as const,
  cable: ["DSTV", "GOtv", "Startimes"] as const,
};

/**
 * TODO: Implement type guard function
 *
 * Returns true if the value is a valid TransactionType
 * Hint: Use Array.includes() to check
 */
export function isTransactionType(value: string): value is TransactionType {
  // TODO: Check if value is one of the valid TransactionType values
  // Hint: Use ['airtime', 'data', 'electricity', 'cable'].includes(value)
  return false; // Replace with actual check
}

/**
 * TODO: Implement type guard function
 *
 * Returns true if the value is a valid TransactionStatus
 */
export function isTransactionStatus(value: string): value is TransactionStatus {
  // Your code here
  return false;
}

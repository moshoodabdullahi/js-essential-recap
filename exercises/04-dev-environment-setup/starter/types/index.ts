/**
 * Type Definitions - Starter Template
 *
 * TODO: Define the types and interfaces for the RizPay application.
 * These types will be used throughout the project for type safety.
 */

// ============================================================================
// Transaction Types
// ============================================================================

/**
 * TODO: Define TransactionType
 *
 * Create a union type for the different transaction categories:
 * - "airtime" - Mobile airtime purchases
 * - "data" - Mobile data purchases
 * - "electricity" - Electricity bill payments
 * - "cable" - Cable TV subscriptions
 */
export type TransactionType = unknown; // Replace 'unknown' with your implementation

/**
 * TODO: Define TransactionStatus
 *
 * Create a union type for transaction statuses:
 * - "pending" - Transaction is waiting to be processed
 * - "processing" - Transaction is being processed
 * - "completed" - Transaction was successful
 * - "failed" - Transaction failed
 */
export type TransactionStatus = unknown; // Replace 'unknown' with your implementation

// ============================================================================
// User Interface
// ============================================================================

/**
 * TODO: Define User interface
 *
 * Properties:
 * - id: string (required) - Unique user identifier
 * - name: string (required) - User's full name
 * - email: string (required) - User's email address
 * - phone: string (optional) - User's phone number
 * - createdAt: Date (required) - When the user was created
 */
export interface User {
  // Add your properties here
}

// ============================================================================
// Transaction Interface
// ============================================================================

/**
 * TODO: Define Transaction interface
 *
 * Properties:
 * - id: string (required) - Unique transaction identifier
 * - type: TransactionType (required) - Type of transaction
 * - amount: number (required) - Transaction amount in Naira
 * - status: TransactionStatus (required) - Current status
 * - userId: string (required) - ID of user who made the transaction
 * - metadata: Record<string, unknown> (optional) - Additional data
 * - createdAt: Date (required) - When transaction was created
 * - updatedAt: Date (required) - When transaction was last updated
 */
export interface Transaction {
  // Add your properties here
}

// ============================================================================
// API Response Type
// ============================================================================

/**
 * TODO: Define ApiResponse generic type
 *
 * This is a generic type that wraps API responses.
 * The generic parameter T represents the data type.
 *
 * Properties:
 * - success: boolean (required) - Whether the request succeeded
 * - data: T (optional) - The response data
 * - message: string (optional) - Human-readable message
 * - errors: Record<string, string[]> (optional) - Validation errors
 */
export interface ApiResponse<T> {
  // Add your properties here
}

// ============================================================================
// Wallet Interface
// ============================================================================

/**
 * TODO: Define Wallet interface
 *
 * Properties:
 * - id: string (required) - Unique wallet identifier
 * - userId: string (required) - Owner's user ID
 * - balance: number (required) - Current balance in Naira
 * - currency: string (required) - Currency code (e.g., "NGN")
 * - createdAt: Date (required) - When wallet was created
 * - updatedAt: Date (required) - When wallet was last updated
 */
export interface Wallet {
  // Add your properties here
}

// ============================================================================
// Service Provider Types
// ============================================================================

/**
 * TODO: Define NetworkProvider type
 *
 * Union type for Nigerian mobile network providers:
 * - "mtn"
 * - "airtel"
 * - "glo"
 * - "9mobile"
 */
export type NetworkProvider = unknown; // Replace 'unknown' with your implementation

/**
 * TODO: Define ElectricityDisco type
 *
 * Union type for electricity distribution companies:
 * - "ikeja" - Ikeja Electric
 * - "eko" - Eko Electricity
 * - "ibadan" - Ibadan Electricity
 * - "abuja" - Abuja Electricity
 * - "kano" - Kano Electricity
 * - "portharcourt" - Port Harcourt Electricity
 */
export type ElectricityDisco = unknown; // Replace 'unknown' with your implementation

/**
 * TODO: Define CableProvider type
 *
 * Union type for cable TV providers:
 * - "dstv"
 * - "gotv"
 * - "startimes"
 */
export type CableProvider = unknown; // Replace 'unknown' with your implementation

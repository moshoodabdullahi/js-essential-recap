/**
 * RizPay Database Types - Starter Template
 *
 * TODO: Create TypeScript types that match the database schema.
 * These types will be used throughout the application for type safety.
 */

// ============================================================================
// ENUMS / UNION TYPES
// ============================================================================

/**
 * TODO: Define ProductCategory as a union type
 *
 * Should match: 'airtime' | 'data' | 'electricity' | 'cable' | 'internet' | 'education' | 'betting' | 'other'
 */
export type ProductCategory = unknown; // Replace with your implementation

/**
 * TODO: Define ProductStatus as a union type
 *
 * Should match: 'active' | 'inactive' | 'coming_soon'
 */
export type ProductStatus = unknown; // Replace with your implementation

/**
 * TODO: Define TransactionType as a union type
 *
 * Should match: 'credit' | 'debit' | 'transfer' | 'reversal'
 */
export type TransactionType = unknown; // Replace with your implementation

/**
 * TODO: Define TransactionStatus as a union type
 *
 * Should match: 'pending' | 'processing' | 'completed' | 'failed' | 'reversed'
 */
export type TransactionStatus = unknown; // Replace with your implementation

/**
 * TODO: Define Currency as a union type
 *
 * Should match: 'NGN' | 'USD' | 'GBP'
 */
export type Currency = unknown; // Replace with your implementation

/**
 * TODO: Define KycLevel as a union type
 *
 * Should match: 0 | 1 | 2 (0: None, 1: Basic, 2: Full)
 */
export type KycLevel = unknown; // Replace with your implementation

// ============================================================================
// INTERFACES
// ============================================================================

/**
 * TODO: Define NotificationPreferences interface
 *
 * Properties:
 * - email: boolean
 * - push: boolean
 * - sms: boolean
 */
export interface NotificationPreferences {
  // Your code here
}

/**
 * TODO: Define User interface
 *
 * Required properties:
 * - id: string (UUID)
 * - auth_id: string (UUID)
 * - email: string
 * - full_name: string
 * - is_verified: boolean
 * - is_active: boolean
 * - kyc_level: KycLevel
 * - notification_preferences: NotificationPreferences
 * - created_at: string (ISO date string)
 * - updated_at: string
 *
 * Optional properties (use | null):
 * - phone: string | null
 * - avatar_url: string | null
 * - verification_token: string | null
 * - bvn: string | null
 * - bvn_verified: boolean | null
 * - last_login_at: string | null
 * - deleted_at: string | null
 */
export interface User {
  // Your code here
}

/**
 * TODO: Define Wallet interface
 *
 * Required properties:
 * - id: string
 * - user_id: string
 * - balance: number
 * - currency: Currency
 * - daily_limit: number
 * - transaction_limit: number
 * - is_active: boolean
 * - is_frozen: boolean
 * - pin_attempts: number
 * - created_at: string
 * - updated_at: string
 *
 * Optional properties:
 * - frozen_reason: string | null
 * - pin_hash: string | null
 * - pin_locked_until: string | null
 */
export interface Wallet {
  // Your code here
}

/**
 * TODO: Define Product interface
 *
 * Required properties:
 * - id: string
 * - name: string
 * - slug: string
 * - category: ProductCategory
 * - provider: string
 * - min_amount: number
 * - max_amount: number
 * - commission_rate: number
 * - display_order: number
 * - status: ProductStatus
 * - is_featured: boolean
 * - required_fields: string[]
 * - metadata: Record<string, unknown>
 * - created_at: string
 * - updated_at: string
 *
 * Optional properties:
 * - description: string | null
 * - provider_code: string | null
 * - fixed_amounts: number[] | null
 * - icon_url: string | null
 * - color: string | null
 */
export interface Product {
  // Your code here
}

/**
 * TODO: Define Transaction interface
 *
 * Required properties:
 * - id: string
 * - reference: string
 * - wallet_id: string
 * - user_id: string
 * - type: TransactionType
 * - status: TransactionStatus
 * - amount: number
 * - fee: number
 * - total_amount: number
 * - balance_before: number
 * - balance_after: number
 * - metadata: Record<string, unknown>
 * - created_at: string
 * - updated_at: string
 *
 * Optional properties:
 * - description: string | null
 * - narration: string | null
 * - product_id: string | null
 * - beneficiary_id: string | null
 * - provider_reference: string | null
 * - provider_response: Record<string, unknown> | null
 * - bill_account: string | null
 * - bill_data: Record<string, unknown> | null
 * - ip_address: string | null
 * - user_agent: string | null
 * - completed_at: string | null
 */
export interface Transaction {
  // Your code here
}

/**
 * TODO: Define Beneficiary interface
 *
 * Required properties:
 * - id: string
 * - user_id: string
 * - name: string
 * - account_number: string
 * - category: ProductCategory
 * - is_favorite: boolean
 * - usage_count: number
 * - metadata: Record<string, unknown>
 * - created_at: string
 * - updated_at: string
 *
 * Optional properties:
 * - product_id: string | null
 * - provider: string | null
 * - last_used_at: string | null
 */
export interface Beneficiary {
  // Your code here
}

// ============================================================================
// TYPE GUARDS
// ============================================================================

/**
 * TODO: Implement type guard for ProductCategory
 *
 * Returns true if value is a valid ProductCategory
 */
export function isProductCategory(value: string): value is ProductCategory {
  // Your code here
  return false;
}

/**
 * TODO: Implement type guard for ProductStatus
 *
 * Returns true if value is a valid ProductStatus
 */
export function isProductStatus(value: string): value is ProductStatus {
  // Your code here
  return false;
}

/**
 * TODO: Implement type guard for TransactionType
 *
 * Returns true if value is a valid TransactionType
 */
export function isTransactionType(value: string): value is TransactionType {
  // Your code here
  return false;
}

/**
 * TODO: Implement type guard for TransactionStatus
 *
 * Returns true if value is a valid TransactionStatus
 */
export function isTransactionStatus(value: string): value is TransactionStatus {
  // Your code here
  return false;
}

/**
 * TODO: Implement type guard for Currency
 *
 * Returns true if value is a valid Currency
 */
export function isCurrency(value: string): value is Currency {
  // Your code here
  return false;
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

/**
 * TODO: Define CreateUserInput type
 *
 * Use Omit to exclude auto-generated fields:
 * - id, created_at, updated_at, deleted_at, last_login_at
 *
 * Hint: Omit<User, 'id' | 'created_at' | ...>
 */
export type CreateUserInput = unknown; // Replace with your implementation

/**
 * TODO: Define UpdateUserInput type
 *
 * Use Partial to make all fields optional, excluding id
 *
 * Hint: Partial<Omit<User, 'id'>>
 */
export type UpdateUserInput = unknown; // Replace with your implementation

/**
 * TODO: Define CreateTransactionInput type
 *
 * Include only these fields:
 * - wallet_id: string
 * - type: TransactionType
 * - amount: number
 * - product_id?: string
 * - bill_account?: string
 * - bill_data?: Record<string, unknown>
 *
 * Other fields like reference, balance_before/after, etc. are calculated
 */
export type CreateTransactionInput = unknown; // Replace with your implementation

/**
 * TODO: Define TransactionWithProduct type
 *
 * Extends Transaction to include an optional product relation
 *
 * Hint: Transaction & { product?: Product }
 */
export type TransactionWithProduct = unknown; // Replace with your implementation

/**
 * TODO: Define UserWithWallet type
 *
 * Extends User to include an optional wallet relation
 *
 * Hint: User & { wallet?: Wallet }
 */
export type UserWithWallet = unknown; // Replace with your implementation

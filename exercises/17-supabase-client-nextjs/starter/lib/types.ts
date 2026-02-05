/**
 * Supabase Data Layer - Type Definitions
 *
 * These types represent the database schema for the RizPay platform.
 * They will be used throughout the exercise for type-safe queries.
 */

/**
 * Product categories available in the platform
 */
export type ProductCategory = "airtime" | "data" | "electricity" | "cable";

/**
 * Transaction status values
 */
export type TransactionStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed";

/**
 * Product interface - represents items users can purchase
 */
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  provider: string;
  min_amount: number;
  max_amount: number;
  status: "active" | "inactive";
  display_order: number;
  created_at: string;
}

/**
 * Wallet interface - represents user's wallet
 */
export interface Wallet {
  id: string;
  user_id: string;
  balance: number;
  currency: string;
  created_at: string;
  updated_at: string;
}

/**
 * Transaction interface - represents a completed or pending transaction
 */
export interface Transaction {
  id: string;
  wallet_id: string;
  product_id: string | null;
  amount: number;
  type: "credit" | "debit";
  status: TransactionStatus;
  reference: string;
  description: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}

/**
 * Transaction with product relation - used when fetching transactions with their product info
 */
export interface TransactionWithProduct extends Transaction {
  product: Pick<Product, "name" | "provider"> | null;
}

/**
 * Beneficiary interface - saved recipients for quick payments
 */
export interface Beneficiary {
  id: string;
  user_id: string;
  name: string;
  account_number: string;
  category: ProductCategory;
  provider: string;
  created_at: string;
  updated_at: string;
}

/**
 * TODO: Define CreateBeneficiaryInput interface
 *
 * This is the input type for creating a new beneficiary.
 * It should NOT include auto-generated fields:
 * - id
 * - user_id (set from authenticated user)
 * - created_at
 * - updated_at
 *
 * Required fields:
 * - name: string
 * - account_number: string
 * - category: ProductCategory
 * - provider: string
 */
export interface CreateBeneficiaryInput {
  // TODO: Add the required fields
}

/**
 * TODO: Define UpdateWalletInput interface
 *
 * This is the input type for updating wallet balance.
 *
 * Required fields:
 * - wallet_id: string
 * - amount: number (positive value)
 * - type: 'credit' | 'debit'
 */
export interface UpdateWalletInput {
  // TODO: Add the required fields
}

/**
 * TODO: Define ActionResult<T> generic interface
 *
 * This wraps the result of server actions.
 *
 * Properties:
 * - success: boolean
 * - data?: T (optional, present on success)
 * - error?: string (optional, present on failure)
 */
export interface ActionResult<T> {
  // TODO: Add the required fields
}

/**
 * Dashboard data structure returned from getDashboardData
 */
export interface DashboardData {
  wallet: Wallet | null;
  recentTransactions: TransactionWithProduct[];
}

/**
 * Pagination parameters for list queries
 */
export interface PaginationParams {
  page: number;
  limit: number;
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

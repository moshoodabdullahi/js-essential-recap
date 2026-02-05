/**
 * API Types - Starter Template
 *
 * TODO: Define TypeScript types for the API endpoints.
 * These types will be used across all route handlers.
 */

/**
 * TODO: Define TransactionType union type
 * Should include: 'airtime' | 'data' | 'electricity' | 'cable'
 */
export type TransactionType = unknown; // Replace with your implementation

/**
 * TODO: Define TransactionStatus union type
 * Should include: 'pending' | 'processing' | 'completed' | 'failed'
 */
export type TransactionStatus = unknown; // Replace with your implementation

/**
 * TODO: Define User interface
 *
 * Properties:
 * - id: string
 * - email: string
 * - fullName: string
 * - phone: string
 * - createdAt: string (ISO date)
 */
export interface User {
  // Your code here
}

/**
 * TODO: Define Wallet interface
 *
 * Properties:
 * - id: string
 * - userId: string
 * - balance: number
 * - currency: string (default 'NGN')
 */
export interface Wallet {
  // Your code here
}

/**
 * TODO: Define Transaction interface
 *
 * Properties:
 * - id: string
 * - userId: string
 * - type: TransactionType
 * - amount: number
 * - status: TransactionStatus
 * - reference: string
 * - description: string
 * - createdAt: string (ISO date)
 *
 * Optional:
 * - metadata: Record<string, unknown>
 */
export interface Transaction {
  // Your code here
}

/**
 * TODO: Define Network interface (for airtime providers)
 *
 * Properties:
 * - id: string
 * - name: string
 * - code: string (e.g., 'mtn', 'airtel')
 * - logoUrl: string
 * - minAmount: number
 * - maxAmount: number
 */
export interface Network {
  // Your code here
}

/**
 * TODO: Define generic ApiResponse<T> interface
 *
 * Properties:
 * - success: boolean
 * - data?: T
 * - message?: string
 * - errors?: Record<string, string[]>
 */
export interface ApiResponse<T> {
  // Your code here
}

/**
 * TODO: Define PaginatedResponse<T> interface
 *
 * Extends ApiResponse<T[]> concept with pagination:
 * - success: boolean
 * - data: T[]
 * - pagination: {
 *     page: number
 *     limit: number
 *     total: number
 *     totalPages: number
 *   }
 */
export interface PaginatedResponse<T> {
  // Your code here
}

/**
 * TODO: Define FundWalletInput interface
 *
 * Properties:
 * - amount: number
 * - paymentMethod: 'card' | 'bank_transfer'
 */
export interface FundWalletInput {
  // Your code here
}

/**
 * TODO: Define CreateTransactionInput interface
 *
 * Properties:
 * - type: TransactionType
 * - amount: number
 * - description: string
 *
 * Optional:
 * - metadata: Record<string, unknown>
 */
export interface CreateTransactionInput {
  // Your code here
}

/**
 * TODO: Define UpdateUserInput interface
 *
 * All properties optional (partial update):
 * - fullName?: string
 * - phone?: string
 */
export interface UpdateUserInput {
  // Your code here
}

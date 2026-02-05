/**
 * Airtime & Data Purchase Types - Starter Template
 *
 * TODO: Define TypeScript interfaces for the airtime and data purchase system.
 */

/**
 * TODO: Define NetworkType as a union type
 * Should include: 'mtn' | 'airtel' | 'glo' | '9mobile'
 */
export type NetworkType = unknown; // Replace with your implementation

/**
 * TODO: Define the Network interface
 *
 * Properties:
 * - id: NetworkType
 * - name: string (display name like "MTN", "Airtel")
 * - color: string (hex color code for styling)
 */
export interface Network {
  // Your code here
}

/**
 * TODO: Define the DataPlan interface
 *
 * Properties:
 * - id: string
 * - name: string (e.g., "1GB Daily Plan")
 * - network: NetworkType
 * - amount: string (price in string format)
 * - validity: string (e.g., "1 day", "30 days")
 * - data_value: string (e.g., "1GB", "5GB")
 */
export interface DataPlan {
  // Your code here
}

/**
 * TODO: Define AirtimePurchaseInput interface
 *
 * Properties:
 * - network: NetworkType
 * - phone: string
 * - amount: number
 */
export interface AirtimePurchaseInput {
  // Your code here
}

/**
 * TODO: Define DataPurchaseInput interface
 *
 * Properties:
 * - network: NetworkType
 * - phone: string
 * - planId: string
 * - amount: number
 */
export interface DataPurchaseInput {
  // Your code here
}

/**
 * TODO: Define PurchaseResult interface
 *
 * Properties:
 * - success: boolean
 * - message: string
 * - transactionId?: string (optional, only on success)
 */
export interface PurchaseResult {
  // Your code here
}

/**
 * TODO: Define FormStep type
 * Should be: 'form' | 'confirm'
 */
export type FormStep = unknown; // Replace with your implementation

/**
 * Networks data (provided for you)
 */
export const NETWORKS: Network[] = [
  { id: "mtn" as NetworkType, name: "MTN", color: "#FFCC00" },
  { id: "airtel" as NetworkType, name: "Airtel", color: "#FF0000" },
  { id: "glo" as NetworkType, name: "Glo", color: "#00FF00" },
  { id: "9mobile" as NetworkType, name: "9mobile", color: "#006400" },
];

/**
 * Quick amounts for airtime purchase (provided for you)
 */
export const QUICK_AMOUNTS = [100, 200, 500, 1000, 2000, 5000] as const;

/**
 * TODO: Implement type guard function
 * Returns true if the value is a valid NetworkType
 */
export function isNetworkType(value: string): value is NetworkType {
  // Your code here
  return false;
}

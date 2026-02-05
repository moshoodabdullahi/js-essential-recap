/**
 * Service Types - Starter Template
 *
 * TODO: Define TypeScript interfaces for electricity and cable TV services.
 */

/**
 * TODO: Define ElectricityProvider interface
 *
 * Properties:
 * - id: string (unique identifier for the disco)
 * - name: string (display name, e.g., "Ikeja Electric")
 * - type: string (e.g., "electricity")
 * - fee: string (service fee amount)
 */
export interface ElectricityProvider {
  // Your code here
}

/**
 * TODO: Define MeterType union type
 * Should be: 'prepaid' | 'postpaid'
 */
export type MeterType = unknown; // Replace with your implementation

/**
 * TODO: Define MeterInfo interface
 *
 * Properties returned after meter verification:
 * - customer_name: string
 * - customer_address: string
 * - meter_number: string
 * - meter_type: string
 */
export interface MeterInfo {
  // Your code here
}

/**
 * TODO: Define CableProvider interface
 *
 * Properties:
 * - id: string (e.g., 'dstv', 'gotv', 'startimes')
 * - name: string (display name)
 * - logo: string (emoji or icon identifier)
 */
export interface CableProvider {
  // Your code here
}

/**
 * TODO: Define CablePackage interface
 *
 * Properties:
 * - id: string (unique package identifier)
 * - name: string (package name, e.g., "DStv Premium")
 * - amount: string (price as string for display)
 */
export interface CablePackage {
  // Your code here
}

/**
 * TODO: Define SmartCardInfo interface
 *
 * Properties returned after smart card verification:
 * - customer_name: string
 * - current_bouquet: string (current subscription)
 * - due_date: string (subscription expiry date)
 */
export interface SmartCardInfo {
  // Your code here
}

/**
 * TODO: Define ElectricityFormState interface
 *
 * State shape for server action response:
 * - success: boolean
 * - message: string
 * - token?: string (electricity token for prepaid meters)
 */
export interface ElectricityFormState {
  // Your code here
}

/**
 * TODO: Define CableFormState interface
 *
 * State shape for server action response:
 * - success: boolean
 * - message: string
 */
export interface CableFormState {
  // Your code here
}

/**
 * TODO: Define VerificationRequest interface
 *
 * Request body for verification API:
 * - product_id: string
 * - meter_number?: string (for electricity)
 * - meter_type?: MeterType (for electricity)
 * - smart_card_number?: string (for cable TV)
 */
export interface VerificationRequest {
  // Your code here
}

/**
 * TODO: Define TransactionReceipt interface
 *
 * Properties for receipt display:
 * - id: string (transaction ID)
 * - type: 'electricity' | 'cable'
 * - amount: number
 * - status: string
 * - date: string
 * - reference: string
 * - customerName: string
 * - token?: string (for electricity)
 * - provider: string
 * - details: Record<string, string> (meter/smart card number, etc.)
 */
export interface TransactionReceipt {
  // Your code here
}

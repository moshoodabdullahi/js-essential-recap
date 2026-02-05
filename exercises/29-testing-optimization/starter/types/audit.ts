/**
 * Audit Type System - Starter Template
 *
 * TODO: Define TypeScript types and interfaces for an application audit system.
 * This will be used to check performance, security, accessibility, and SEO.
 */

/**
 * TODO: Define AuditStatus as a union type
 * Should include: 'pass' | 'fail' | 'warning' | 'skip'
 */
export type AuditStatus = unknown; // Replace with your implementation

/**
 * TODO: Define AuditCategory as a union type
 * Should include: 'performance' | 'security' | 'accessibility' | 'seo' | 'functionality'
 */
export type AuditCategory = unknown; // Replace with your implementation

/**
 * TODO: Define AuditSeverity as a union type
 * Should include: 'critical' | 'high' | 'medium' | 'low' | 'info'
 */
export type AuditSeverity = unknown; // Replace with your implementation

/**
 * TODO: Define the AuditCheck interface
 *
 * Required properties:
 * - id: string (unique identifier for the check)
 * - name: string (human-readable name)
 * - description: string (what this check validates)
 * - category: AuditCategory
 * - severity: AuditSeverity
 * - status: AuditStatus
 *
 * Optional properties:
 * - score: number (0-100, the actual score achieved)
 * - threshold: number (minimum score to pass)
 * - message: string (detailed result message)
 * - recommendation: string (how to fix if failed)
 */
export interface AuditCheck {
  // Your code here
}

/**
 * TODO: Define AuditResult interface
 *
 * This represents the result of running a single audit check.
 *
 * Required properties:
 * - check: AuditCheck (the check that was run)
 * - timestamp: Date (when the check was run)
 * - duration: number (how long the check took in ms)
 *
 * Optional properties:
 * - details: Record<string, unknown> (additional check-specific data)
 * - error: string (if the check threw an error)
 */
export interface AuditResult {
  // Your code here
}

/**
 * TODO: Define AuditReport interface
 *
 * This represents a complete audit report with all checks.
 *
 * Required properties:
 * - id: string (unique report identifier)
 * - timestamp: Date (when the audit was run)
 * - results: AuditResult[] (all check results)
 * - summary: AuditSummary (aggregated statistics)
 */
export interface AuditReport {
  // Your code here
}

/**
 * TODO: Define AuditSummary interface
 *
 * Aggregated statistics for an audit report.
 *
 * Required properties:
 * - totalChecks: number
 * - passed: number
 * - failed: number
 * - warnings: number
 * - skipped: number
 * - overallScore: number (0-100)
 * - byCategory: Record<AuditCategory, CategorySummary>
 */
export interface AuditSummary {
  // Your code here
}

/**
 * TODO: Define CategorySummary interface
 *
 * Summary for a single audit category.
 *
 * Required properties:
 * - category: AuditCategory
 * - totalChecks: number
 * - passed: number
 * - failed: number
 * - score: number (0-100)
 */
export interface CategorySummary {
  // Your code here
}

/**
 * TODO: Define PerformanceMetrics interface
 *
 * Core Web Vitals and performance metrics.
 *
 * Required properties:
 * - lcp: number (Largest Contentful Paint in ms)
 * - fid: number (First Input Delay in ms)
 * - cls: number (Cumulative Layout Shift)
 * - ttfb: number (Time to First Byte in ms)
 * - fcp: number (First Contentful Paint in ms)
 *
 * Optional properties:
 * - bundleSize: number (in KB)
 * - imageOptimization: boolean
 * - codeSplitting: boolean
 */
export interface PerformanceMetrics {
  // Your code here
}

/**
 * TODO: Define SecurityConfig interface
 *
 * Security configuration to validate.
 *
 * Required properties:
 * - httpsEnabled: boolean
 * - securityHeaders: SecurityHeaders
 * - envVariables: EnvVariableCheck[]
 *
 * Optional properties:
 * - rateLimitingEnabled: boolean
 * - csrfProtection: boolean
 * - inputValidation: boolean
 */
export interface SecurityConfig {
  // Your code here
}

/**
 * TODO: Define SecurityHeaders interface
 *
 * Required headers to validate.
 *
 * All properties are boolean:
 * - strictTransportSecurity
 * - xFrameOptions
 * - xContentTypeOptions
 * - referrerPolicy
 * - contentSecurityPolicy
 */
export interface SecurityHeaders {
  // Your code here
}

/**
 * TODO: Define EnvVariableCheck interface
 *
 * Required properties:
 * - name: string (variable name)
 * - required: boolean
 * - isPublic: boolean (starts with NEXT_PUBLIC_)
 * - isSet: boolean (has a value)
 *
 * Optional properties:
 * - hasValidFormat: boolean (passes format validation)
 */
export interface EnvVariableCheck {
  // Your code here
}

/**
 * TODO: Define AccessibilityCheck interface
 *
 * Required properties:
 * - keyboardNavigation: boolean
 * - screenReaderCompatible: boolean
 * - colorContrast: boolean
 * - focusIndicators: boolean
 * - ariaLabels: boolean
 * - semanticHtml: boolean
 */
export interface AccessibilityCheck {
  // Your code here
}

/**
 * TODO: Define SEOCheck interface
 *
 * Required properties:
 * - metaTags: boolean
 * - openGraphImages: boolean
 * - sitemap: boolean
 * - robotsTxt: boolean
 * - structuredData: boolean
 * - canonicalUrls: boolean
 */
export interface SEOCheck {
  // Your code here
}

/**
 * TODO: Define FunctionalityCheck interface
 *
 * Required properties:
 * - authFlowsWorking: boolean
 * - walletFundingWorking: boolean
 * - billPaymentsWorking: boolean
 * - transactionHistoryWorking: boolean
 * - errorHandlingWorking: boolean
 */
export interface FunctionalityCheck {
  // Your code here
}

/**
 * TODO: Define a generic AuditRunner type
 *
 * A function type that:
 * - Takes no parameters
 * - Returns Promise<AuditResult[]>
 */
export type AuditRunner = unknown; // Replace with your implementation

/**
 * Performance thresholds (provided for you)
 */
export const PERFORMANCE_THRESHOLDS = {
  lcp: { good: 2500, needsImprovement: 4000 }, // ms
  fid: { good: 100, needsImprovement: 300 }, // ms
  cls: { good: 0.1, needsImprovement: 0.25 }, // score
  ttfb: { good: 800, needsImprovement: 1800 }, // ms
  fcp: { good: 1800, needsImprovement: 3000 }, // ms
  bundleSize: { good: 200, needsImprovement: 500 }, // KB
} as const;

/**
 * Required environment variables (provided for you)
 */
export const REQUIRED_ENV_VARS = [
  { name: "NEXT_PUBLIC_APP_URL", required: true, isPublic: true },
  { name: "NEXT_PUBLIC_SUPABASE_URL", required: true, isPublic: true },
  { name: "NEXT_PUBLIC_SUPABASE_ANON_KEY", required: true, isPublic: true },
  { name: "SUPABASE_SERVICE_KEY", required: true, isPublic: false },
  { name: "RIZPAY_API_URL", required: true, isPublic: false },
  { name: "RIZPAY_API_KEY", required: true, isPublic: false },
  { name: "RIZPAY_SECRET_KEY", required: true, isPublic: false },
] as const;

/**
 * TODO: Implement type guard function
 *
 * Returns true if the value is a valid AuditStatus
 */
export function isAuditStatus(value: string): value is AuditStatus {
  // Your code here
  return false;
}

/**
 * TODO: Implement type guard function
 *
 * Returns true if the value is a valid AuditCategory
 */
export function isAuditCategory(value: string): value is AuditCategory {
  // Your code here
  return false;
}

/**
 * TODO: Implement type guard function
 *
 * Returns true if the value is a valid AuditSeverity
 */
export function isAuditSeverity(value: string): value is AuditSeverity {
  // Your code here
  return false;
}

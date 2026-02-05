/**
 * Performance Audit - Starter Template
 *
 * TODO: Implement performance audit utilities to check Core Web Vitals,
 * bundle size, image optimization, and code splitting.
 */

import type {
  AuditCheck,
  AuditResult,
  PerformanceMetrics,
  AuditStatus,
} from "../types/audit";
import { PERFORMANCE_THRESHOLDS } from "../types/audit";

/**
 * TODO: Implement getPerformanceStatus helper function
 *
 * Determines the audit status based on a metric value and thresholds.
 *
 * @param value - The actual metric value
 * @param goodThreshold - Values at or below this are "good"
 * @param needsImprovementThreshold - Values above this are "poor"
 * @param lowerIsBetter - Whether lower values are better (default: true)
 *
 * @returns AuditStatus - 'pass' for good, 'warning' for needs improvement, 'fail' for poor
 *
 * Example:
 * getPerformanceStatus(2000, 2500, 4000, true) => 'pass' (LCP of 2000ms is good)
 * getPerformanceStatus(3000, 2500, 4000, true) => 'warning' (needs improvement)
 * getPerformanceStatus(5000, 2500, 4000, true) => 'fail' (poor)
 */
export function getPerformanceStatus(
  value: number,
  goodThreshold: number,
  needsImprovementThreshold: number,
  lowerIsBetter: boolean = true
): AuditStatus {
  // Your code here
  return "skip";
}

/**
 * TODO: Implement calculatePerformanceScore helper function
 *
 * Calculates a 0-100 score based on metric value and thresholds.
 *
 * @param value - The actual metric value
 * @param goodThreshold - Values at or below this get 100
 * @param needsImprovementThreshold - Values at or above this get 0
 * @param lowerIsBetter - Whether lower values are better (default: true)
 *
 * @returns number - Score between 0 and 100
 *
 * Example:
 * calculatePerformanceScore(2500, 2500, 4000, true) => 100 (exactly at good threshold)
 * calculatePerformanceScore(4000, 2500, 4000, true) => 0 (at poor threshold)
 * calculatePerformanceScore(3250, 2500, 4000, true) => 50 (halfway between)
 */
export function calculatePerformanceScore(
  value: number,
  goodThreshold: number,
  needsImprovementThreshold: number,
  lowerIsBetter: boolean = true
): number {
  // Your code here
  return 0;
}

/**
 * TODO: Implement checkLCP function
 *
 * Checks Largest Contentful Paint metric.
 *
 * @param lcp - LCP value in milliseconds
 * @returns AuditCheck object with LCP check results
 *
 * Requirements:
 * - id: 'perf-lcp'
 * - name: 'Largest Contentful Paint'
 * - category: 'performance'
 * - severity: 'high'
 * - Use PERFORMANCE_THRESHOLDS.lcp for thresholds
 * - Include score and threshold in the result
 * - Provide recommendation if status is not 'pass'
 */
export function checkLCP(lcp: number): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement checkFID function
 *
 * Checks First Input Delay metric.
 *
 * @param fid - FID value in milliseconds
 * @returns AuditCheck object with FID check results
 *
 * Requirements:
 * - id: 'perf-fid'
 * - name: 'First Input Delay'
 * - category: 'performance'
 * - severity: 'high'
 * - Use PERFORMANCE_THRESHOLDS.fid for thresholds
 */
export function checkFID(fid: number): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement checkCLS function
 *
 * Checks Cumulative Layout Shift metric.
 *
 * @param cls - CLS score (unitless)
 * @returns AuditCheck object with CLS check results
 *
 * Requirements:
 * - id: 'perf-cls'
 * - name: 'Cumulative Layout Shift'
 * - category: 'performance'
 * - severity: 'high'
 * - Use PERFORMANCE_THRESHOLDS.cls for thresholds
 */
export function checkCLS(cls: number): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement checkTTFB function
 *
 * Checks Time to First Byte metric.
 *
 * @param ttfb - TTFB value in milliseconds
 * @returns AuditCheck object with TTFB check results
 *
 * Requirements:
 * - id: 'perf-ttfb'
 * - name: 'Time to First Byte'
 * - category: 'performance'
 * - severity: 'medium'
 */
export function checkTTFB(ttfb: number): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement checkBundleSize function
 *
 * Checks JavaScript bundle size.
 *
 * @param sizeKB - Bundle size in kilobytes
 * @returns AuditCheck object with bundle size check results
 *
 * Requirements:
 * - id: 'perf-bundle-size'
 * - name: 'JavaScript Bundle Size'
 * - category: 'performance'
 * - severity: 'medium'
 * - Use PERFORMANCE_THRESHOLDS.bundleSize for thresholds
 * - Recommendation should mention code splitting and tree shaking
 */
export function checkBundleSize(sizeKB: number): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement checkImageOptimization function
 *
 * Checks if images are optimized.
 *
 * @param isOptimized - Whether images use Next.js Image component
 * @returns AuditCheck object
 *
 * Requirements:
 * - id: 'perf-images'
 * - name: 'Image Optimization'
 * - category: 'performance'
 * - severity: 'medium'
 * - Pass if isOptimized is true, fail otherwise
 * - Recommendation: Use Next.js Image component
 */
export function checkImageOptimization(isOptimized: boolean): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement checkCodeSplitting function
 *
 * Checks if code splitting is implemented.
 *
 * @param hasCodeSplitting - Whether dynamic imports are used
 * @returns AuditCheck object
 *
 * Requirements:
 * - id: 'perf-code-splitting'
 * - name: 'Code Splitting'
 * - category: 'performance'
 * - severity: 'medium'
 * - Recommendation: Use dynamic imports for heavy components
 */
export function checkCodeSplitting(hasCodeSplitting: boolean): AuditCheck {
  // Your code here
  return {} as AuditCheck;
}

/**
 * TODO: Implement runPerformanceAudit function
 *
 * Runs all performance checks and returns results.
 *
 * @param metrics - PerformanceMetrics object with all metric values
 * @returns Promise<AuditResult[]> - Array of all audit results
 *
 * Requirements:
 * - Run all performance checks (LCP, FID, CLS, TTFB, bundle size, etc.)
 * - Wrap each check in an AuditResult with timestamp and duration
 * - Handle optional metrics (bundleSize, imageOptimization, codeSplitting)
 */
export async function runPerformanceAudit(
  metrics: PerformanceMetrics
): Promise<AuditResult[]> {
  // Your code here
  return [];
}

/**
 * TODO: Implement calculateOverallPerformanceScore function
 *
 * Calculates weighted average score for all performance metrics.
 *
 * @param metrics - PerformanceMetrics object
 * @returns number - Overall score between 0 and 100
 *
 * Weights:
 * - LCP: 25%
 * - FID: 25%
 * - CLS: 25%
 * - TTFB: 15%
 * - FCP: 10%
 *
 * Example:
 * If LCP=100, FID=80, CLS=90, TTFB=70, FCP=85
 * Score = (100*0.25) + (80*0.25) + (90*0.25) + (70*0.15) + (85*0.10)
 *       = 25 + 20 + 22.5 + 10.5 + 8.5 = 86.5
 */
export function calculateOverallPerformanceScore(
  metrics: PerformanceMetrics
): number {
  // Your code here
  return 0;
}

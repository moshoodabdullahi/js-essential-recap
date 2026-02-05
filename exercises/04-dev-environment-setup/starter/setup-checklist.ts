/**
 * Development Environment Setup Checklist
 *
 * This script verifies that your development environment is properly configured.
 * Run this script after completing all setup steps to verify your environment.
 *
 * Usage:
 *   npx tsx setup-checklist.ts
 *   # or
 *   pnpm dlx tsx setup-checklist.ts
 */

import { execSync } from "child_process";
import { existsSync, readFileSync } from "fs";
import { join } from "path";

interface CheckResult {
  id: string;
  name: string;
  passed: boolean;
  message: string;
}

const results: CheckResult[] = [];

/**
 * Helper to run a command and return the output
 */
function runCommand(command: string): string | null {
  try {
    return execSync(command, { encoding: "utf-8", stdio: ["pipe", "pipe", "pipe"] }).trim();
  } catch {
    return null;
  }
}

/**
 * Helper to check if a file exists
 */
function fileExists(path: string): boolean {
  return existsSync(path);
}

/**
 * Helper to read JSON file
 */
function readJson(path: string): Record<string, unknown> | null {
  try {
    const content = readFileSync(path, "utf-8");
    return JSON.parse(content);
  } catch {
    return null;
  }
}

/**
 * Helper to read file content
 */
function readFile(path: string): string | null {
  try {
    return readFileSync(path, "utf-8");
  } catch {
    return null;
  }
}

// ============================================================================
// Checklist Verification Functions
// ============================================================================

/**
 * TODO: Check 1 - Verify Node.js version
 *
 * Requirements:
 * - Node.js must be installed
 * - Version must be 20.0.0 or higher (Node 18 reached EOL April 2025)
 *
 * Hint: Use runCommand("node --version") to get the version
 * The version string starts with "v" (e.g., "v20.10.0")
 */
function checkNodeVersion(): CheckResult {
  // TODO: Implement this check
  // 1. Run "node --version" command
  // 2. Parse the version number (remove the leading "v")
  // 3. Check if major version is >= 20
  // 4. Return appropriate CheckResult

  return {
    id: "node-version",
    name: "Node.js 20+ installed",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 2 - Verify pnpm is installed
 *
 * Requirements:
 * - pnpm must be installed globally
 * - Should return the version number
 *
 * Hint: Use runCommand("pnpm --version")
 */
function checkPnpm(): CheckResult {
  // TODO: Implement this check
  // 1. Run "pnpm --version" command
  // 2. If successful, pnpm is installed
  // 3. Return appropriate CheckResult

  return {
    id: "pnpm-installed",
    name: "pnpm package manager",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 3 - Verify Next.js project exists
 *
 * Requirements:
 * - package.json must exist
 * - Must have "next" as a dependency
 *
 * Hint: Use readJson("package.json") and check dependencies
 */
function checkNextProject(): CheckResult {
  // TODO: Implement this check
  // 1. Check if package.json exists
  // 2. Read the package.json
  // 3. Check if "next" is in dependencies or devDependencies
  // 4. Return appropriate CheckResult

  return {
    id: "project-created",
    name: "Next.js project created",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 4 - Verify TypeScript is configured
 *
 * Requirements:
 * - tsconfig.json must exist
 *
 * Hint: Use fileExists("tsconfig.json")
 */
function checkTypeScript(): CheckResult {
  // TODO: Implement this check
  // 1. Check if tsconfig.json exists
  // 2. Return appropriate CheckResult

  return {
    id: "typescript-enabled",
    name: "TypeScript configured",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 5 - Verify Tailwind CSS is configured
 *
 * Requirements (supports both Tailwind v3 and v4):
 * - Tailwind v3: tailwind.config.ts/js/mjs file exists, OR
 * - Tailwind v4: globals.css has @import "tailwindcss" or @theme directive, OR
 * - Fallback: tailwindcss is in package.json dependencies
 *
 * Hint: Check for config files first, then CSS content, then package.json
 */
function checkTailwind(): CheckResult {
  // TODO: Implement this check
  // 1. Check if tailwind.config.ts/.js/.mjs exists (v3 style)
  // 2. If no config file, check globals.css for @import "tailwindcss" or @theme (v4 style)
  // 3. Fallback: Check if tailwindcss is in package.json dependencies
  // 4. Return appropriate CheckResult

  return {
    id: "tailwind-configured",
    name: "Tailwind CSS configured",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 6 - Verify folder structure
 *
 * Requirements:
 * - src/components directory must exist
 * - src/lib directory must exist
 * - src/types directory must exist
 * - src/hooks directory must exist
 *
 * Hint: Use fileExists for each directory
 */
function checkFolderStructure(): CheckResult {
  // TODO: Implement this check
  // 1. Check if all required directories exist
  // 2. Return appropriate CheckResult with list of missing directories

  return {
    id: "folder-structure",
    name: "Project folder structure",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 7 - Verify type definitions exist
 *
 * Requirements:
 * - src/types/index.ts must exist
 * - Must contain User interface
 * - Must contain Transaction interface
 *
 * Hint: Read the file and check for interface declarations
 */
function checkTypeDefinitions(): CheckResult {
  // TODO: Implement this check
  // 1. Check if src/types/index.ts exists
  // 2. Read the file content
  // 3. Check if it contains "interface User" and "interface Transaction"
  // 4. Return appropriate CheckResult

  return {
    id: "types-created",
    name: "Type definitions created",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 8 - Verify utility functions exist
 *
 * Requirements:
 * - src/lib/utils.ts must exist
 * - Must contain cn function
 * - Must contain formatCurrency function
 *
 * Hint: Read the file and check for function declarations
 */
function checkUtilityFunctions(): CheckResult {
  // TODO: Implement this check
  // 1. Check if src/lib/utils.ts exists
  // 2. Read the file content
  // 3. Check for "function cn" or "const cn" and "function formatCurrency" or "const formatCurrency"
  // 4. Return appropriate CheckResult

  return {
    id: "utils-created",
    name: "Utility functions created",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

/**
 * TODO: Check 9 - Verify required dependencies
 *
 * Requirements:
 * - clsx must be in dependencies
 * - tailwind-merge must be in dependencies
 *
 * Hint: Read package.json and check dependencies
 */
function checkDependencies(): CheckResult {
  // TODO: Implement this check
  // 1. Read package.json
  // 2. Check if "clsx" and "tailwind-merge" are in dependencies or devDependencies
  // 3. Return appropriate CheckResult with list of missing dependencies

  return {
    id: "dependencies-installed",
    name: "Required dependencies",
    passed: false,
    message: "Not implemented - implement this check",
  };
}

// ============================================================================
// Main Execution
// ============================================================================

function runChecks(): void {
  console.log("\n========================================");
  console.log("  Development Environment Checklist");
  console.log("========================================\n");

  // Run all checks
  const checks = [
    checkNodeVersion,
    checkPnpm,
    checkNextProject,
    checkTypeScript,
    checkTailwind,
    checkFolderStructure,
    checkTypeDefinitions,
    checkUtilityFunctions,
    checkDependencies,
  ];

  for (const check of checks) {
    const result = check();
    results.push(result);

    const status = result.passed ? "\u2705" : "\u274C";
    console.log(`${status} ${result.name}`);
    console.log(`   ${result.message}\n`);
  }

  // Summary
  const passed = results.filter((r) => r.passed).length;
  const total = results.length;

  console.log("========================================");
  console.log(`  Results: ${passed}/${total} checks passed`);
  console.log("========================================\n");

  if (passed === total) {
    console.log("\u2728 Congratulations! Your environment is fully configured!");
    console.log("   You're ready to start building with Next.js!\n");
  } else {
    console.log("\u26A0\uFE0F  Some checks failed. Please review the items above.\n");
  }
}

// Run the checklist
runChecks();

export {
  checkNodeVersion,
  checkPnpm,
  checkNextProject,
  checkTypeScript,
  checkTailwind,
  checkFolderStructure,
  checkTypeDefinitions,
  checkUtilityFunctions,
  checkDependencies,
  type CheckResult,
};

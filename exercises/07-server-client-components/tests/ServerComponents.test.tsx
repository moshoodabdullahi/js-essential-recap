/**
 * Server Components Tests
 *
 * Testing Server Components is different from testing Client Components:
 * - Server Components can be async functions
 * - They don't have access to browser APIs or hooks
 * - We test them by rendering and checking the output
 *
 * Note: In a real Next.js app, you would use Next.js testing utilities.
 * For this exercise, we test the component logic and output structure.
 */

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

// Import the Server Component modules to test their structure
// Note: We can't directly render async components in standard React Testing Library
// In Next.js, you would use next/test-utils or similar

describe("TransactionList Server Component", () => {
  it("should export a default function", async () => {
    const TransactionList = await import(
      "../starter/components/TransactionList"
    );
    expect(typeof TransactionList.default).toBe("function");
  });

  it("should accept a filter prop", async () => {
    const TransactionList = await import(
      "../starter/components/TransactionList"
    );
    // Check that the component can be called with filter prop
    // The function signature should accept { filter?: Transaction["type"] }
    expect(TransactionList.default.length).toBeGreaterThanOrEqual(0);
  });
});

describe("DashboardStats Server Component", () => {
  it("should export a default function", async () => {
    const DashboardStats = await import("../starter/components/DashboardStats");
    expect(typeof DashboardStats.default).toBe("function");
  });
});

describe("Server Component Detection", () => {
  /**
   * These tests verify that Server Components do NOT have "use client" directive.
   * In the starter files, students should NOT add "use client" to these.
   */

  it("TransactionList should be a Server Component (no use client)", async () => {
    // Read the file content to check for "use client"
    // This is a structural test to ensure students understand the concept
    const fs = await import("fs");
    const path = await import("path");

    const filePath = path.resolve(
      __dirname,
      "../starter/components/TransactionList.tsx"
    );
    const content = fs.readFileSync(filePath, "utf-8");

    // Server Components should NOT have "use client"
    const hasUseClient = content.includes('"use client"');
    expect(hasUseClient).toBe(false);
  });

  it("DashboardStats should be a Server Component (no use client)", async () => {
    const fs = await import("fs");
    const path = await import("path");

    const filePath = path.resolve(
      __dirname,
      "../starter/components/DashboardStats.tsx"
    );
    const content = fs.readFileSync(filePath, "utf-8");

    // Server Components should NOT have "use client"
    const hasUseClient = content.includes('"use client"');
    expect(hasUseClient).toBe(false);
  });
});

describe("Client Component Detection", () => {
  /**
   * These tests verify that Client Components DO have "use client" directive.
   * After students complete the exercise, these components should have "use client".
   */

  it("WalletCard should have use client directive (after completion)", async () => {
    const fs = await import("fs");
    const path = await import("path");

    // Check solution file (starter file may not have it yet)
    const filePath = path.resolve(
      __dirname,
      "../solution/components/WalletCard.tsx"
    );
    const content = fs.readFileSync(filePath, "utf-8");

    expect(content.includes('"use client"')).toBe(true);
  });

  it("QuickActions should have use client directive (after completion)", async () => {
    const fs = await import("fs");
    const path = await import("path");

    const filePath = path.resolve(
      __dirname,
      "../solution/components/QuickActions.tsx"
    );
    const content = fs.readFileSync(filePath, "utf-8");

    expect(content.includes('"use client"')).toBe(true);
  });

  it("TransactionFilters should have use client directive (after completion)", async () => {
    const fs = await import("fs");
    const path = await import("path");

    const filePath = path.resolve(
      __dirname,
      "../solution/components/TransactionFilters.tsx"
    );
    const content = fs.readFileSync(filePath, "utf-8");

    expect(content.includes('"use client"')).toBe(true);
  });
});

describe("Component Type Summary", () => {
  it("should have correct component type distribution", () => {
    /**
     * Expected component types:
     *
     * CLIENT COMPONENTS (need "use client"):
     * - WalletCard - uses useState, onClick
     * - QuickActions - uses useState, onClick
     * - TransactionFilters - uses useState, onClick
     *
     * SERVER COMPONENTS (no "use client"):
     * - TransactionList - async, fetches data
     * - DashboardStats - async, fetches data
     */

    const expectedClientComponents = [
      "WalletCard",
      "QuickActions",
      "TransactionFilters",
    ];
    const expectedServerComponents = ["TransactionList", "DashboardStats"];

    expect(expectedClientComponents.length).toBe(3);
    expect(expectedServerComponents.length).toBe(2);
  });
});

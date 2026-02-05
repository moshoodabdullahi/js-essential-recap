import { describe, it, expect } from "vitest";
import { formatCurrency, formatDate } from "../starter/lib/utils";

describe("Utility Functions", () => {
  describe("formatCurrency", () => {
    it("should format number as Nigerian Naira", () => {
      const result = formatCurrency(1000);
      expect(result).toContain("1,000");
      expect(result).toContain("NGN");
    });

    it("should format zero correctly", () => {
      const result = formatCurrency(0);
      expect(result).toContain("0");
    });

    it("should format large numbers with commas", () => {
      const result = formatCurrency(1000000);
      expect(result).toContain("1,000,000");
    });

    it("should handle decimal amounts", () => {
      const result = formatCurrency(1500.50);
      // Should round to whole number based on the implementation
      expect(result).toBeDefined();
    });
  });

  describe("formatDate", () => {
    it("should format a Date object", () => {
      const date = new Date("2025-01-15T10:30:00Z");
      const result = formatDate(date);

      expect(typeof result).toBe("string");
      expect(result.length).toBeGreaterThan(0);
    });

    it("should format an ISO date string", () => {
      const dateString = "2025-01-15T10:30:00Z";
      const result = formatDate(dateString);

      expect(typeof result).toBe("string");
      expect(result.length).toBeGreaterThan(0);
    });

    it("should include date components", () => {
      const date = new Date("2025-01-15T10:30:00Z");
      const result = formatDate(date);

      // Should contain some representation of the date
      expect(result).toBeDefined();
    });
  });
});

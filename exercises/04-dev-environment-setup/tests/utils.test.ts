import { describe, it, expect } from "vitest";
import {
  cn,
  formatCurrency,
  formatDate,
  formatPhoneNumber,
  capitalize,
  truncate,
  isValidEmail,
  isValidNigerianPhone,
  clamp,
} from "../starter/lib/utils";

describe("Utility Functions", () => {
  describe("cn (classNames)", () => {
    it("should merge multiple class strings", () => {
      const result = cn("px-4", "py-2", "text-red-500");
      expect(result).toContain("px-4");
      expect(result).toContain("py-2");
      expect(result).toContain("text-red-500");
    });

    it("should handle conditional classes", () => {
      const isActive = true;
      const result = cn("base-class", isActive && "active-class");
      expect(result).toContain("base-class");
      expect(result).toContain("active-class");
    });

    it("should handle false conditionals", () => {
      const isActive = false;
      const result = cn("base-class", isActive && "active-class");
      expect(result).toContain("base-class");
      expect(result).not.toContain("active-class");
    });

    it("should resolve Tailwind conflicts (last wins)", () => {
      const result = cn("px-4", "px-6");
      expect(result).toContain("px-6");
      expect(result).not.toContain("px-4");
    });

    it("should handle empty input", () => {
      const result = cn();
      expect(result).toBe("");
    });
  });

  describe("formatCurrency", () => {
    it("should format small amounts", () => {
      expect(formatCurrency(500)).toBe("₦500");
    });

    it("should format amounts with thousands separator", () => {
      expect(formatCurrency(1000)).toBe("₦1,000");
    });

    it("should format large amounts", () => {
      expect(formatCurrency(50000)).toBe("₦50,000");
    });

    it("should format very large amounts", () => {
      expect(formatCurrency(1234567)).toBe("₦1,234,567");
    });

    it("should handle zero", () => {
      expect(formatCurrency(0)).toBe("₦0");
    });

    it("should handle decimal amounts (rounded)", () => {
      // Since minimumFractionDigits is 0, decimals may be handled differently
      const result = formatCurrency(100.5);
      expect(result).toMatch(/₦100|₦101/); // Depends on rounding
    });
  });

  describe("formatDate", () => {
    it("should format Date object", () => {
      const date = new Date("2025-01-15T14:30:00");
      const result = formatDate(date);

      // Should contain date parts
      expect(result).toMatch(/15/);
      expect(result).toMatch(/Jan/i);
      expect(result).toMatch(/2025/);
    });

    it("should format ISO string", () => {
      const result = formatDate("2025-06-20T09:00:00");

      expect(result).toMatch(/20/);
      expect(result).toMatch(/Jun/i);
      expect(result).toMatch(/2025/);
    });

    it("should include time", () => {
      const date = new Date("2025-01-15T14:30:00");
      const result = formatDate(date);

      // Should contain time (format may vary by locale)
      expect(result.length).toBeGreaterThan(10);
    });
  });

  describe("formatPhoneNumber", () => {
    it("should format 11-digit local number", () => {
      expect(formatPhoneNumber("08012345678")).toBe("0801 234 5678");
    });

    it("should format another 11-digit number", () => {
      expect(formatPhoneNumber("07098765432")).toBe("0709 876 5432");
    });

    it("should format international number with +", () => {
      expect(formatPhoneNumber("+2348012345678")).toBe("+234 801 234 5678");
    });

    it("should format international number without +", () => {
      expect(formatPhoneNumber("2348012345678")).toBe("+234 801 234 5678");
    });

    it("should return original for invalid format", () => {
      expect(formatPhoneNumber("invalid")).toBe("invalid");
      expect(formatPhoneNumber("123")).toBe("123");
    });

    it("should handle numbers with existing spaces", () => {
      const result = formatPhoneNumber("0801 234 5678");
      expect(result).toBe("0801 234 5678");
    });
  });

  describe("capitalize", () => {
    it("should capitalize first letter", () => {
      expect(capitalize("hello")).toBe("Hello");
    });

    it("should handle already capitalized", () => {
      expect(capitalize("Hello")).toBe("Hello");
    });

    it("should handle single character", () => {
      expect(capitalize("a")).toBe("A");
    });

    it("should handle empty string", () => {
      expect(capitalize("")).toBe("");
    });

    it("should not change rest of string", () => {
      expect(capitalize("hELLO")).toBe("HELLO");
    });
  });

  describe("truncate", () => {
    it("should truncate long strings", () => {
      expect(truncate("Hello World", 5)).toBe("Hello...");
    });

    it("should not truncate short strings", () => {
      expect(truncate("Hi", 10)).toBe("Hi");
    });

    it("should handle exact length", () => {
      expect(truncate("Testing", 7)).toBe("Testing");
    });

    it("should handle empty string", () => {
      expect(truncate("", 5)).toBe("");
    });

    it("should handle zero length", () => {
      expect(truncate("Hello", 0)).toBe("...");
    });
  });

  describe("isValidEmail", () => {
    it("should accept valid email", () => {
      expect(isValidEmail("user@example.com")).toBe(true);
    });

    it("should accept email with subdomain", () => {
      expect(isValidEmail("user@mail.example.com")).toBe(true);
    });

    it("should accept Nigerian domain", () => {
      expect(isValidEmail("user@company.ng")).toBe(true);
    });

    it("should reject email without @", () => {
      expect(isValidEmail("invalid")).toBe(false);
    });

    it("should reject email without domain", () => {
      expect(isValidEmail("user@")).toBe(false);
    });

    it("should reject email without TLD", () => {
      expect(isValidEmail("user@example")).toBe(false);
    });

    it("should reject empty string", () => {
      expect(isValidEmail("")).toBe(false);
    });
  });

  describe("isValidNigerianPhone", () => {
    it("should accept MTN number (0803)", () => {
      expect(isValidNigerianPhone("08031234567")).toBe(true);
    });

    it("should accept Airtel number (0802)", () => {
      expect(isValidNigerianPhone("08021234567")).toBe(true);
    });

    it("should accept Glo number (0805)", () => {
      expect(isValidNigerianPhone("08051234567")).toBe(true);
    });

    it("should accept 9mobile number (0809)", () => {
      expect(isValidNigerianPhone("08091234567")).toBe(true);
    });

    it("should accept 070x prefix", () => {
      expect(isValidNigerianPhone("07012345678")).toBe(true);
    });

    it("should accept 090x prefix", () => {
      expect(isValidNigerianPhone("09012345678")).toBe(true);
    });

    it("should accept international format with +", () => {
      expect(isValidNigerianPhone("+2348012345678")).toBe(true);
    });

    it("should accept international format without +", () => {
      expect(isValidNigerianPhone("2348012345678")).toBe(true);
    });

    it("should reject invalid prefix", () => {
      expect(isValidNigerianPhone("06012345678")).toBe(false);
    });

    it("should reject too short number", () => {
      expect(isValidNigerianPhone("0801234567")).toBe(false);
    });

    it("should reject too long number", () => {
      expect(isValidNigerianPhone("080123456789")).toBe(false);
    });

    it("should reject non-Nigerian number", () => {
      expect(isValidNigerianPhone("+1234567890")).toBe(false);
    });
  });

  describe("clamp", () => {
    it("should return value when within range", () => {
      expect(clamp(5, 0, 10)).toBe(5);
    });

    it("should return min when value is below", () => {
      expect(clamp(-5, 0, 10)).toBe(0);
    });

    it("should return max when value is above", () => {
      expect(clamp(15, 0, 10)).toBe(10);
    });

    it("should handle edge case at min", () => {
      expect(clamp(0, 0, 10)).toBe(0);
    });

    it("should handle edge case at max", () => {
      expect(clamp(10, 0, 10)).toBe(10);
    });

    it("should work with negative ranges", () => {
      expect(clamp(-5, -10, -1)).toBe(-5);
      expect(clamp(-15, -10, -1)).toBe(-10);
      expect(clamp(5, -10, -1)).toBe(-1);
    });

    it("should work with decimal values", () => {
      expect(clamp(0.5, 0, 1)).toBe(0.5);
      expect(clamp(1.5, 0, 1)).toBe(1);
    });
  });
});

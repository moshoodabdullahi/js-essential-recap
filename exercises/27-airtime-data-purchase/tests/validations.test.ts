import { describe, it, expect } from "vitest";
import {
  AirtimeSchema,
  DataSchema,
  validateFormData,
} from "../starter/lib/validations";

describe("Validation Schemas", () => {
  describe("AirtimeSchema", () => {
    it("should validate correct airtime input", () => {
      const validInput = {
        network: "mtn",
        phone: "08012345678",
        amount: 500,
      };

      const result = AirtimeSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should accept all valid networks", () => {
      const networks = ["mtn", "airtel", "glo", "9mobile"];

      networks.forEach((network) => {
        const result = AirtimeSchema.safeParse({
          network,
          phone: "08012345678",
          amount: 500,
        });
        expect(result.success).toBe(true);
      });
    });

    it("should reject invalid network", () => {
      const result = AirtimeSchema.safeParse({
        network: "invalid",
        phone: "08012345678",
        amount: 500,
      });
      expect(result.success).toBe(false);
    });

    it("should validate Nigerian phone numbers", () => {
      const validNumbers = [
        "08012345678",
        "08112345678",
        "09012345678",
        "09112345678",
        "07012345678",
        "07112345678",
      ];

      validNumbers.forEach((phone) => {
        const result = AirtimeSchema.safeParse({
          network: "mtn",
          phone,
          amount: 500,
        });
        expect(result.success).toBe(true);
      });
    });

    it("should reject invalid phone numbers", () => {
      const invalidNumbers = [
        "12345678901", // Doesn't start with 0
        "0801234567", // Too short
        "080123456789", // Too long
        "05012345678", // Invalid prefix
        "abcdefghijk", // Not numeric
      ];

      invalidNumbers.forEach((phone) => {
        const result = AirtimeSchema.safeParse({
          network: "mtn",
          phone,
          amount: 500,
        });
        expect(result.success).toBe(false);
      });
    });

    it("should validate amount range", () => {
      // Minimum amount
      const minResult = AirtimeSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        amount: 50,
      });
      expect(minResult.success).toBe(true);

      // Maximum amount
      const maxResult = AirtimeSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        amount: 50000,
      });
      expect(maxResult.success).toBe(true);

      // Below minimum
      const belowMinResult = AirtimeSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        amount: 49,
      });
      expect(belowMinResult.success).toBe(false);

      // Above maximum
      const aboveMaxResult = AirtimeSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        amount: 50001,
      });
      expect(aboveMaxResult.success).toBe(false);
    });
  });

  describe("DataSchema", () => {
    it("should validate correct data input", () => {
      const validInput = {
        network: "mtn",
        phone: "08012345678",
        planId: "plan-123",
        amount: 1000,
      };

      const result = DataSchema.safeParse(validInput);
      expect(result.success).toBe(true);
    });

    it("should require planId", () => {
      const result = DataSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        planId: "",
        amount: 1000,
      });
      expect(result.success).toBe(false);
    });

    it("should require positive amount", () => {
      const zeroResult = DataSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        planId: "plan-123",
        amount: 0,
      });
      expect(zeroResult.success).toBe(false);

      const negativeResult = DataSchema.safeParse({
        network: "mtn",
        phone: "08012345678",
        planId: "plan-123",
        amount: -100,
      });
      expect(negativeResult.success).toBe(false);
    });

    it("should validate phone number same as airtime", () => {
      const result = DataSchema.safeParse({
        network: "airtel",
        phone: "invalid-phone",
        planId: "plan-123",
        amount: 1000,
      });
      expect(result.success).toBe(false);
    });
  });

  describe("validateFormData helper", () => {
    it("should return success with valid data", () => {
      const data = {
        network: "mtn",
        phone: "08012345678",
        amount: 500,
      };

      const result = validateFormData(data, AirtimeSchema);
      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.errors).toBeUndefined();
    });

    it("should return errors with invalid data", () => {
      const data = {
        network: "invalid",
        phone: "08012345678",
        amount: 500,
      };

      const result = validateFormData(data, AirtimeSchema);
      expect(result.success).toBe(false);
      expect(result.errors).toBeDefined();
      expect(result.data).toBeUndefined();
    });

    it("should work with DataSchema", () => {
      const validData = {
        network: "glo",
        phone: "08012345678",
        planId: "plan-456",
        amount: 2000,
      };

      const result = validateFormData(validData, DataSchema);
      expect(result.success).toBe(true);
    });
  });
});

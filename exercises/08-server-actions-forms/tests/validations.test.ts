import { describe, it, expect } from "vitest";
import {
  phoneNumberSchema,
  airtimeSchema,
  electricitySchema,
  NETWORKS,
  DISCOS,
  METER_TYPES,
} from "../starter/lib/validations";

describe("Validation Schemas", () => {
  describe("phoneNumberSchema", () => {
    it("should accept valid Nigerian phone numbers", () => {
      const validNumbers = [
        "08012345678",
        "09012345678",
        "07012345678",
        "08112345678",
        "09112345678",
      ];

      validNumbers.forEach((number) => {
        const result = phoneNumberSchema.safeParse(number);
        expect(result.success).toBe(true);
      });
    });

    it("should reject invalid phone numbers", () => {
      const invalidNumbers = [
        "0801234567", // Too short
        "080123456789", // Too long
        "12345678901", // Doesn't start with 0
        "06012345678", // Invalid prefix
        "08a12345678", // Contains letter
        "", // Empty
      ];

      invalidNumbers.forEach((number) => {
        const result = phoneNumberSchema.safeParse(number);
        expect(result.success).toBe(false);
      });
    });

    it("should return correct error message", () => {
      const result = phoneNumberSchema.safeParse("invalid");
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.errors[0].message).toBe(
          "Invalid Nigerian phone number"
        );
      }
    });
  });

  describe("airtimeSchema", () => {
    it("should accept valid airtime purchase data", () => {
      const validData = {
        network: "mtn",
        phone: "08012345678",
        amount: 500,
      };

      const result = airtimeSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should accept all network types", () => {
      NETWORKS.forEach((network) => {
        const data = {
          network,
          phone: "08012345678",
          amount: 100,
        };
        const result = airtimeSchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });

    it("should reject invalid network", () => {
      const data = {
        network: "invalid",
        phone: "08012345678",
        amount: 500,
      };

      const result = airtimeSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it("should reject amount below minimum (50)", () => {
      const data = {
        network: "mtn",
        phone: "08012345678",
        amount: 49,
      };

      const result = airtimeSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        expect(errors.amount).toBeDefined();
        expect(errors.amount?.[0]).toContain("50");
      }
    });

    it("should reject amount above maximum (50000)", () => {
      const data = {
        network: "mtn",
        phone: "08012345678",
        amount: 50001,
      };

      const result = airtimeSchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        expect(errors.amount).toBeDefined();
        expect(errors.amount?.[0]).toContain("50,000");
      }
    });

    it("should accept boundary values (50 and 50000)", () => {
      const minData = {
        network: "mtn",
        phone: "08012345678",
        amount: 50,
      };
      const maxData = {
        network: "mtn",
        phone: "08012345678",
        amount: 50000,
      };

      expect(airtimeSchema.safeParse(minData).success).toBe(true);
      expect(airtimeSchema.safeParse(maxData).success).toBe(true);
    });
  });

  describe("electricitySchema", () => {
    it("should accept valid electricity payment data", () => {
      const validData = {
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: 5000,
      };

      const result = electricitySchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should accept all meter types", () => {
      METER_TYPES.forEach((meterType) => {
        const data = {
          disco: "ikedc",
          meterNumber: "12345678901",
          meterType,
          amount: 5000,
        };
        const result = electricitySchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });

    it("should reject empty disco", () => {
      const data = {
        disco: "",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: 5000,
      };

      const result = electricitySchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        expect(errors.disco).toBeDefined();
        expect(errors.disco?.[0]).toContain("distribution company");
      }
    });

    it("should reject meter number too short (< 11)", () => {
      const data = {
        disco: "ikedc",
        meterNumber: "1234567890", // 10 chars
        meterType: "prepaid",
        amount: 5000,
      };

      const result = electricitySchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it("should reject meter number too long (> 13)", () => {
      const data = {
        disco: "ikedc",
        meterNumber: "12345678901234", // 14 chars
        meterType: "prepaid",
        amount: 5000,
      };

      const result = electricitySchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it("should accept meter numbers with valid length (11-13)", () => {
      const lengths = [11, 12, 13];

      lengths.forEach((length) => {
        const data = {
          disco: "ikedc",
          meterNumber: "1".repeat(length),
          meterType: "prepaid",
          amount: 5000,
        };
        const result = electricitySchema.safeParse(data);
        expect(result.success).toBe(true);
      });
    });

    it("should reject invalid meter type", () => {
      const data = {
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "invalid",
        amount: 5000,
      };

      const result = electricitySchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it("should reject amount below minimum (1000)", () => {
      const data = {
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: 999,
      };

      const result = electricitySchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        expect(errors.amount?.[0]).toContain("1,000");
      }
    });

    it("should reject amount above maximum (500000)", () => {
      const data = {
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: 500001,
      };

      const result = electricitySchema.safeParse(data);
      expect(result.success).toBe(false);
      if (!result.success) {
        const errors = result.error.flatten().fieldErrors;
        expect(errors.amount?.[0]).toContain("500,000");
      }
    });
  });

  describe("Constants", () => {
    it("should have correct NETWORKS", () => {
      expect(NETWORKS).toContain("mtn");
      expect(NETWORKS).toContain("airtel");
      expect(NETWORKS).toContain("glo");
      expect(NETWORKS).toContain("9mobile");
      expect(NETWORKS).toHaveLength(4);
    });

    it("should have correct DISCOS", () => {
      expect(DISCOS.length).toBeGreaterThan(0);
      expect(DISCOS.find((d) => d.id === "ikedc")).toBeDefined();
      expect(DISCOS.find((d) => d.id === "ekedc")).toBeDefined();
    });

    it("should have correct METER_TYPES", () => {
      expect(METER_TYPES).toContain("prepaid");
      expect(METER_TYPES).toContain("postpaid");
      expect(METER_TYPES).toHaveLength(2);
    });
  });
});

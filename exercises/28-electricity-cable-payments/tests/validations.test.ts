import { describe, it, expect } from "vitest";
import {
  ElectricitySchema,
  CableSchema,
  MeterVerificationSchema,
  SmartCardVerificationSchema,
} from "../solution/lib/validations";

describe("ElectricitySchema", () => {
  it("should validate valid electricity payment data", () => {
    const validData = {
      disco: "ikeja-electric",
      meterNumber: "12345678901",
      meterType: "prepaid" as const,
      phone: "08012345678",
      amount: 5000,
    };

    const result = ElectricitySchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should reject empty disco", () => {
    const invalidData = {
      disco: "",
      meterNumber: "12345678901",
      meterType: "prepaid" as const,
      phone: "08012345678",
      amount: 5000,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject meter number less than 11 characters", () => {
    const invalidData = {
      disco: "ikeja-electric",
      meterNumber: "1234567890",
      meterType: "prepaid" as const,
      phone: "08012345678",
      amount: 5000,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].message).toContain("11");
    }
  });

  it("should reject meter number more than 15 characters", () => {
    const invalidData = {
      disco: "ikeja-electric",
      meterNumber: "1234567890123456",
      meterType: "prepaid" as const,
      phone: "08012345678",
      amount: 5000,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject invalid meter type", () => {
    const invalidData = {
      disco: "ikeja-electric",
      meterNumber: "12345678901",
      meterType: "invalid" as const,
      phone: "08012345678",
      amount: 5000,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject invalid Nigerian phone number", () => {
    const invalidData = {
      disco: "ikeja-electric",
      meterNumber: "12345678901",
      meterType: "prepaid" as const,
      phone: "12345678901",
      amount: 5000,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should accept valid Nigerian phone formats", () => {
    const validPhones = ["08012345678", "07012345678", "09012345678", "08112345678"];

    validPhones.forEach((phone) => {
      const data = {
        disco: "ikeja-electric",
        meterNumber: "12345678901",
        meterType: "prepaid" as const,
        phone,
        amount: 5000,
      };
      const result = ElectricitySchema.safeParse(data);
      expect(result.success).toBe(true);
    });
  });

  it("should reject amount below minimum (1000)", () => {
    const invalidData = {
      disco: "ikeja-electric",
      meterNumber: "12345678901",
      meterType: "prepaid" as const,
      phone: "08012345678",
      amount: 500,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.errors[0].message).toContain("1,000");
    }
  });

  it("should reject amount above maximum (500000)", () => {
    const invalidData = {
      disco: "ikeja-electric",
      meterNumber: "12345678901",
      meterType: "prepaid" as const,
      phone: "08012345678",
      amount: 600000,
    };

    const result = ElectricitySchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should accept both prepaid and postpaid meter types", () => {
    const meterTypes = ["prepaid", "postpaid"] as const;

    meterTypes.forEach((meterType) => {
      const data = {
        disco: "ikeja-electric",
        meterNumber: "12345678901",
        meterType,
        phone: "08012345678",
        amount: 5000,
      };
      const result = ElectricitySchema.safeParse(data);
      expect(result.success).toBe(true);
    });
  });
});

describe("CableSchema", () => {
  it("should validate valid cable subscription data", () => {
    const validData = {
      provider: "dstv" as const,
      smartCardNumber: "1234567890",
      packageId: "dstv-compact",
      phone: "08012345678",
      amount: 10500,
    };

    const result = CableSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should accept all valid providers", () => {
    const providers = ["dstv", "gotv", "startimes"] as const;

    providers.forEach((provider) => {
      const data = {
        provider,
        smartCardNumber: "1234567890",
        packageId: "some-package",
        phone: "08012345678",
        amount: 5000,
      };
      const result = CableSchema.safeParse(data);
      expect(result.success).toBe(true);
    });
  });

  it("should reject invalid provider", () => {
    const invalidData = {
      provider: "invalid-provider",
      smartCardNumber: "1234567890",
      packageId: "some-package",
      phone: "08012345678",
      amount: 5000,
    };

    const result = CableSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject smart card number less than 10 characters", () => {
    const invalidData = {
      provider: "dstv" as const,
      smartCardNumber: "123456789",
      packageId: "dstv-compact",
      phone: "08012345678",
      amount: 10500,
    };

    const result = CableSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject empty package ID", () => {
    const invalidData = {
      provider: "dstv" as const,
      smartCardNumber: "1234567890",
      packageId: "",
      phone: "08012345678",
      amount: 10500,
    };

    const result = CableSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject non-positive amount", () => {
    const invalidData = {
      provider: "dstv" as const,
      smartCardNumber: "1234567890",
      packageId: "dstv-compact",
      phone: "08012345678",
      amount: 0,
    };

    const result = CableSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe("MeterVerificationSchema", () => {
  it("should validate valid meter verification request", () => {
    const validData = {
      product_id: "ikeja-electric",
      meter_number: "12345678901",
      meter_type: "prepaid" as const,
    };

    const result = MeterVerificationSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should reject empty product_id", () => {
    const invalidData = {
      product_id: "",
      meter_number: "12345678901",
      meter_type: "prepaid" as const,
    };

    const result = MeterVerificationSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe("SmartCardVerificationSchema", () => {
  it("should validate valid smart card verification request", () => {
    const validData = {
      product_id: "dstv",
      smart_card_number: "1234567890",
    };

    const result = SmartCardVerificationSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should reject smart card number less than 10 characters", () => {
    const invalidData = {
      product_id: "dstv",
      smart_card_number: "123456789",
    };

    const result = SmartCardVerificationSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("should reject smart card number more than 15 characters", () => {
    const invalidData = {
      product_id: "dstv",
      smart_card_number: "1234567890123456",
    };

    const result = SmartCardVerificationSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

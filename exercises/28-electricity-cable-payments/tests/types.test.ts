import { describe, it, expect, expectTypeOf } from "vitest";
import type {
  ElectricityProvider,
  MeterType,
  MeterInfo,
  CableProvider,
  CablePackage,
  SmartCardInfo,
  ElectricityFormState,
  CableFormState,
  VerificationRequest,
  TransactionReceipt,
} from "../solution/types/services";

describe("Service Types", () => {
  describe("ElectricityProvider", () => {
    it("should have correct shape", () => {
      const provider: ElectricityProvider = {
        id: "ikeja-electric",
        name: "Ikeja Electric",
        type: "electricity",
        fee: "100",
      };

      expect(provider.id).toBe("ikeja-electric");
      expect(provider.name).toBe("Ikeja Electric");
      expect(provider.type).toBe("electricity");
      expect(provider.fee).toBe("100");
    });
  });

  describe("MeterType", () => {
    it("should only allow prepaid or postpaid", () => {
      const prepaid: MeterType = "prepaid";
      const postpaid: MeterType = "postpaid";

      expect(prepaid).toBe("prepaid");
      expect(postpaid).toBe("postpaid");
    });
  });

  describe("MeterInfo", () => {
    it("should have correct shape", () => {
      const meterInfo: MeterInfo = {
        customer_name: "John Doe",
        customer_address: "123 Lagos Street",
        meter_number: "12345678901",
        meter_type: "prepaid",
      };

      expect(meterInfo.customer_name).toBe("John Doe");
      expect(meterInfo.customer_address).toBe("123 Lagos Street");
      expect(meterInfo.meter_number).toBe("12345678901");
      expect(meterInfo.meter_type).toBe("prepaid");
    });
  });

  describe("CableProvider", () => {
    it("should have correct shape", () => {
      const provider: CableProvider = {
        id: "dstv",
        name: "DSTV",
        logo: "📡",
      };

      expect(provider.id).toBe("dstv");
      expect(provider.name).toBe("DSTV");
      expect(provider.logo).toBe("📡");
    });
  });

  describe("CablePackage", () => {
    it("should have correct shape", () => {
      const pkg: CablePackage = {
        id: "dstv-compact",
        name: "DStv Compact",
        amount: "10500",
      };

      expect(pkg.id).toBe("dstv-compact");
      expect(pkg.name).toBe("DStv Compact");
      expect(pkg.amount).toBe("10500");
    });
  });

  describe("SmartCardInfo", () => {
    it("should have correct shape", () => {
      const cardInfo: SmartCardInfo = {
        customer_name: "Jane Doe",
        current_bouquet: "DStv Compact",
        due_date: "2025-02-15",
      };

      expect(cardInfo.customer_name).toBe("Jane Doe");
      expect(cardInfo.current_bouquet).toBe("DStv Compact");
      expect(cardInfo.due_date).toBe("2025-02-15");
    });
  });

  describe("ElectricityFormState", () => {
    it("should have correct shape with token", () => {
      const successState: ElectricityFormState = {
        success: true,
        message: "Payment successful",
        token: "1234-5678-9012",
      };

      expect(successState.success).toBe(true);
      expect(successState.message).toBe("Payment successful");
      expect(successState.token).toBe("1234-5678-9012");
    });

    it("should have correct shape without token", () => {
      const errorState: ElectricityFormState = {
        success: false,
        message: "Payment failed",
      };

      expect(errorState.success).toBe(false);
      expect(errorState.message).toBe("Payment failed");
      expect(errorState.token).toBeUndefined();
    });
  });

  describe("CableFormState", () => {
    it("should have correct shape", () => {
      const state: CableFormState = {
        success: true,
        message: "Subscription successful",
      };

      expect(state.success).toBe(true);
      expect(state.message).toBe("Subscription successful");
    });
  });

  describe("VerificationRequest", () => {
    it("should work for meter verification", () => {
      const request: VerificationRequest = {
        product_id: "ikeja-electric",
        meter_number: "12345678901",
        meter_type: "prepaid",
      };

      expect(request.product_id).toBe("ikeja-electric");
      expect(request.meter_number).toBe("12345678901");
      expect(request.meter_type).toBe("prepaid");
    });

    it("should work for smart card verification", () => {
      const request: VerificationRequest = {
        product_id: "dstv",
        smart_card_number: "1234567890",
      };

      expect(request.product_id).toBe("dstv");
      expect(request.smart_card_number).toBe("1234567890");
    });
  });

  describe("TransactionReceipt", () => {
    it("should have correct shape for electricity receipt", () => {
      const receipt: TransactionReceipt = {
        id: "txn-123",
        type: "electricity",
        amount: 5000,
        status: "completed",
        date: "2025-01-26T10:00:00Z",
        reference: "REF-123456",
        customerName: "John Doe",
        token: "1234-5678-9012",
        provider: "Ikeja Electric",
        details: {
          meter_number: "12345678901",
          meter_type: "prepaid",
        },
      };

      expect(receipt.id).toBe("txn-123");
      expect(receipt.type).toBe("electricity");
      expect(receipt.amount).toBe(5000);
      expect(receipt.status).toBe("completed");
      expect(receipt.token).toBe("1234-5678-9012");
      expect(receipt.details.meter_number).toBe("12345678901");
    });

    it("should have correct shape for cable receipt", () => {
      const receipt: TransactionReceipt = {
        id: "txn-456",
        type: "cable",
        amount: 10500,
        status: "completed",
        date: "2025-01-26T10:00:00Z",
        reference: "REF-654321",
        customerName: "Jane Doe",
        provider: "DSTV",
        details: {
          smart_card: "1234567890",
          package: "DStv Compact",
        },
      };

      expect(receipt.id).toBe("txn-456");
      expect(receipt.type).toBe("cable");
      expect(receipt.amount).toBe(10500);
      expect(receipt.token).toBeUndefined();
      expect(receipt.details.smart_card).toBe("1234567890");
    });
  });
});

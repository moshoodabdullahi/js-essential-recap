import { describe, it, expect } from "vitest";
import {
  isNetworkType,
  NETWORKS,
  QUICK_AMOUNTS,
  type NetworkType,
  type DataPlan,
  type AirtimePurchaseInput,
  type DataPurchaseInput,
  type PurchaseResult,
  type FormStep,
} from "../starter/types/services";

describe("Service Types", () => {
  describe("NetworkType", () => {
    it("should accept valid network types", () => {
      const validNetworks: NetworkType[] = ["mtn", "airtel", "glo", "9mobile"];
      validNetworks.forEach((network) => {
        expect(isNetworkType(network)).toBe(true);
      });
    });

    it("should reject invalid network types", () => {
      expect(isNetworkType("invalid")).toBe(false);
      expect(isNetworkType("MTN")).toBe(false); // Case sensitive
      expect(isNetworkType("")).toBe(false);
      expect(isNetworkType("vodafone")).toBe(false);
    });
  });

  describe("NETWORKS constant", () => {
    it("should have all four networks", () => {
      expect(NETWORKS).toHaveLength(4);
    });

    it("should have correct network structure", () => {
      NETWORKS.forEach((network) => {
        expect(network).toHaveProperty("id");
        expect(network).toHaveProperty("name");
        expect(network).toHaveProperty("color");
      });
    });

    it("should have MTN network with correct color", () => {
      const mtn = NETWORKS.find((n) => n.id === "mtn");
      expect(mtn).toBeDefined();
      expect(mtn?.name).toBe("MTN");
      expect(mtn?.color).toBe("#FFCC00");
    });

    it("should have Airtel network with correct color", () => {
      const airtel = NETWORKS.find((n) => n.id === "airtel");
      expect(airtel).toBeDefined();
      expect(airtel?.name).toBe("Airtel");
      expect(airtel?.color).toBe("#FF0000");
    });
  });

  describe("QUICK_AMOUNTS constant", () => {
    it("should have predefined amounts", () => {
      expect(QUICK_AMOUNTS).toContain(100);
      expect(QUICK_AMOUNTS).toContain(500);
      expect(QUICK_AMOUNTS).toContain(1000);
      expect(QUICK_AMOUNTS).toContain(5000);
    });

    it("should be readonly", () => {
      expect(QUICK_AMOUNTS).toHaveLength(6);
    });
  });

  describe("Type Structure Tests", () => {
    it("DataPlan should have required properties", () => {
      const plan: DataPlan = {
        id: "plan-1",
        name: "1GB Daily",
        network: "mtn",
        amount: "300",
        validity: "1 day",
        data_value: "1GB",
      };

      expect(plan.id).toBe("plan-1");
      expect(plan.name).toBe("1GB Daily");
      expect(plan.network).toBe("mtn");
      expect(plan.amount).toBe("300");
      expect(plan.validity).toBe("1 day");
      expect(plan.data_value).toBe("1GB");
    });

    it("AirtimePurchaseInput should have required properties", () => {
      const input: AirtimePurchaseInput = {
        network: "mtn",
        phone: "08012345678",
        amount: 500,
      };

      expect(input.network).toBe("mtn");
      expect(input.phone).toBe("08012345678");
      expect(input.amount).toBe(500);
    });

    it("DataPurchaseInput should have required properties", () => {
      const input: DataPurchaseInput = {
        network: "airtel",
        phone: "08098765432",
        planId: "plan-123",
        amount: 1000,
      };

      expect(input.network).toBe("airtel");
      expect(input.phone).toBe("08098765432");
      expect(input.planId).toBe("plan-123");
      expect(input.amount).toBe(1000);
    });

    it("PurchaseResult should have success and message", () => {
      const successResult: PurchaseResult = {
        success: true,
        message: "Purchase successful",
        transactionId: "TXN-123",
      };

      const failResult: PurchaseResult = {
        success: false,
        message: "Insufficient balance",
      };

      expect(successResult.success).toBe(true);
      expect(successResult.transactionId).toBe("TXN-123");
      expect(failResult.success).toBe(false);
      expect(failResult.transactionId).toBeUndefined();
    });

    it("FormStep should accept form and confirm", () => {
      const formStep: FormStep = "form";
      const confirmStep: FormStep = "confirm";

      expect(formStep).toBe("form");
      expect(confirmStep).toBe("confirm");
    });
  });
});

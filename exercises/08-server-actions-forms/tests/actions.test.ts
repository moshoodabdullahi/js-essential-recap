import { describe, it, expect } from "vitest";
import {
  purchaseAirtime,
  initialAirtimeState,
  type AirtimeFormState,
} from "../starter/actions/airtime";
import {
  payElectricity,
  initialElectricityState,
  type ElectricityFormState,
} from "../starter/actions/electricity";

/**
 * Helper to create FormData from an object
 */
function createFormData(data: Record<string, string>): FormData {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    formData.set(key, value);
  });
  return formData;
}

describe("Server Actions", () => {
  describe("purchaseAirtime", () => {
    it("should return success for valid airtime purchase", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        amount: "500",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toBeTruthy();
      expect(result.transaction).toBeDefined();
      expect(result.transaction?.reference).toMatch(/^AIR-/);
    });

    it("should return errors for missing network", async () => {
      const formData = createFormData({
        network: "",
        phone: "08012345678",
        amount: "500",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.network).toBeDefined();
    });

    it("should return errors for invalid phone number", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "invalid",
        amount: "500",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.phone).toBeDefined();
    });

    it("should return errors for amount below minimum", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        amount: "10",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.amount).toBeDefined();
    });

    it("should return errors for amount above maximum", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        amount: "100000",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.amount).toBeDefined();
    });

    it("should return multiple errors when multiple fields are invalid", async () => {
      const formData = createFormData({
        network: "invalid",
        phone: "123",
        amount: "10",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.network).toBeDefined();
      expect(result.errors?.phone).toBeDefined();
      expect(result.errors?.amount).toBeDefined();
    });

    it("should not include transaction on error", async () => {
      const formData = createFormData({
        network: "",
        phone: "",
        amount: "",
      });

      const result = await purchaseAirtime(initialAirtimeState, formData);

      expect(result.success).toBe(false);
      expect(result.transaction).toBeUndefined();
    });

    it("should work with all valid networks", async () => {
      const networks = ["mtn", "airtel", "glo", "9mobile"];

      for (const network of networks) {
        const formData = createFormData({
          network,
          phone: "08012345678",
          amount: "100",
        });

        const result = await purchaseAirtime(initialAirtimeState, formData);
        expect(result.success).toBe(true);
      }
    });
  });

  describe("payElectricity", () => {
    it("should return success for valid prepaid electricity payment", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: "5000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toBeTruthy();
      expect(result.transaction).toBeDefined();
      expect(result.transaction?.reference).toMatch(/^ELEC-/);
      expect(result.transaction?.token).toBeDefined(); // Prepaid should have token
    });

    it("should return success for valid postpaid electricity payment", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "postpaid",
        amount: "5000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(true);
      expect(result.transaction).toBeDefined();
      expect(result.transaction?.token).toBeUndefined(); // Postpaid should NOT have token
    });

    it("should return errors for empty disco", async () => {
      const formData = createFormData({
        disco: "",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: "5000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.disco).toBeDefined();
    });

    it("should return errors for invalid meter number length", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "123", // Too short
        meterType: "prepaid",
        amount: "5000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.meterNumber).toBeDefined();
    });

    it("should return errors for invalid meter type", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "invalid",
        amount: "5000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.meterType).toBeDefined();
    });

    it("should return errors for amount below minimum", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: "500",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.amount).toBeDefined();
    });

    it("should return errors for amount above maximum", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: "1000000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(false);
      expect(result.errors?.amount).toBeDefined();
    });

    it("should return token with exactly 20 digits for prepaid", async () => {
      const formData = createFormData({
        disco: "ikedc",
        meterNumber: "12345678901",
        meterType: "prepaid",
        amount: "5000",
      });

      const result = await payElectricity(initialElectricityState, formData);

      expect(result.success).toBe(true);
      expect(result.transaction?.token).toBeDefined();
      expect(result.transaction?.token?.length).toBe(20);
    });
  });

  describe("Initial States", () => {
    it("should have correct initial airtime state", () => {
      expect(initialAirtimeState.success).toBe(false);
      expect(initialAirtimeState.message).toBe("");
      expect(initialAirtimeState.errors).toBeUndefined();
      expect(initialAirtimeState.transaction).toBeUndefined();
    });

    it("should have correct initial electricity state", () => {
      expect(initialElectricityState.success).toBe(false);
      expect(initialElectricityState.message).toBe("");
      expect(initialElectricityState.errors).toBeUndefined();
      expect(initialElectricityState.transaction).toBeUndefined();
    });
  });

  describe("Type Safety", () => {
    it("AirtimeFormState should have correct structure", () => {
      const state: AirtimeFormState = {
        success: true,
        message: "Test",
        errors: {
          network: ["Error"],
          phone: ["Error"],
          amount: ["Error"],
        },
        transaction: {
          id: "123",
          reference: "AIR-123",
        },
      };

      expect(state.success).toBe(true);
      expect(state.errors?.network?.[0]).toBe("Error");
      expect(state.transaction?.id).toBe("123");
    });

    it("ElectricityFormState should have correct structure", () => {
      const state: ElectricityFormState = {
        success: true,
        message: "Test",
        errors: {
          disco: ["Error"],
          meterNumber: ["Error"],
          meterType: ["Error"],
          amount: ["Error"],
        },
        transaction: {
          id: "123",
          reference: "ELEC-123",
          token: "12345678901234567890",
        },
      };

      expect(state.success).toBe(true);
      expect(state.errors?.disco?.[0]).toBe("Error");
      expect(state.transaction?.token).toBe("12345678901234567890");
    });
  });
});

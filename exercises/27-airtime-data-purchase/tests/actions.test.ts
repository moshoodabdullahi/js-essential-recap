import { describe, it, expect } from "vitest";
import {
  purchaseAirtimeAction,
  purchaseDataAction,
} from "../starter/actions/services";

/**
 * Helper to create FormData from an object
 */
function createFormData(data: Record<string, string | number>): FormData {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    formData.append(key, String(value));
  });
  return formData;
}

describe("Service Actions", () => {
  describe("purchaseAirtimeAction", () => {
    const initialState = { success: false, message: "" };

    it("should succeed with valid input", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        amount: 500,
      });

      const result = await purchaseAirtimeAction(initialState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toContain("successful");
    });

    it("should include transaction reference on success", async () => {
      const formData = createFormData({
        network: "airtel",
        phone: "08098765432",
        amount: 1000,
      });

      const result = await purchaseAirtimeAction(initialState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toMatch(/TXN-/);
    });

    it("should fail with invalid network", async () => {
      const formData = createFormData({
        network: "invalid",
        phone: "08012345678",
        amount: 500,
      });

      const result = await purchaseAirtimeAction(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message).toBeTruthy();
    });

    it("should fail with invalid phone number", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "12345",
        amount: 500,
      });

      const result = await purchaseAirtimeAction(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message.toLowerCase()).toContain("phone");
    });

    it("should fail with amount below minimum", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        amount: 10,
      });

      const result = await purchaseAirtimeAction(initialState, formData);

      expect(result.success).toBe(false);
    });

    it("should fail with amount above maximum", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        amount: 100000,
      });

      const result = await purchaseAirtimeAction(initialState, formData);

      expect(result.success).toBe(false);
    });

    it("should work with all valid networks", async () => {
      const networks = ["mtn", "airtel", "glo", "9mobile"];

      for (const network of networks) {
        const formData = createFormData({
          network,
          phone: "08012345678",
          amount: 500,
        });

        const result = await purchaseAirtimeAction(initialState, formData);
        expect(result.success).toBe(true);
      }
    });
  });

  describe("purchaseDataAction", () => {
    const initialState = { success: false, message: "" };

    it("should succeed with valid input", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        planId: "plan-123",
        amount: 1000,
      });

      const result = await purchaseDataAction(initialState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toContain("successful");
    });

    it("should include transaction reference on success", async () => {
      const formData = createFormData({
        network: "glo",
        phone: "08098765432",
        planId: "plan-456",
        amount: 2000,
      });

      const result = await purchaseDataAction(initialState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toMatch(/TXN-/);
    });

    it("should fail with missing planId", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        planId: "",
        amount: 1000,
      });

      const result = await purchaseDataAction(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message.toLowerCase()).toContain("plan");
    });

    it("should fail with invalid phone number", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "not-a-phone",
        planId: "plan-123",
        amount: 1000,
      });

      const result = await purchaseDataAction(initialState, formData);

      expect(result.success).toBe(false);
    });

    it("should fail with zero amount", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        planId: "plan-123",
        amount: 0,
      });

      const result = await purchaseDataAction(initialState, formData);

      expect(result.success).toBe(false);
    });

    it("should fail with negative amount", async () => {
      const formData = createFormData({
        network: "mtn",
        phone: "08012345678",
        planId: "plan-123",
        amount: -500,
      });

      const result = await purchaseDataAction(initialState, formData);

      expect(result.success).toBe(false);
    });
  });
});

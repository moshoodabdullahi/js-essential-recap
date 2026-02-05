import { describe, it, expect } from "vitest";
import { updateProfile } from "../starter/actions/user";

describe("updateProfile Server Action", () => {
  const initialState = { success: false, message: "" };

  // Helper to create FormData
  function createFormData(data: Record<string, string>): FormData {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
    return formData;
  }

  describe("Validation", () => {
    it("should reject empty name", async () => {
      const formData = createFormData({
        name: "",
        email: "test@example.com",
        phone: "08012345678",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message).toBeTruthy();
    });

    it("should reject name shorter than 2 characters", async () => {
      const formData = createFormData({
        name: "A",
        email: "test@example.com",
        phone: "08012345678",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message.toLowerCase()).toContain("name");
    });

    it("should reject invalid email format", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "invalid-email",
        phone: "08012345678",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message.toLowerCase()).toContain("email");
    });

    it("should reject invalid phone number format", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "test@example.com",
        phone: "12345",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(false);
      expect(result.message.toLowerCase()).toContain("phone");
    });

    it("should reject non-Nigerian phone numbers", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "test@example.com",
        phone: "+1234567890",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(false);
    });
  });

  describe("Success Cases", () => {
    it("should accept valid profile data", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "john@example.com",
        phone: "08012345678",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(true);
      expect(result.message).toBeTruthy();
    });

    it("should accept valid MTN phone number (0803)", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "john@example.com",
        phone: "08031234567",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(true);
    });

    it("should accept valid Airtel phone number (0902)", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "john@example.com",
        phone: "09021234567",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(true);
    });

    it("should accept valid Glo phone number (0705)", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "john@example.com",
        phone: "07051234567",
      });

      const result = await updateProfile(initialState, formData);

      expect(result.success).toBe(true);
    });
  });

  describe("Return State", () => {
    it("should return success and message properties", async () => {
      const formData = createFormData({
        name: "John Doe",
        email: "john@example.com",
        phone: "08012345678",
      });

      const result = await updateProfile(initialState, formData);

      expect(result).toHaveProperty("success");
      expect(result).toHaveProperty("message");
      expect(typeof result.success).toBe("boolean");
      expect(typeof result.message).toBe("string");
    });
  });
});

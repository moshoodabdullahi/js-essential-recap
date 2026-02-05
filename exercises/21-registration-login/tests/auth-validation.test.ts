import { describe, it, expect } from "vitest";
import {
  signUpSchema,
  signInSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  validateFormData,
} from "../starter/validations/auth";

describe("Authentication Validation Schemas", () => {
  describe("signUpSchema", () => {
    it("should accept valid sign up data", () => {
      const validData = {
        fullName: "John Doe",
        email: "john@example.com",
        phone: "+2348012345678",
        password: "Password123",
        confirmPassword: "Password123",
      };

      const result = signUpSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should accept sign up without phone", () => {
      const validData = {
        fullName: "John Doe",
        email: "john@example.com",
        phone: "",
        password: "Password123",
        confirmPassword: "Password123",
      };

      const result = signUpSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject short full name", () => {
      const invalidData = {
        fullName: "J",
        email: "john@example.com",
        password: "Password123",
        confirmPassword: "Password123",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.fullName).toBeDefined();
      }
    });

    it("should reject invalid email", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "invalid-email",
        password: "Password123",
        confirmPassword: "Password123",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.email).toBeDefined();
      }
    });

    it("should reject password without uppercase", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "john@example.com",
        password: "password123",
        confirmPassword: "password123",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toBeDefined();
      }
    });

    it("should reject password without lowercase", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "john@example.com",
        password: "PASSWORD123",
        confirmPassword: "PASSWORD123",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toBeDefined();
      }
    });

    it("should reject password without number", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "john@example.com",
        password: "PasswordABC",
        confirmPassword: "PasswordABC",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toBeDefined();
      }
    });

    it("should reject password shorter than 8 characters", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "john@example.com",
        password: "Pass1",
        confirmPassword: "Pass1",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toBeDefined();
      }
    });

    it("should reject mismatched passwords", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "john@example.com",
        password: "Password123",
        confirmPassword: "Password456",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.confirmPassword).toBeDefined();
      }
    });

    it("should reject invalid phone format", () => {
      const invalidData = {
        fullName: "John Doe",
        email: "john@example.com",
        phone: "123",
        password: "Password123",
        confirmPassword: "Password123",
      };

      const result = signUpSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.phone).toBeDefined();
      }
    });
  });

  describe("signInSchema", () => {
    it("should accept valid sign in data", () => {
      const validData = {
        email: "john@example.com",
        password: "anypassword",
      };

      const result = signInSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const invalidData = {
        email: "invalid-email",
        password: "password123",
      };

      const result = signInSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.email).toBeDefined();
      }
    });

    it("should reject empty password", () => {
      const invalidData = {
        email: "john@example.com",
        password: "",
      };

      const result = signInSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toBeDefined();
      }
    });
  });

  describe("forgotPasswordSchema", () => {
    it("should accept valid email", () => {
      const validData = {
        email: "john@example.com",
      };

      const result = forgotPasswordSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject invalid email", () => {
      const invalidData = {
        email: "invalid-email",
      };

      const result = forgotPasswordSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe("resetPasswordSchema", () => {
    it("should accept valid passwords", () => {
      const validData = {
        password: "NewPassword123",
        confirmPassword: "NewPassword123",
      };

      const result = resetPasswordSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("should reject weak password", () => {
      const invalidData = {
        password: "weak",
        confirmPassword: "weak",
      };

      const result = resetPasswordSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it("should reject mismatched passwords", () => {
      const invalidData = {
        password: "NewPassword123",
        confirmPassword: "DifferentPassword123",
      };

      const result = resetPasswordSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe("validateFormData helper", () => {
    it("should return success with data for valid input", () => {
      const validData = {
        email: "john@example.com",
        password: "password123",
      };

      const result = validateFormData(signInSchema, validData);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data).toEqual(validData);
      }
    });

    it("should return errors for invalid input", () => {
      const invalidData = {
        email: "invalid-email",
        password: "",
      };

      const result = validateFormData(signInSchema, invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.errors).toBeDefined();
        expect(result.errors.email).toBeDefined();
        expect(result.errors.password).toBeDefined();
      }
    });
  });
});

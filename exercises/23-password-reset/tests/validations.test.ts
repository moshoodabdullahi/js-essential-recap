import { describe, it, expect } from "vitest";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} from "../starter/lib/validations/auth";

describe("Password Validation Schemas", () => {
  describe("forgotPasswordSchema", () => {
    it("should accept valid email", () => {
      const result = forgotPasswordSchema.safeParse({
        email: "user@example.com",
      });
      expect(result.success).toBe(true);
    });

    it("should reject empty email", () => {
      const result = forgotPasswordSchema.safeParse({
        email: "",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.email).toContain(
          "Email is required"
        );
      }
    });

    it("should reject invalid email format", () => {
      const result = forgotPasswordSchema.safeParse({
        email: "invalid-email",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.email).toContain(
          "Please enter a valid email address"
        );
      }
    });
  });

  describe("resetPasswordSchema", () => {
    it("should accept valid password and confirmPassword", () => {
      const result = resetPasswordSchema.safeParse({
        password: "Password123",
        confirmPassword: "Password123",
      });
      expect(result.success).toBe(true);
    });

    it("should reject password shorter than 8 characters", () => {
      const result = resetPasswordSchema.safeParse({
        password: "Pass1",
        confirmPassword: "Pass1",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toContain(
          "Password must be at least 8 characters"
        );
      }
    });

    it("should reject password without uppercase letter", () => {
      const result = resetPasswordSchema.safeParse({
        password: "password123",
        confirmPassword: "password123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toContain(
          "Password must contain at least one uppercase letter"
        );
      }
    });

    it("should reject password without lowercase letter", () => {
      const result = resetPasswordSchema.safeParse({
        password: "PASSWORD123",
        confirmPassword: "PASSWORD123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toContain(
          "Password must contain at least one lowercase letter"
        );
      }
    });

    it("should reject password without number", () => {
      const result = resetPasswordSchema.safeParse({
        password: "PasswordOnly",
        confirmPassword: "PasswordOnly",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.password).toContain(
          "Password must contain at least one number"
        );
      }
    });

    it("should reject when passwords do not match", () => {
      const result = resetPasswordSchema.safeParse({
        password: "Password123",
        confirmPassword: "Password456",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.confirmPassword).toContain(
          "Passwords do not match"
        );
      }
    });
  });

  describe("changePasswordSchema", () => {
    it("should accept valid password change", () => {
      const result = changePasswordSchema.safeParse({
        currentPassword: "OldPassword123",
        newPassword: "NewPassword456",
        confirmNewPassword: "NewPassword456",
      });
      expect(result.success).toBe(true);
    });

    it("should reject empty current password", () => {
      const result = changePasswordSchema.safeParse({
        currentPassword: "",
        newPassword: "NewPassword456",
        confirmNewPassword: "NewPassword456",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.currentPassword).toContain(
          "Current password is required"
        );
      }
    });

    it("should reject when new passwords do not match", () => {
      const result = changePasswordSchema.safeParse({
        currentPassword: "OldPassword123",
        newPassword: "NewPassword456",
        confirmNewPassword: "DifferentPassword789",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.confirmNewPassword).toContain(
          "Passwords do not match"
        );
      }
    });

    it("should reject when new password is same as current", () => {
      const result = changePasswordSchema.safeParse({
        currentPassword: "SamePassword123",
        newPassword: "SamePassword123",
        confirmNewPassword: "SamePassword123",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.newPassword).toContain(
          "New password must be different from current password"
        );
      }
    });
  });
});

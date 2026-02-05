import { describe, it, expect } from "vitest";
import {
  forgotPassword,
  resetPassword,
  changePassword,
} from "../starter/actions/password";

describe("Password Server Actions", () => {
  describe("forgotPassword", () => {
    it("should return success for valid email", async () => {
      const formData = new FormData();
      formData.set("email", "user@example.com");

      const result = await forgotPassword({}, formData);

      expect(result.success).toBe(true);
      expect(result.message).toBe(
        "If an account exists with this email, you will receive a password reset link."
      );
    });

    it("should return validation error for invalid email", async () => {
      const formData = new FormData();
      formData.set("email", "invalid-email");

      const result = await forgotPassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.error).toBe("Validation failed");
      expect(result.errors?.email).toBeDefined();
    });

    it("should return validation error for empty email", async () => {
      const formData = new FormData();
      formData.set("email", "");

      const result = await forgotPassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.error).toBe("Validation failed");
    });

    it("should handle rate limiting", async () => {
      const formData = new FormData();
      formData.set("email", "ratelimit@test.com");

      const result = await forgotPassword({}, formData);

      expect(result.error).toBe("Too many requests. Please try again later.");
    });
  });

  describe("resetPassword", () => {
    it("should return success for valid password reset", async () => {
      const formData = new FormData();
      formData.set("password", "NewPassword123");
      formData.set("confirmPassword", "NewPassword123");

      const result = await resetPassword({}, formData);

      expect(result.success).toBe(true);
      expect(result.message).toBe("Password updated successfully");
    });

    it("should return validation error for weak password", async () => {
      const formData = new FormData();
      formData.set("password", "weak");
      formData.set("confirmPassword", "weak");

      const result = await resetPassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.error).toBe("Validation failed");
      expect(result.errors?.password).toBeDefined();
    });

    it("should return error when passwords do not match", async () => {
      const formData = new FormData();
      formData.set("password", "Password123");
      formData.set("confirmPassword", "Password456");

      const result = await resetPassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.error).toBe("Validation failed");
      expect(result.errors?.confirmPassword).toContain("Passwords do not match");
    });

    it("should return error for same password", async () => {
      const formData = new FormData();
      formData.set("password", "SamePassword1");
      formData.set("confirmPassword", "SamePassword1");

      const result = await resetPassword({}, formData);

      expect(result.error).toBe(
        "New password must be different from your current password"
      );
    });
  });

  describe("changePassword", () => {
    it("should return success for valid password change", async () => {
      const formData = new FormData();
      formData.set("currentPassword", "currentpass");
      formData.set("newPassword", "NewPassword123");
      formData.set("confirmNewPassword", "NewPassword123");

      const result = await changePassword({}, formData);

      expect(result.success).toBe(true);
      expect(result.message).toBe("Password changed successfully");
    });

    it("should return error for incorrect current password", async () => {
      const formData = new FormData();
      formData.set("currentPassword", "wrongpassword");
      formData.set("newPassword", "NewPassword123");
      formData.set("confirmNewPassword", "NewPassword123");

      const result = await changePassword({}, formData);

      expect(result.error).toBe("Current password is incorrect");
    });

    it("should return validation error for empty current password", async () => {
      const formData = new FormData();
      formData.set("currentPassword", "");
      formData.set("newPassword", "NewPassword123");
      formData.set("confirmNewPassword", "NewPassword123");

      const result = await changePassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.error).toBe("Validation failed");
    });

    it("should return error when new passwords do not match", async () => {
      const formData = new FormData();
      formData.set("currentPassword", "currentpass");
      formData.set("newPassword", "NewPassword123");
      formData.set("confirmNewPassword", "DifferentPassword456");

      const result = await changePassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.errors?.confirmNewPassword).toContain(
        "Passwords do not match"
      );
    });

    it("should return error when new password same as current", async () => {
      const formData = new FormData();
      formData.set("currentPassword", "SamePassword123");
      formData.set("newPassword", "SamePassword123");
      formData.set("confirmNewPassword", "SamePassword123");

      const result = await changePassword({}, formData);

      expect(result.success).toBeFalsy();
      expect(result.errors?.newPassword).toContain(
        "New password must be different from current password"
      );
    });
  });
});

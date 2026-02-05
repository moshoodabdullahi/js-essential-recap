import { describe, it, expect } from "vitest";
import {
  checkPasswordRequirements,
  calculateStrength,
  getStrengthLabel,
  getStrengthColor,
} from "../starter/components/PasswordStrength";

describe("PasswordStrength Component", () => {
  describe("checkPasswordRequirements", () => {
    it("should return all requirements as not met for empty password", () => {
      const requirements = checkPasswordRequirements("");
      expect(requirements).toHaveLength(4);
      expect(requirements.every((r) => !r.met)).toBe(true);
    });

    it("should detect length requirement", () => {
      const shortPassword = checkPasswordRequirements("Short1");
      const longPassword = checkPasswordRequirements("LongEnough1");

      const lengthReqShort = shortPassword.find((r) =>
        r.label.includes("8 characters")
      );
      const lengthReqLong = longPassword.find((r) =>
        r.label.includes("8 characters")
      );

      expect(lengthReqShort?.met).toBe(false);
      expect(lengthReqLong?.met).toBe(true);
    });

    it("should detect uppercase requirement", () => {
      const noUpper = checkPasswordRequirements("lowercase123");
      const withUpper = checkPasswordRequirements("Uppercase123");

      const upperReqNo = noUpper.find((r) => r.label.includes("uppercase"));
      const upperReqWith = withUpper.find((r) => r.label.includes("uppercase"));

      expect(upperReqNo?.met).toBe(false);
      expect(upperReqWith?.met).toBe(true);
    });

    it("should detect lowercase requirement", () => {
      const noLower = checkPasswordRequirements("UPPERCASE123");
      const withLower = checkPasswordRequirements("UPPERCASEa123");

      const lowerReqNo = noLower.find((r) => r.label.includes("lowercase"));
      const lowerReqWith = withLower.find((r) => r.label.includes("lowercase"));

      expect(lowerReqNo?.met).toBe(false);
      expect(lowerReqWith?.met).toBe(true);
    });

    it("should detect number requirement", () => {
      const noNumber = checkPasswordRequirements("NoNumbersHere");
      const withNumber = checkPasswordRequirements("HasNumber1");

      const numReqNo = noNumber.find((r) => r.label.includes("number"));
      const numReqWith = withNumber.find((r) => r.label.includes("number"));

      expect(numReqNo?.met).toBe(false);
      expect(numReqWith?.met).toBe(true);
    });

    it("should show all requirements met for strong password", () => {
      const requirements = checkPasswordRequirements("StrongPassword123");
      expect(requirements.every((r) => r.met)).toBe(true);
    });
  });

  describe("calculateStrength", () => {
    it("should return 0 for no requirements met", () => {
      const requirements = [
        { label: "Test 1", met: false },
        { label: "Test 2", met: false },
        { label: "Test 3", met: false },
        { label: "Test 4", met: false },
      ];
      expect(calculateStrength(requirements)).toBe(0);
    });

    it("should return 25 for 1 of 4 requirements met", () => {
      const requirements = [
        { label: "Test 1", met: true },
        { label: "Test 2", met: false },
        { label: "Test 3", met: false },
        { label: "Test 4", met: false },
      ];
      expect(calculateStrength(requirements)).toBe(25);
    });

    it("should return 50 for 2 of 4 requirements met", () => {
      const requirements = [
        { label: "Test 1", met: true },
        { label: "Test 2", met: true },
        { label: "Test 3", met: false },
        { label: "Test 4", met: false },
      ];
      expect(calculateStrength(requirements)).toBe(50);
    });

    it("should return 100 for all requirements met", () => {
      const requirements = [
        { label: "Test 1", met: true },
        { label: "Test 2", met: true },
        { label: "Test 3", met: true },
        { label: "Test 4", met: true },
      ];
      expect(calculateStrength(requirements)).toBe(100);
    });
  });

  describe("getStrengthLabel", () => {
    it("should return 'Weak' for 0-25%", () => {
      expect(getStrengthLabel(0)).toBe("Weak");
      expect(getStrengthLabel(25)).toBe("Weak");
    });

    it("should return 'Fair' for 26-50%", () => {
      expect(getStrengthLabel(26)).toBe("Fair");
      expect(getStrengthLabel(50)).toBe("Fair");
    });

    it("should return 'Good' for 51-75%", () => {
      expect(getStrengthLabel(51)).toBe("Good");
      expect(getStrengthLabel(75)).toBe("Good");
    });

    it("should return 'Strong' for 76-100%", () => {
      expect(getStrengthLabel(76)).toBe("Strong");
      expect(getStrengthLabel(100)).toBe("Strong");
    });
  });

  describe("getStrengthColor", () => {
    it("should return red for weak passwords", () => {
      expect(getStrengthColor(0)).toBe("bg-red-500");
      expect(getStrengthColor(25)).toBe("bg-red-500");
    });

    it("should return yellow for fair passwords", () => {
      expect(getStrengthColor(26)).toBe("bg-yellow-500");
      expect(getStrengthColor(50)).toBe("bg-yellow-500");
    });

    it("should return blue for good passwords", () => {
      expect(getStrengthColor(51)).toBe("bg-blue-500");
      expect(getStrengthColor(75)).toBe("bg-blue-500");
    });

    it("should return green for strong passwords", () => {
      expect(getStrengthColor(76)).toBe("bg-green-500");
      expect(getStrengthColor(100)).toBe("bg-green-500");
    });
  });
});

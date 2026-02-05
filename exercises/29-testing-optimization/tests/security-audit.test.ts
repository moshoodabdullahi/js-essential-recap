import { describe, it, expect } from "vitest";
import {
  checkHTTPS,
  checkSecurityHeader,
  checkAllSecurityHeaders,
  checkEnvVariable,
  validateEnvVariables,
  checkRateLimiting,
  checkCSRFProtection,
  checkInputValidation,
  validatePhoneNumber,
  validateAmount,
  runSecurityAudit,
  calculateSecurityScore,
} from "../starter/lib/security-audit";

describe("Security Audit", () => {
  describe("checkHTTPS", () => {
    it("should pass when HTTPS is enabled", () => {
      const result = checkHTTPS(true);
      expect(result.status).toBe("pass");
      expect(result.severity).toBe("critical");
      expect(result.score).toBe(100);
    });

    it("should fail when HTTPS is disabled", () => {
      const result = checkHTTPS(false);
      expect(result.status).toBe("fail");
      expect(result.score).toBe(0);
      expect(result.recommendation).toBeDefined();
    });
  });

  describe("checkSecurityHeader", () => {
    it("should pass when header is set", () => {
      const result = checkSecurityHeader("strictTransportSecurity", true, "critical");
      expect(result.status).toBe("pass");
      expect(result.id).toContain("sec-header");
    });

    it("should fail when header is not set", () => {
      const result = checkSecurityHeader("xFrameOptions", false, "high");
      expect(result.status).toBe("fail");
      expect(result.recommendation).toBeDefined();
    });
  });

  describe("checkAllSecurityHeaders", () => {
    it("should check all security headers", () => {
      const headers = {
        strictTransportSecurity: true,
        xFrameOptions: true,
        xContentTypeOptions: false,
        referrerPolicy: true,
        contentSecurityPolicy: false,
      };

      const results = checkAllSecurityHeaders(headers);

      expect(results.length).toBe(5);
      const passed = results.filter((r) => r.status === "pass");
      const failed = results.filter((r) => r.status === "fail");
      expect(passed.length).toBe(3);
      expect(failed.length).toBe(2);
    });
  });

  describe("checkEnvVariable", () => {
    it("should pass for required variable that is set", () => {
      const result = checkEnvVariable({
        name: "DATABASE_URL",
        required: true,
        isPublic: false,
        isSet: true,
      });
      expect(result.status).toBe("pass");
    });

    it("should fail for required variable that is not set", () => {
      const result = checkEnvVariable({
        name: "API_KEY",
        required: true,
        isPublic: false,
        isSet: false,
      });
      expect(result.status).toBe("fail");
      expect(result.severity).toBe("critical");
    });

    it("should warn for public variable with sensitive name", () => {
      const result = checkEnvVariable({
        name: "NEXT_PUBLIC_SECRET_KEY",
        required: true,
        isPublic: true,
        isSet: true,
      });
      expect(result.status).toBe("warning");
    });

    it("should pass for optional variable that is not set", () => {
      const result = checkEnvVariable({
        name: "OPTIONAL_VAR",
        required: false,
        isPublic: false,
        isSet: false,
      });
      expect(result.status).toBe("pass");
    });
  });

  describe("validateEnvVariables", () => {
    it("should validate all required environment variables", () => {
      const envVars = {
        NEXT_PUBLIC_APP_URL: "https://app.example.com",
        NEXT_PUBLIC_SUPABASE_URL: "https://supabase.example.com",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
        SUPABASE_SERVICE_KEY: undefined,
        RIZPAY_API_URL: "https://api.rizpay.app",
        RIZPAY_API_KEY: "",
        RIZPAY_SECRET_KEY: "secret",
      };

      const results = validateEnvVariables(envVars);

      expect(results.length).toBeGreaterThan(0);
      const setVars = results.filter((r) => r.isSet);
      expect(setVars.length).toBe(5); // Empty string is falsy
    });
  });

  describe("checkRateLimiting", () => {
    it("should pass when rate limiting is enabled", () => {
      const result = checkRateLimiting(true);
      expect(result.status).toBe("pass");
      expect(result.severity).toBe("high");
    });

    it("should fail when rate limiting is disabled", () => {
      const result = checkRateLimiting(false);
      expect(result.status).toBe("fail");
      expect(result.recommendation).toContain("upstash");
    });
  });

  describe("checkCSRFProtection", () => {
    it("should pass when CSRF protection is enabled", () => {
      const result = checkCSRFProtection(true);
      expect(result.status).toBe("pass");
      expect(result.severity).toBe("critical");
    });
  });

  describe("checkInputValidation", () => {
    it("should pass when input validation is enabled", () => {
      const result = checkInputValidation(true);
      expect(result.status).toBe("pass");
    });

    it("should fail when input validation is disabled", () => {
      const result = checkInputValidation(false);
      expect(result.status).toBe("fail");
      expect(result.recommendation).toContain("Zod");
    });
  });

  describe("validatePhoneNumber", () => {
    it("should accept valid Nigerian phone numbers", () => {
      expect(validatePhoneNumber("08012345678")).toBe(true);
      expect(validatePhoneNumber("09112345678")).toBe(true);
      expect(validatePhoneNumber("07012345678")).toBe(true);
      expect(validatePhoneNumber("08112345678")).toBe(true);
    });

    it("should reject invalid phone numbers", () => {
      expect(validatePhoneNumber("06012345678")).toBe(false); // Invalid second digit
      expect(validatePhoneNumber("0801234567")).toBe(false); // Too short
      expect(validatePhoneNumber("080123456789")).toBe(false); // Too long
      expect(validatePhoneNumber("18012345678")).toBe(false); // Doesn't start with 0
      expect(validatePhoneNumber("08212345678")).toBe(false); // Invalid third digit
      expect(validatePhoneNumber("")).toBe(false);
      expect(validatePhoneNumber("abcdefghijk")).toBe(false);
    });
  });

  describe("validateAmount", () => {
    it("should accept valid amounts", () => {
      expect(validateAmount(100).valid).toBe(true);
      expect(validateAmount(500.50).valid).toBe(true);
      expect(validateAmount(1000000).valid).toBe(true);
      expect(validateAmount(50).valid).toBe(true);
    });

    it("should reject negative amounts", () => {
      const result = validateAmount(-100);
      expect(result.valid).toBe(false);
      expect(result.error).toContain("positive");
    });

    it("should reject zero", () => {
      const result = validateAmount(0);
      expect(result.valid).toBe(false);
    });

    it("should reject amounts below minimum", () => {
      const result = validateAmount(10, 50, 1000000);
      expect(result.valid).toBe(false);
      expect(result.error).toContain("50");
    });

    it("should reject amounts above maximum", () => {
      const result = validateAmount(2000000, 50, 1000000);
      expect(result.valid).toBe(false);
      expect(result.error).toContain("1000000");
    });

    it("should reject amounts with more than 2 decimal places", () => {
      const result = validateAmount(100.123);
      expect(result.valid).toBe(false);
      expect(result.error).toContain("decimal");
    });

    it("should accept custom min/max", () => {
      expect(validateAmount(100, 100, 500).valid).toBe(true);
      expect(validateAmount(500, 100, 500).valid).toBe(true);
    });
  });

  describe("runSecurityAudit", () => {
    it("should run all security checks", async () => {
      const config = {
        httpsEnabled: true,
        securityHeaders: {
          strictTransportSecurity: true,
          xFrameOptions: true,
          xContentTypeOptions: true,
          referrerPolicy: true,
          contentSecurityPolicy: false,
        },
        envVariables: [
          { name: "API_KEY", required: true, isPublic: false, isSet: true },
        ],
        rateLimitingEnabled: true,
        csrfProtection: true,
        inputValidation: true,
      };

      const results = await runSecurityAudit(config);

      expect(results.length).toBeGreaterThan(5);
      expect(results.every((r) => r.check.category === "security")).toBe(true);
    });
  });

  describe("calculateSecurityScore", () => {
    it("should calculate weighted score based on severity", () => {
      const checks = [
        { id: "1", name: "Critical Pass", description: "", category: "security" as const, severity: "critical" as const, status: "pass" as const, score: 100 },
        { id: "2", name: "Critical Fail", description: "", category: "security" as const, severity: "critical" as const, status: "fail" as const, score: 0 },
        { id: "3", name: "Low Pass", description: "", category: "security" as const, severity: "low" as const, status: "pass" as const, score: 100 },
      ];

      const score = calculateSecurityScore(checks);

      // Weight: critical=3, low=0.5
      // (100*3 + 0*3 + 100*0.5) / (3 + 3 + 0.5) = 350 / 6.5 = ~54
      expect(score).toBeGreaterThan(50);
      expect(score).toBeLessThan(60);
    });

    it("should return 100 for all passing checks", () => {
      const checks = [
        { id: "1", name: "Check 1", description: "", category: "security" as const, severity: "high" as const, status: "pass" as const, score: 100 },
        { id: "2", name: "Check 2", description: "", category: "security" as const, severity: "high" as const, status: "pass" as const, score: 100 },
      ];

      expect(calculateSecurityScore(checks)).toBe(100);
    });

    it("should return 0 for all failing checks", () => {
      const checks = [
        { id: "1", name: "Check 1", description: "", category: "security" as const, severity: "high" as const, status: "fail" as const, score: 0 },
        { id: "2", name: "Check 2", description: "", category: "security" as const, severity: "high" as const, status: "fail" as const, score: 0 },
      ];

      expect(calculateSecurityScore(checks)).toBe(0);
    });
  });
});

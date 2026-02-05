import { describe, it, expect } from "vitest";
import {
  isAuditStatus,
  isAuditCategory,
  isAuditSeverity,
  PERFORMANCE_THRESHOLDS,
  REQUIRED_ENV_VARS,
  type AuditStatus,
  type AuditCategory,
  type AuditSeverity,
  type AuditCheck,
  type AuditResult,
  type AuditReport,
  type AuditSummary,
  type PerformanceMetrics,
  type SecurityConfig,
  type SecurityHeaders,
  type EnvVariableCheck,
  type AccessibilityCheck,
  type SEOCheck,
  type FunctionalityCheck,
} from "../starter/types/audit";

describe("Audit Types", () => {
  describe("AuditStatus", () => {
    it("should accept valid audit statuses", () => {
      const validStatuses: AuditStatus[] = ["pass", "fail", "warning", "skip"];
      validStatuses.forEach((status) => {
        expect(isAuditStatus(status)).toBe(true);
      });
    });

    it("should reject invalid audit statuses", () => {
      expect(isAuditStatus("invalid")).toBe(false);
      expect(isAuditStatus("success")).toBe(false);
      expect(isAuditStatus("error")).toBe(false);
      expect(isAuditStatus("")).toBe(false);
    });
  });

  describe("AuditCategory", () => {
    it("should accept valid audit categories", () => {
      const validCategories: AuditCategory[] = [
        "performance",
        "security",
        "accessibility",
        "seo",
        "functionality",
      ];
      validCategories.forEach((category) => {
        expect(isAuditCategory(category)).toBe(true);
      });
    });

    it("should reject invalid audit categories", () => {
      expect(isAuditCategory("invalid")).toBe(false);
      expect(isAuditCategory("design")).toBe(false);
      expect(isAuditCategory("")).toBe(false);
    });
  });

  describe("AuditSeverity", () => {
    it("should accept valid severity levels", () => {
      const validSeverities: AuditSeverity[] = [
        "critical",
        "high",
        "medium",
        "low",
        "info",
      ];
      validSeverities.forEach((severity) => {
        expect(isAuditSeverity(severity)).toBe(true);
      });
    });

    it("should reject invalid severity levels", () => {
      expect(isAuditSeverity("invalid")).toBe(false);
      expect(isAuditSeverity("urgent")).toBe(false);
      expect(isAuditSeverity("")).toBe(false);
    });
  });

  describe("PERFORMANCE_THRESHOLDS", () => {
    it("should have thresholds for all Core Web Vitals", () => {
      expect(PERFORMANCE_THRESHOLDS.lcp).toBeDefined();
      expect(PERFORMANCE_THRESHOLDS.fid).toBeDefined();
      expect(PERFORMANCE_THRESHOLDS.cls).toBeDefined();
      expect(PERFORMANCE_THRESHOLDS.ttfb).toBeDefined();
      expect(PERFORMANCE_THRESHOLDS.fcp).toBeDefined();
    });

    it("should have correct LCP thresholds", () => {
      expect(PERFORMANCE_THRESHOLDS.lcp.good).toBe(2500);
      expect(PERFORMANCE_THRESHOLDS.lcp.needsImprovement).toBe(4000);
    });

    it("should have correct CLS thresholds", () => {
      expect(PERFORMANCE_THRESHOLDS.cls.good).toBe(0.1);
      expect(PERFORMANCE_THRESHOLDS.cls.needsImprovement).toBe(0.25);
    });
  });

  describe("REQUIRED_ENV_VARS", () => {
    it("should have required environment variables", () => {
      expect(REQUIRED_ENV_VARS.length).toBeGreaterThan(0);
    });

    it("should include Supabase variables", () => {
      const names = REQUIRED_ENV_VARS.map((v) => v.name);
      expect(names).toContain("NEXT_PUBLIC_SUPABASE_URL");
      expect(names).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
      expect(names).toContain("SUPABASE_SERVICE_KEY");
    });

    it("should mark public variables correctly", () => {
      const publicVars = REQUIRED_ENV_VARS.filter((v) => v.isPublic);
      publicVars.forEach((v) => {
        expect(v.name.startsWith("NEXT_PUBLIC_")).toBe(true);
      });
    });

    it("should mark private variables correctly", () => {
      const privateVars = REQUIRED_ENV_VARS.filter((v) => !v.isPublic);
      privateVars.forEach((v) => {
        expect(v.name.startsWith("NEXT_PUBLIC_")).toBe(false);
      });
    });
  });

  describe("Type Structure Tests", () => {
    it("AuditCheck should have required properties", () => {
      const check: AuditCheck = {
        id: "test-check",
        name: "Test Check",
        description: "A test check",
        category: "performance",
        severity: "high",
        status: "pass",
      };

      expect(check.id).toBe("test-check");
      expect(check.category).toBe("performance");
      expect(check.status).toBe("pass");
    });

    it("AuditCheck should allow optional properties", () => {
      const check: AuditCheck = {
        id: "test-check",
        name: "Test Check",
        description: "A test check",
        category: "performance",
        severity: "high",
        status: "fail",
        score: 75,
        threshold: 80,
        message: "Score below threshold",
        recommendation: "Improve performance",
      };

      expect(check.score).toBe(75);
      expect(check.recommendation).toBe("Improve performance");
    });

    it("AuditResult should wrap AuditCheck with metadata", () => {
      const result: AuditResult = {
        check: {
          id: "test-check",
          name: "Test Check",
          description: "A test check",
          category: "performance",
          severity: "high",
          status: "pass",
        },
        timestamp: new Date(),
        duration: 100,
      };

      expect(result.check.id).toBe("test-check");
      expect(result.duration).toBe(100);
    });

    it("PerformanceMetrics should have Core Web Vitals", () => {
      const metrics: PerformanceMetrics = {
        lcp: 2000,
        fid: 50,
        cls: 0.05,
        ttfb: 500,
        fcp: 1500,
      };

      expect(metrics.lcp).toBe(2000);
      expect(metrics.cls).toBe(0.05);
    });

    it("PerformanceMetrics should allow optional properties", () => {
      const metrics: PerformanceMetrics = {
        lcp: 2000,
        fid: 50,
        cls: 0.05,
        ttfb: 500,
        fcp: 1500,
        bundleSize: 150,
        imageOptimization: true,
        codeSplitting: true,
      };

      expect(metrics.bundleSize).toBe(150);
      expect(metrics.imageOptimization).toBe(true);
    });

    it("SecurityHeaders should have all required headers", () => {
      const headers: SecurityHeaders = {
        strictTransportSecurity: true,
        xFrameOptions: true,
        xContentTypeOptions: true,
        referrerPolicy: true,
        contentSecurityPolicy: false,
      };

      expect(headers.strictTransportSecurity).toBe(true);
      expect(headers.contentSecurityPolicy).toBe(false);
    });

    it("EnvVariableCheck should have required properties", () => {
      const envVar: EnvVariableCheck = {
        name: "NEXT_PUBLIC_APP_URL",
        required: true,
        isPublic: true,
        isSet: true,
      };

      expect(envVar.name).toBe("NEXT_PUBLIC_APP_URL");
      expect(envVar.required).toBe(true);
    });

    it("AccessibilityCheck should have all check properties", () => {
      const check: AccessibilityCheck = {
        keyboardNavigation: true,
        screenReaderCompatible: true,
        colorContrast: true,
        focusIndicators: true,
        ariaLabels: true,
        semanticHtml: true,
      };

      expect(check.keyboardNavigation).toBe(true);
      expect(check.semanticHtml).toBe(true);
    });

    it("SEOCheck should have all check properties", () => {
      const check: SEOCheck = {
        metaTags: true,
        openGraphImages: true,
        sitemap: false,
        robotsTxt: true,
        structuredData: false,
        canonicalUrls: true,
      };

      expect(check.metaTags).toBe(true);
      expect(check.sitemap).toBe(false);
    });

    it("FunctionalityCheck should have all check properties", () => {
      const check: FunctionalityCheck = {
        authFlowsWorking: true,
        walletFundingWorking: true,
        billPaymentsWorking: true,
        transactionHistoryWorking: true,
        errorHandlingWorking: true,
      };

      expect(check.authFlowsWorking).toBe(true);
      expect(check.billPaymentsWorking).toBe(true);
    });
  });
});

import { describe, it, expect } from "vitest";
import {
  getPerformanceStatus,
  calculatePerformanceScore,
  checkLCP,
  checkFID,
  checkCLS,
  checkTTFB,
  checkBundleSize,
  checkImageOptimization,
  checkCodeSplitting,
  runPerformanceAudit,
  calculateOverallPerformanceScore,
} from "../starter/lib/performance-audit";
import { PERFORMANCE_THRESHOLDS } from "../starter/types/audit";

describe("Performance Audit", () => {
  describe("getPerformanceStatus", () => {
    it("should return pass for values at or below good threshold", () => {
      expect(getPerformanceStatus(2000, 2500, 4000, true)).toBe("pass");
      expect(getPerformanceStatus(2500, 2500, 4000, true)).toBe("pass");
    });

    it("should return warning for values between thresholds", () => {
      expect(getPerformanceStatus(3000, 2500, 4000, true)).toBe("warning");
      expect(getPerformanceStatus(3500, 2500, 4000, true)).toBe("warning");
    });

    it("should return fail for values above needsImprovement threshold", () => {
      expect(getPerformanceStatus(4500, 2500, 4000, true)).toBe("fail");
      expect(getPerformanceStatus(5000, 2500, 4000, true)).toBe("fail");
    });

    it("should handle lowerIsBetter=false correctly", () => {
      expect(getPerformanceStatus(100, 80, 60, false)).toBe("pass");
      expect(getPerformanceStatus(70, 80, 60, false)).toBe("warning");
      expect(getPerformanceStatus(50, 80, 60, false)).toBe("fail");
    });
  });

  describe("calculatePerformanceScore", () => {
    it("should return 100 for values at good threshold", () => {
      expect(calculatePerformanceScore(2500, 2500, 4000, true)).toBe(100);
    });

    it("should return 0 for values at needsImprovement threshold", () => {
      expect(calculatePerformanceScore(4000, 2500, 4000, true)).toBe(0);
    });

    it("should return 50 for values halfway between thresholds", () => {
      const score = calculatePerformanceScore(3250, 2500, 4000, true);
      expect(score).toBe(50);
    });

    it("should return 100 for values better than good threshold", () => {
      expect(calculatePerformanceScore(1000, 2500, 4000, true)).toBe(100);
    });

    it("should return 0 for values worse than needsImprovement", () => {
      expect(calculatePerformanceScore(5000, 2500, 4000, true)).toBe(0);
    });
  });

  describe("checkLCP", () => {
    it("should pass for good LCP values", () => {
      const result = checkLCP(2000);
      expect(result.status).toBe("pass");
      expect(result.id).toBe("perf-lcp");
      expect(result.category).toBe("performance");
      expect(result.severity).toBe("high");
    });

    it("should warn for needs improvement LCP values", () => {
      const result = checkLCP(3000);
      expect(result.status).toBe("warning");
      expect(result.recommendation).toBeDefined();
    });

    it("should fail for poor LCP values", () => {
      const result = checkLCP(5000);
      expect(result.status).toBe("fail");
      expect(result.score).toBe(0);
    });

    it("should include threshold in result", () => {
      const result = checkLCP(2000);
      expect(result.threshold).toBe(PERFORMANCE_THRESHOLDS.lcp.good);
    });
  });

  describe("checkFID", () => {
    it("should pass for good FID values", () => {
      const result = checkFID(50);
      expect(result.status).toBe("pass");
      expect(result.score).toBe(100);
    });

    it("should fail for poor FID values", () => {
      const result = checkFID(400);
      expect(result.status).toBe("fail");
    });
  });

  describe("checkCLS", () => {
    it("should pass for good CLS values", () => {
      const result = checkCLS(0.05);
      expect(result.status).toBe("pass");
    });

    it("should fail for poor CLS values", () => {
      const result = checkCLS(0.3);
      expect(result.status).toBe("fail");
    });
  });

  describe("checkTTFB", () => {
    it("should pass for good TTFB values", () => {
      const result = checkTTFB(500);
      expect(result.status).toBe("pass");
      expect(result.severity).toBe("medium");
    });
  });

  describe("checkBundleSize", () => {
    it("should pass for small bundles", () => {
      const result = checkBundleSize(150);
      expect(result.status).toBe("pass");
      expect(result.id).toBe("perf-bundle-size");
    });

    it("should fail for large bundles", () => {
      const result = checkBundleSize(600);
      expect(result.status).toBe("fail");
      expect(result.recommendation).toContain("code splitting");
    });
  });

  describe("checkImageOptimization", () => {
    it("should pass when images are optimized", () => {
      const result = checkImageOptimization(true);
      expect(result.status).toBe("pass");
      expect(result.score).toBe(100);
    });

    it("should fail when images are not optimized", () => {
      const result = checkImageOptimization(false);
      expect(result.status).toBe("fail");
      expect(result.recommendation).toContain("Next.js Image");
    });
  });

  describe("checkCodeSplitting", () => {
    it("should pass when code splitting is implemented", () => {
      const result = checkCodeSplitting(true);
      expect(result.status).toBe("pass");
    });

    it("should warn when code splitting is not implemented", () => {
      const result = checkCodeSplitting(false);
      expect(result.status).toBe("warning");
      expect(result.recommendation).toContain("dynamic imports");
    });
  });

  describe("runPerformanceAudit", () => {
    it("should run all core web vital checks", async () => {
      const metrics = {
        lcp: 2000,
        fid: 50,
        cls: 0.05,
        ttfb: 500,
        fcp: 1500,
      };

      const results = await runPerformanceAudit(metrics);

      expect(results.length).toBeGreaterThanOrEqual(4);
      expect(results.every((r) => r.timestamp instanceof Date)).toBe(true);
      expect(results.every((r) => typeof r.duration === "number")).toBe(true);
    });

    it("should include optional checks when provided", async () => {
      const metrics = {
        lcp: 2000,
        fid: 50,
        cls: 0.05,
        ttfb: 500,
        fcp: 1500,
        bundleSize: 150,
        imageOptimization: true,
        codeSplitting: true,
      };

      const results = await runPerformanceAudit(metrics);

      const ids = results.map((r) => r.check.id);
      expect(ids).toContain("perf-bundle-size");
      expect(ids).toContain("perf-images");
      expect(ids).toContain("perf-code-splitting");
    });
  });

  describe("calculateOverallPerformanceScore", () => {
    it("should calculate weighted average score", () => {
      const metrics = {
        lcp: 2500, // 100
        fid: 100, // 100
        cls: 0.1, // 100
        ttfb: 800, // 100
        fcp: 1800, // 100
      };

      const score = calculateOverallPerformanceScore(metrics);
      expect(score).toBe(100);
    });

    it("should handle mixed scores correctly", () => {
      const metrics = {
        lcp: 3250, // 50
        fid: 200, // 50
        cls: 0.175, // ~50
        ttfb: 1300, // ~50
        fcp: 2400, // ~50
      };

      const score = calculateOverallPerformanceScore(metrics);
      expect(score).toBeGreaterThan(40);
      expect(score).toBeLessThan(60);
    });

    it("should return 0 for poor metrics", () => {
      const metrics = {
        lcp: 5000,
        fid: 500,
        cls: 0.5,
        ttfb: 3000,
        fcp: 5000,
      };

      const score = calculateOverallPerformanceScore(metrics);
      expect(score).toBe(0);
    });
  });
});

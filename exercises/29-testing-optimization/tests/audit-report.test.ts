import { describe, it, expect } from "vitest";
import {
  generateReportId,
  calculateCategorySummary,
  calculateOverallScore,
  generateAuditSummary,
  runFunctionalityAudit,
  runFullAudit,
  getDeploymentReadiness,
  formatReportAsMarkdown,
  formatReportAsJSON,
  compareReports,
} from "../starter/lib/audit-report";
import type {
  AuditResult,
  AuditCheck,
  AuditCategory,
  CategorySummary,
} from "../starter/types/audit";

describe("Audit Report", () => {
  describe("generateReportId", () => {
    it("should generate unique IDs", () => {
      const id1 = generateReportId();
      const id2 = generateReportId();

      expect(id1).not.toBe(id2);
    });

    it("should follow the expected format", () => {
      const id = generateReportId();

      expect(id).toMatch(/^audit-\d+-[a-z0-9]+$/);
    });
  });

  describe("calculateCategorySummary", () => {
    it("should calculate summary for passing checks", () => {
      const results: AuditResult[] = [
        {
          check: {
            id: "1",
            name: "Check 1",
            description: "",
            category: "performance",
            severity: "high",
            status: "pass",
          },
          timestamp: new Date(),
          duration: 10,
        },
        {
          check: {
            id: "2",
            name: "Check 2",
            description: "",
            category: "performance",
            severity: "high",
            status: "pass",
          },
          timestamp: new Date(),
          duration: 10,
        },
      ];

      const summary = calculateCategorySummary("performance", results);

      expect(summary.category).toBe("performance");
      expect(summary.totalChecks).toBe(2);
      expect(summary.passed).toBe(2);
      expect(summary.failed).toBe(0);
      expect(summary.score).toBe(100);
    });

    it("should calculate summary for mixed results", () => {
      const results: AuditResult[] = [
        {
          check: {
            id: "1",
            name: "Check 1",
            description: "",
            category: "security",
            severity: "high",
            status: "pass",
          },
          timestamp: new Date(),
          duration: 10,
        },
        {
          check: {
            id: "2",
            name: "Check 2",
            description: "",
            category: "security",
            severity: "high",
            status: "fail",
          },
          timestamp: new Date(),
          duration: 10,
        },
      ];

      const summary = calculateCategorySummary("security", results);

      expect(summary.passed).toBe(1);
      expect(summary.failed).toBe(1);
      expect(summary.score).toBe(50);
    });
  });

  describe("calculateOverallScore", () => {
    it("should calculate weighted average across categories", () => {
      const summaries: Record<AuditCategory, CategorySummary> = {
        security: { category: "security", totalChecks: 10, passed: 10, failed: 0, score: 100 },
        functionality: { category: "functionality", totalChecks: 5, passed: 5, failed: 0, score: 100 },
        performance: { category: "performance", totalChecks: 5, passed: 5, failed: 0, score: 100 },
        accessibility: { category: "accessibility", totalChecks: 5, passed: 5, failed: 0, score: 100 },
        seo: { category: "seo", totalChecks: 5, passed: 5, failed: 0, score: 100 },
      };

      const score = calculateOverallScore(summaries);

      expect(score).toBe(100);
    });

    it("should weight security higher than SEO", () => {
      const summaries: Record<AuditCategory, CategorySummary> = {
        security: { category: "security", totalChecks: 10, passed: 0, failed: 10, score: 0 },
        functionality: { category: "functionality", totalChecks: 5, passed: 5, failed: 0, score: 100 },
        performance: { category: "performance", totalChecks: 5, passed: 5, failed: 0, score: 100 },
        accessibility: { category: "accessibility", totalChecks: 5, passed: 5, failed: 0, score: 100 },
        seo: { category: "seo", totalChecks: 5, passed: 5, failed: 0, score: 100 },
      };

      const scoreWithSecurityFail = calculateOverallScore(summaries);

      summaries.security.score = 100;
      summaries.security.passed = 10;
      summaries.security.failed = 0;
      summaries.seo.score = 0;
      summaries.seo.passed = 0;
      summaries.seo.failed = 5;

      const scoreWithSeoFail = calculateOverallScore(summaries);

      expect(scoreWithSecurityFail).toBeLessThan(scoreWithSeoFail);
    });
  });

  describe("runFunctionalityAudit", () => {
    it("should run all functionality checks", async () => {
      const checks = {
        authFlowsWorking: true,
        walletFundingWorking: true,
        billPaymentsWorking: false,
        transactionHistoryWorking: true,
        errorHandlingWorking: true,
      };

      const results = await runFunctionalityAudit(checks);

      expect(results.length).toBe(5);
      expect(results.every((r) => r.check.category === "functionality")).toBe(true);

      const passed = results.filter((r) => r.check.status === "pass");
      const failed = results.filter((r) => r.check.status === "fail");

      expect(passed.length).toBe(4);
      expect(failed.length).toBe(1);
    });

    it("should mark critical checks with critical severity", async () => {
      const checks = {
        authFlowsWorking: false,
        walletFundingWorking: false,
        billPaymentsWorking: false,
        transactionHistoryWorking: true,
        errorHandlingWorking: true,
      };

      const results = await runFunctionalityAudit(checks);

      const criticalFailed = results.filter(
        (r) => r.check.severity === "critical" && r.check.status === "fail"
      );

      expect(criticalFailed.length).toBe(3);
    });
  });

  describe("getDeploymentReadiness", () => {
    it("should return ready when all critical checks pass and score >= 70", () => {
      const report = {
        id: "test",
        timestamp: new Date(),
        results: [
          {
            check: {
              id: "1",
              name: "Critical Check",
              description: "",
              category: "security" as const,
              severity: "critical" as const,
              status: "pass" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          totalChecks: 1,
          passed: 1,
          failed: 0,
          warnings: 0,
          skipped: 0,
          overallScore: 85,
          byCategory: {} as Record<AuditCategory, CategorySummary>,
        },
      };

      const readiness = getDeploymentReadiness(report);

      expect(readiness.isReady).toBe(true);
      expect(readiness.blockers.length).toBe(0);
    });

    it("should return not ready when critical checks fail", () => {
      const report = {
        id: "test",
        timestamp: new Date(),
        results: [
          {
            check: {
              id: "1",
              name: "HTTPS Check",
              description: "",
              category: "security" as const,
              severity: "critical" as const,
              status: "fail" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          totalChecks: 1,
          passed: 0,
          failed: 1,
          warnings: 0,
          skipped: 0,
          overallScore: 0,
          byCategory: {} as Record<AuditCategory, CategorySummary>,
        },
      };

      const readiness = getDeploymentReadiness(report);

      expect(readiness.isReady).toBe(false);
      expect(readiness.blockers).toContain("HTTPS Check");
    });

    it("should return not ready when score is below 70", () => {
      const report = {
        id: "test",
        timestamp: new Date(),
        results: [
          {
            check: {
              id: "1",
              name: "Check",
              description: "",
              category: "performance" as const,
              severity: "medium" as const,
              status: "pass" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          totalChecks: 1,
          passed: 1,
          failed: 0,
          warnings: 0,
          skipped: 0,
          overallScore: 65,
          byCategory: {} as Record<AuditCategory, CategorySummary>,
        },
      };

      const readiness = getDeploymentReadiness(report);

      expect(readiness.isReady).toBe(false);
      expect(readiness.recommendation).toContain("70");
    });
  });

  describe("formatReportAsMarkdown", () => {
    it("should format report as markdown", () => {
      const report = {
        id: "test-report",
        timestamp: new Date(),
        results: [
          {
            check: {
              id: "perf-lcp",
              name: "LCP Check",
              description: "",
              category: "performance" as const,
              severity: "high" as const,
              status: "pass" as const,
              message: "LCP is 2000ms",
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          totalChecks: 1,
          passed: 1,
          failed: 0,
          warnings: 0,
          skipped: 0,
          overallScore: 100,
          byCategory: {
            performance: { category: "performance" as const, totalChecks: 1, passed: 1, failed: 0, score: 100 },
            security: { category: "security" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            accessibility: { category: "accessibility" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            seo: { category: "seo" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            functionality: { category: "functionality" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
          },
        },
      };

      const markdown = formatReportAsMarkdown(report);

      expect(markdown).toContain("# Audit Report");
      expect(markdown).toContain("Overall Score: 100/100");
      expect(markdown).toContain("Performance");
      expect(markdown).toContain("LCP Check");
    });
  });

  describe("compareReports", () => {
    it("should detect improvement", () => {
      const previousReport = {
        id: "prev",
        timestamp: new Date(),
        results: [
          {
            check: {
              id: "1",
              name: "Check 1",
              description: "",
              category: "security" as const,
              severity: "high" as const,
              status: "fail" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          totalChecks: 1,
          passed: 0,
          failed: 1,
          warnings: 0,
          skipped: 0,
          overallScore: 50,
          byCategory: {
            performance: { category: "performance" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            security: { category: "security" as const, totalChecks: 1, passed: 0, failed: 1, score: 0 },
            accessibility: { category: "accessibility" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            seo: { category: "seo" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            functionality: { category: "functionality" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
          },
        },
      };

      const currentReport = {
        ...previousReport,
        id: "current",
        results: [
          {
            check: {
              ...previousReport.results[0].check,
              status: "pass" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          ...previousReport.summary,
          passed: 1,
          failed: 0,
          overallScore: 90,
          byCategory: {
            ...previousReport.summary.byCategory,
            security: { category: "security" as const, totalChecks: 1, passed: 1, failed: 0, score: 100 },
          },
        },
      };

      const comparison = compareReports(previousReport, currentReport);

      expect(comparison.scoreDelta).toBe(40);
      expect(comparison.trend).toBe("improving");
      expect(comparison.resolvedIssues).toContain("Check 1");
    });

    it("should detect new issues", () => {
      const previousReport = {
        id: "prev",
        timestamp: new Date(),
        results: [
          {
            check: {
              id: "1",
              name: "Check 1",
              description: "",
              category: "security" as const,
              severity: "high" as const,
              status: "pass" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          totalChecks: 1,
          passed: 1,
          failed: 0,
          warnings: 0,
          skipped: 0,
          overallScore: 90,
          byCategory: {
            performance: { category: "performance" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            security: { category: "security" as const, totalChecks: 1, passed: 1, failed: 0, score: 100 },
            accessibility: { category: "accessibility" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            seo: { category: "seo" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
            functionality: { category: "functionality" as const, totalChecks: 0, passed: 0, failed: 0, score: 0 },
          },
        },
      };

      const currentReport = {
        ...previousReport,
        id: "current",
        results: [
          {
            check: {
              ...previousReport.results[0].check,
              status: "fail" as const,
            },
            timestamp: new Date(),
            duration: 10,
          },
        ],
        summary: {
          ...previousReport.summary,
          passed: 0,
          failed: 1,
          overallScore: 50,
          byCategory: {
            ...previousReport.summary.byCategory,
            security: { category: "security" as const, totalChecks: 1, passed: 0, failed: 1, score: 0 },
          },
        },
      };

      const comparison = compareReports(previousReport, currentReport);

      expect(comparison.scoreDelta).toBe(-40);
      expect(comparison.trend).toBe("declining");
      expect(comparison.newIssues).toContain("Check 1");
    });
  });
});

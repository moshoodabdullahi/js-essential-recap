# Application Audit & Optimization

**Difficulty:** advanced
**Estimated Time:** 120-180 minutes

## Description

Create a comprehensive audit system with checklists for performance, security, accessibility, and SEO. Build utilities to validate application readiness for production deployment.

## Learning Objectives

- Create typed audit checklist interfaces
- Build performance audit utilities
- Implement security validation functions
- Create accessibility checking helpers
- Build SEO validation utilities
- Generate audit reports with scores

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/29-testing-optimization` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use union types for audit status: 'pass' | 'fail' | 'warning' | 'skip'
- Create a generic AuditCheck interface that all checkers implement
- Score calculations should weight critical checks higher
- Environment variables validation should check for required vars
- Use regex patterns for phone validation: /^0[789][01]\d{8}$/

</details>

## Files to Edit

- `starter/types/audit.ts` - Audit type definitions and interfaces
- `starter/lib/performance-audit.ts` - Performance audit utilities
- `starter/lib/security-audit.ts` - Security validation functions
- `starter/lib/accessibility-audit.ts` - Accessibility checking helpers
- `starter/lib/seo-audit.ts` - SEO validation utilities
- `starter/lib/audit-report.ts` - Audit report generator

import { describe, it, expect } from "vitest";
import {
  isPublicRoute,
  isAuthRoute,
  isProtectedRoute,
  checkRouteProtection,
  publicRoutes,
  authRoutes,
  protectedRoutes,
  type SessionUser,
} from "../starter/middleware/routeProtection";

describe("Route Protection", () => {
  describe("isPublicRoute", () => {
    it("should return true for public routes", () => {
      expect(isPublicRoute("/")).toBe(true);
      expect(isPublicRoute("/about")).toBe(true);
      expect(isPublicRoute("/pricing")).toBe(true);
      expect(isPublicRoute("/contact")).toBe(true);
    });

    it("should return true for nested public routes", () => {
      expect(isPublicRoute("/about/team")).toBe(true);
      expect(isPublicRoute("/pricing/enterprise")).toBe(true);
    });

    it("should return false for non-public routes", () => {
      expect(isPublicRoute("/dashboard")).toBe(false);
      expect(isPublicRoute("/login")).toBe(false);
      expect(isPublicRoute("/settings")).toBe(false);
    });
  });

  describe("isAuthRoute", () => {
    it("should return true for auth routes", () => {
      expect(isAuthRoute("/login")).toBe(true);
      expect(isAuthRoute("/register")).toBe(true);
      expect(isAuthRoute("/forgot-password")).toBe(true);
      expect(isAuthRoute("/reset-password")).toBe(true);
    });

    it("should return true for nested auth routes", () => {
      expect(isAuthRoute("/reset-password/token123")).toBe(true);
    });

    it("should return false for non-auth routes", () => {
      expect(isAuthRoute("/dashboard")).toBe(false);
      expect(isAuthRoute("/")).toBe(false);
      expect(isAuthRoute("/profile")).toBe(false);
    });
  });

  describe("isProtectedRoute", () => {
    it("should return true for protected routes", () => {
      expect(isProtectedRoute("/dashboard")).toBe(true);
      expect(isProtectedRoute("/profile")).toBe(true);
      expect(isProtectedRoute("/settings")).toBe(true);
      expect(isProtectedRoute("/wallet")).toBe(true);
      expect(isProtectedRoute("/transactions")).toBe(true);
    });

    it("should return true for nested protected routes", () => {
      expect(isProtectedRoute("/dashboard/overview")).toBe(true);
      expect(isProtectedRoute("/settings/security")).toBe(true);
      expect(isProtectedRoute("/transactions/history")).toBe(true);
    });

    it("should return false for non-protected routes", () => {
      expect(isProtectedRoute("/")).toBe(false);
      expect(isProtectedRoute("/login")).toBe(false);
      expect(isProtectedRoute("/about")).toBe(false);
    });
  });

  describe("checkRouteProtection", () => {
    const baseUrl = "http://localhost:3000";
    const mockUser: SessionUser = { id: "user-123", email: "test@example.com" };

    describe("protected routes without authentication", () => {
      it("should redirect to login for protected routes", () => {
        const result = checkRouteProtection("/dashboard", null, baseUrl);

        expect(result.allowed).toBe(false);
        expect(result.redirectUrl).toContain("/login");
        expect(result.redirectUrl).toContain("next=%2Fdashboard");
        expect(result.reason).toBe("unauthenticated");
      });

      it("should preserve the original path in the next parameter", () => {
        const result = checkRouteProtection(
          "/settings/security",
          null,
          baseUrl
        );

        expect(result.allowed).toBe(false);
        expect(result.redirectUrl).toContain("next=%2Fsettings%2Fsecurity");
      });

      it("should redirect for all protected routes", () => {
        protectedRoutes.forEach((route) => {
          const result = checkRouteProtection(route, null, baseUrl);
          expect(result.allowed).toBe(false);
          expect(result.redirectUrl).toContain("/login");
        });
      });
    });

    describe("auth routes with authentication", () => {
      it("should redirect to dashboard for login page when authenticated", () => {
        const result = checkRouteProtection("/login", mockUser, baseUrl);

        expect(result.allowed).toBe(false);
        expect(result.redirectUrl).toContain("/dashboard");
        expect(result.reason).toBe("already_authenticated");
      });

      it("should redirect to dashboard for register page when authenticated", () => {
        const result = checkRouteProtection("/register", mockUser, baseUrl);

        expect(result.allowed).toBe(false);
        expect(result.redirectUrl).toContain("/dashboard");
      });

      it("should redirect for all auth routes when authenticated", () => {
        authRoutes.forEach((route) => {
          const result = checkRouteProtection(route, mockUser, baseUrl);
          expect(result.allowed).toBe(false);
          expect(result.redirectUrl).toContain("/dashboard");
        });
      });
    });

    describe("allowed routes", () => {
      it("should allow public routes without authentication", () => {
        const result = checkRouteProtection("/", null, baseUrl);
        expect(result.allowed).toBe(true);
        expect(result.redirectUrl).toBeUndefined();
      });

      it("should allow public routes with authentication", () => {
        const result = checkRouteProtection("/about", mockUser, baseUrl);
        expect(result.allowed).toBe(true);
      });

      it("should allow protected routes with authentication", () => {
        const result = checkRouteProtection("/dashboard", mockUser, baseUrl);
        expect(result.allowed).toBe(true);
      });

      it("should allow auth routes without authentication", () => {
        const result = checkRouteProtection("/login", null, baseUrl);
        expect(result.allowed).toBe(true);
      });
    });
  });

  describe("Route Configuration", () => {
    it("should have non-overlapping route lists", () => {
      // No route should be in multiple lists
      publicRoutes.forEach((route) => {
        expect(authRoutes).not.toContain(route);
        expect(protectedRoutes).not.toContain(route);
      });

      authRoutes.forEach((route) => {
        expect(publicRoutes).not.toContain(route);
        expect(protectedRoutes).not.toContain(route);
      });

      protectedRoutes.forEach((route) => {
        expect(publicRoutes).not.toContain(route);
        expect(authRoutes).not.toContain(route);
      });
    });

    it("should include essential routes in each category", () => {
      expect(publicRoutes).toContain("/");
      expect(authRoutes).toContain("/login");
      expect(authRoutes).toContain("/register");
      expect(protectedRoutes).toContain("/dashboard");
    });
  });
});

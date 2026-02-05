/**
 * Route Protection Middleware Logic - Starter Template
 *
 * TODO: Implement route protection logic for Next.js middleware.
 * This module handles authentication checks and route redirects.
 */

import { NextRequest, NextResponse } from "next/server";

/**
 * Route configuration (provided for you)
 *
 * Define which routes are public, auth-only, or protected.
 */
export const publicRoutes = ["/", "/about", "/pricing", "/contact"];

export const authRoutes = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

export const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/settings",
  "/wallet",
  "/transactions",
];

/**
 * TODO: Implement isPublicRoute function
 *
 * Check if a pathname is a public route (accessible to everyone).
 *
 * @param pathname - The request pathname
 * @returns boolean - True if the route is public
 */
export function isPublicRoute(pathname: string): boolean {
  // TODO: Check if pathname starts with any public route
  // Hint: Use Array.some() and startsWith()
  throw new Error("Not implemented");
}

/**
 * TODO: Implement isAuthRoute function
 *
 * Check if a pathname is an auth route (login, register, etc.).
 * These routes should redirect authenticated users to dashboard.
 *
 * @param pathname - The request pathname
 * @returns boolean - True if the route is an auth route
 */
export function isAuthRoute(pathname: string): boolean {
  // TODO: Check if pathname starts with any auth route
  throw new Error("Not implemented");
}

/**
 * TODO: Implement isProtectedRoute function
 *
 * Check if a pathname is a protected route (requires authentication).
 *
 * @param pathname - The request pathname
 * @returns boolean - True if the route is protected
 */
export function isProtectedRoute(pathname: string): boolean {
  // TODO: Check if pathname starts with any protected route
  throw new Error("Not implemented");
}

/**
 * User object from session validation (provided for you)
 */
export interface SessionUser {
  id: string;
  email?: string;
}

/**
 * Result of route protection check (provided for you)
 */
export interface ProtectionResult {
  /** Whether the request should proceed */
  allowed: boolean;
  /** Redirect URL if not allowed, undefined if allowed */
  redirectUrl?: string;
  /** Reason for redirect (for logging/debugging) */
  reason?: string;
}

/**
 * TODO: Implement checkRouteProtection function
 *
 * This function determines what action to take based on:
 * - The current route (pathname)
 * - The user's authentication state (user)
 *
 * Logic:
 * 1. If it's a protected route and user is NOT authenticated:
 *    - Return { allowed: false, redirectUrl: '/login?next=pathname' }
 *    - The 'next' param allows redirecting back after login
 *
 * 2. If it's an auth route and user IS authenticated:
 *    - Return { allowed: false, redirectUrl: '/dashboard' }
 *    - Authenticated users shouldn't see login/register pages
 *
 * 3. Otherwise:
 *    - Return { allowed: true }
 *
 * @param pathname - The request pathname
 * @param user - The authenticated user or null
 * @param baseUrl - The base URL for creating redirect URLs
 * @returns ProtectionResult
 */
export function checkRouteProtection(
  pathname: string,
  user: SessionUser | null,
  baseUrl: string
): ProtectionResult {
  // TODO: Check if protected route without authentication
  // if (isProtectedRoute(pathname) && !user) {
  //   const loginUrl = new URL('/login', baseUrl);
  //   loginUrl.searchParams.set('next', pathname);
  //   return {
  //     allowed: false,
  //     redirectUrl: loginUrl.toString(),
  //     reason: 'unauthenticated',
  //   };
  // }

  // TODO: Check if auth route with authentication
  // if (isAuthRoute(pathname) && user) {
  //   return {
  //     allowed: false,
  //     redirectUrl: new URL('/dashboard', baseUrl).toString(),
  //     reason: 'already_authenticated',
  //   };
  // }

  // TODO: Allow all other routes
  // return { allowed: true };

  throw new Error("Not implemented");
}

/**
 * TODO: Implement createRedirectResponse function
 *
 * Create a NextResponse redirect to the specified URL.
 *
 * @param url - The URL to redirect to
 * @returns NextResponse - A redirect response
 */
export function createRedirectResponse(url: string): NextResponse {
  // TODO: Return NextResponse.redirect()
  // Hint: NextResponse.redirect(new URL(url))
  throw new Error("Not implemented");
}

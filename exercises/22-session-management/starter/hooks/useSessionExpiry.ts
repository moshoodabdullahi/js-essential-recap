/**
 * Session Expiry Hook - Starter Template
 *
 * TODO: Implement a hook that monitors session validity and
 * redirects users when their session expires.
 */

"use client";

import { useEffect, useCallback } from "react";

/**
 * Mock types (provided for you)
 */
interface Session {
  access_token: string;
  expires_at?: number;
}

interface MockAuthClient {
  auth: {
    getSession: () => Promise<{
      data: { session: Session | null };
      error: Error | null;
    }>;
  };
}

/**
 * Mock functions (provided for you)
 * In a real app, these would be actual implementations
 */
export function createClient(): MockAuthClient {
  return {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
    },
  };
}

export function useRouter() {
  return {
    push: (url: string) => {
      console.log("Navigate to:", url);
    },
    refresh: () => {
      console.log("Refresh page");
    },
  };
}

/**
 * Configuration options for the hook (provided for you)
 */
export interface UseSessionExpiryOptions {
  /** Interval to check session (in milliseconds). Default: 5 minutes */
  checkInterval?: number;
  /** URL to redirect to when session expires. Default: '/login?expired=true' */
  redirectUrl?: string;
  /** Whether to check session on tab visibility change. Default: true */
  checkOnVisibilityChange?: boolean;
}

const DEFAULT_OPTIONS: Required<UseSessionExpiryOptions> = {
  checkInterval: 5 * 60 * 1000, // 5 minutes
  redirectUrl: "/login?expired=true",
  checkOnVisibilityChange: true,
};

/**
 * TODO: Implement useSessionExpiry hook
 *
 * This hook should:
 * 1. Check session validity on mount
 * 2. Periodically check session (based on checkInterval)
 * 3. Check session when tab becomes visible (if checkOnVisibilityChange is true)
 * 4. Redirect to redirectUrl if session is invalid/expired
 *
 * The hook should:
 * - Use useCallback for the checkSession function
 * - Clean up intervals and event listeners on unmount
 * - Use document.visibilityState to detect tab visibility
 *
 * @param options - Configuration options
 */
export function useSessionExpiry(options: UseSessionExpiryOptions = {}) {
  // TODO: Merge options with defaults
  // const { checkInterval, redirectUrl, checkOnVisibilityChange } = {
  //   ...DEFAULT_OPTIONS,
  //   ...options,
  // };

  // TODO: Get router and supabase client
  // const router = useRouter();
  // const supabase = createClient();

  /**
   * TODO: Implement checkSession function
   *
   * This function should:
   * 1. Call supabase.auth.getSession()
   * 2. If there's an error or no session, redirect to login
   * 3. Optionally: Check if session.expires_at is in the past
   *
   * Wrap with useCallback for stability.
   */
  const checkSession = useCallback(async () => {
    // TODO: Get current session
    // const { data: { session }, error } = await supabase.auth.getSession();

    // TODO: Check if session is invalid or expired
    // if (error || !session) {
    //   router.push(redirectUrl);
    //   router.refresh();
    //   return;
    // }

    // TODO: Optional: Check expiry time
    // if (session.expires_at && session.expires_at * 1000 < Date.now()) {
    //   router.push(redirectUrl);
    //   router.refresh();
    // }
  }, []);

  /**
   * TODO: Implement effect for session monitoring
   *
   * This effect should:
   * 1. Call checkSession on mount
   * 2. Set up an interval to periodically check session
   * 3. Add visibility change listener if checkOnVisibilityChange is true
   * 4. Clean up interval and listener on unmount
   */
  useEffect(() => {
    // TODO: Check session on mount
    // checkSession();

    // TODO: Set up periodic check
    // const interval = setInterval(checkSession, checkInterval);

    // TODO: Set up visibility change listener
    // const handleVisibilityChange = () => {
    //   if (document.visibilityState === 'visible') {
    //     checkSession();
    //   }
    // };
    //
    // if (checkOnVisibilityChange) {
    //   document.addEventListener('visibilitychange', handleVisibilityChange);
    // }

    // TODO: Clean up
    // return () => {
    //   clearInterval(interval);
    //   if (checkOnVisibilityChange) {
    //     document.removeEventListener('visibilitychange', handleVisibilityChange);
    //   }
    // };
  }, []);

  // Return checkSession for manual triggering if needed
  return { checkSession };
}

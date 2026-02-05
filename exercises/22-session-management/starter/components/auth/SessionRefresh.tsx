/**
 * Session Refresh Component - Starter Template
 *
 * TODO: Implement a component that listens for auth state changes
 * and handles session refresh events.
 *
 * This component renders nothing (returns null) but provides
 * essential functionality for session management.
 */

"use client";

import { useEffect } from "react";

/**
 * Mock types (provided for you)
 */
type AuthEvent =
  | "SIGNED_IN"
  | "SIGNED_OUT"
  | "TOKEN_REFRESHED"
  | "USER_UPDATED"
  | "PASSWORD_RECOVERY";

interface Session {
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email?: string;
  };
}

interface MockAuthClient {
  auth: {
    onAuthStateChange: (
      callback: (event: AuthEvent, session: Session | null) => void
    ) => { data: { subscription: { unsubscribe: () => void } } };
  };
}

/**
 * Mock functions (provided for you)
 */
export function createClient(): MockAuthClient {
  return {
    auth: {
      onAuthStateChange: (callback) => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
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
 * Props for SessionRefresh component (provided for you)
 */
export interface SessionRefreshProps {
  /** Callback when session is refreshed */
  onRefresh?: () => void;
  /** Callback when user signs out */
  onSignOut?: () => void;
  /** URL to redirect to on sign out. Default: '/login' */
  signOutRedirectUrl?: string;
}

/**
 * TODO: Implement SessionRefresh component
 *
 * This component should:
 * 1. Subscribe to auth state changes on mount
 * 2. Handle TOKEN_REFRESHED event (log and call onRefresh callback)
 * 3. Handle SIGNED_OUT event (redirect and call onSignOut callback)
 * 4. Handle SIGNED_IN event (refresh the page/router)
 * 5. Clean up subscription on unmount
 * 6. Return null (renders nothing visually)
 *
 * Why this component?
 * - Placed in protected layouts to ensure session events are handled
 * - Allows navigation refresh when auth state changes
 * - Provides hooks for custom handling via callbacks
 */
export function SessionRefresh({
  onRefresh,
  onSignOut,
  signOutRedirectUrl = "/login",
}: SessionRefreshProps) {
  // TODO: Get router and supabase client
  // const router = useRouter();
  // const supabase = createClient();

  /**
   * TODO: Implement effect for auth state change subscription
   *
   * Subscribe to auth state changes and handle:
   * - TOKEN_REFRESHED: Log and call onRefresh
   * - SIGNED_OUT: Redirect and call onSignOut
   * - SIGNED_IN: Refresh the router
   */
  useEffect(() => {
    // TODO: Subscribe to auth changes
    // const { data: { subscription } } = supabase.auth.onAuthStateChange(
    //   (event, session) => {
    //     switch (event) {
    //       case 'TOKEN_REFRESHED':
    //         console.log('Session refreshed');
    //         onRefresh?.();
    //         break;
    //
    //       case 'SIGNED_OUT':
    //         console.log('User signed out');
    //         router.push(signOutRedirectUrl);
    //         router.refresh();
    //         onSignOut?.();
    //         break;
    //
    //       case 'SIGNED_IN':
    //         console.log('User signed in');
    //         router.refresh();
    //         break;
    //
    //       default:
    //         console.log('Auth event:', event);
    //     }
    //   }
    // );

    // TODO: Clean up subscription
    // return () => {
    //   subscription.unsubscribe();
    // };
  }, []);

  // This component renders nothing
  return null;
}

/**
 * Auth Context Provider - Starter Template
 *
 * TODO: Implement a React Context for client-side authentication state.
 * This context provides user, session, and profile data to client components.
 */

"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

/**
 * Type definitions (provided for you)
 */
export interface User {
  id: string;
  email?: string;
  phone?: string;
}

export interface Session {
  access_token: string;
  refresh_token: string;
  expires_at?: number;
  user: User;
}

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  avatar_url: string | null;
}

/**
 * Auth context value interface (provided for you)
 */
export interface AuthContextType {
  /** Current authenticated user */
  user: User | null;
  /** Current session */
  session: Session | null;
  /** User profile from database */
  profile: Profile | null;
  /** Whether auth state is being loaded */
  loading: boolean;
  /** Sign out the user */
  signOut: () => Promise<void>;
  /** Refresh the user profile */
  refreshProfile: () => Promise<void>;
}

/**
 * Auth event types (provided for you)
 */
export type AuthEvent =
  | "SIGNED_IN"
  | "SIGNED_OUT"
  | "TOKEN_REFRESHED"
  | "USER_UPDATED"
  | "PASSWORD_RECOVERY";

/**
 * Mock Supabase client interface for exercise
 */
interface MockAuthClient {
  auth: {
    getSession: () => Promise<{ data: { session: Session | null } }>;
    signOut: () => Promise<{ error: Error | null }>;
    onAuthStateChange: (
      callback: (event: AuthEvent, session: Session | null) => void
    ) => { data: { subscription: { unsubscribe: () => void } } };
  };
  from: (table: string) => {
    select: (columns: string) => {
      eq: (column: string, value: string) => {
        single: () => Promise<{ data: Profile | null }>;
      };
    };
  };
}

/**
 * Mock createClient function (provided for you)
 */
export function createClient(): MockAuthClient {
  return {
    auth: {
      getSession: async () => ({ data: { session: null } }),
      signOut: async () => ({ error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({ data: null }),
        }),
      }),
    }),
  };
}

/**
 * TODO: Create the AuthContext
 *
 * Create a React context with AuthContextType | undefined as the type.
 * Initialize it with undefined.
 */
const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Props for AuthProvider (provided for you)
 */
interface AuthProviderProps {
  children: ReactNode;
  /** Optional initial session from server */
  initialSession?: Session | null;
}

/**
 * TODO: Implement AuthProvider component
 *
 * This component should:
 * 1. Manage state for: session, user, profile, loading
 * 2. Initialize from initialSession prop if provided
 * 3. Fetch session on mount if no initialSession
 * 4. Fetch user profile when session exists
 * 5. Listen for auth state changes
 * 6. Provide signOut and refreshProfile functions
 *
 * State initialization:
 * - session: initialSession ?? null
 * - user: initialSession?.user ?? null
 * - profile: null
 * - loading: !initialSession (true if no initial session)
 */
export function AuthProvider({ children, initialSession }: AuthProviderProps) {
  // TODO: Initialize state
  // const [session, setSession] = useState<Session | null>(initialSession ?? null);
  // const [user, setUser] = useState<User | null>(initialSession?.user ?? null);
  // const [profile, setProfile] = useState<Profile | null>(null);
  // const [loading, setLoading] = useState(!initialSession);

  // Mock state for starter (replace with actual implementation)
  const session = null;
  const user = null;
  const profile = null;
  const loading = true;

  // TODO: Create Supabase client
  // const supabase = createClient();

  /**
   * TODO: Implement fetchProfile function
   *
   * Fetch user profile from database.
   * Should be wrapped with useCallback to prevent unnecessary re-renders.
   *
   * @param userId - The user's auth ID
   */
  const fetchProfile = useCallback(async (userId: string) => {
    // TODO: Query profile from 'users' table
    // const { data } = await supabase
    //   .from('users')
    //   .select('id, full_name, email, phone, avatar_url')
    //   .eq('auth_id', userId)
    //   .single();
    // setProfile(data);
  }, []);

  /**
   * TODO: Implement refreshProfile function
   *
   * Re-fetch the current user's profile.
   * Useful after profile updates.
   */
  const refreshProfile = useCallback(async () => {
    // TODO: Check if user exists, then fetch profile
    // if (user) {
    //   await fetchProfile(user.id);
    // }
  }, []);

  /**
   * TODO: Implement signOut function
   *
   * Sign out the user and clear all state.
   * Should redirect to login page after sign out.
   */
  const signOut = useCallback(async () => {
    // TODO: Call supabase.auth.signOut()
    // TODO: Clear all state (user, session, profile)
    // TODO: Redirect to login page
    // Note: In a real app, use useRouter from next/navigation
  }, []);

  /**
   * TODO: Implement initialization effect
   *
   * This effect should:
   * 1. If no initialSession, fetch session from Supabase
   * 2. Update state with session and user
   * 3. If user exists, fetch their profile
   * 4. Set loading to false when done
   */
  useEffect(() => {
    // TODO: Initialize auth state
    // const initializeAuth = async () => {
    //   if (!initialSession) {
    //     const { data: { session } } = await supabase.auth.getSession();
    //     setSession(session);
    //     setUser(session?.user ?? null);
    //
    //     if (session?.user) {
    //       await fetchProfile(session.user.id);
    //     }
    //   } else if (initialSession.user) {
    //     await fetchProfile(initialSession.user.id);
    //   }
    //
    //   setLoading(false);
    // };
    //
    // initializeAuth();
  }, []);

  /**
   * TODO: Implement auth state change listener effect
   *
   * This effect should:
   * 1. Subscribe to auth state changes with onAuthStateChange
   * 2. Update session and user state on changes
   * 3. Fetch/clear profile based on auth state
   * 4. Handle specific events (SIGNED_OUT, SIGNED_IN, TOKEN_REFRESHED)
   * 5. Clean up subscription on unmount
   */
  useEffect(() => {
    // TODO: Subscribe to auth changes
    // const { data: { subscription } } = supabase.auth.onAuthStateChange(
    //   async (event, session) => {
    //     console.log('Auth event:', event);
    //
    //     setSession(session);
    //     setUser(session?.user ?? null);
    //
    //     if (session?.user) {
    //       await fetchProfile(session.user.id);
    //     } else {
    //       setProfile(null);
    //     }
    //
    //     // Handle specific events
    //     if (event === 'SIGNED_OUT') {
    //       // Redirect to login
    //     } else if (event === 'SIGNED_IN') {
    //       // Refresh router
    //     } else if (event === 'TOKEN_REFRESHED') {
    //       console.log('Token refreshed');
    //     }
    //   }
    // );
    //
    // return () => {
    //   subscription.unsubscribe();
    // };
  }, []);

  // TODO: Create context value object
  const value: AuthContextType = {
    user,
    session,
    profile,
    loading,
    signOut,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * TODO: Implement useAuth hook
 *
 * This hook should:
 * 1. Get the context value using useContext
 * 2. Throw an error if used outside AuthProvider
 * 3. Return the context value
 *
 * @returns AuthContextType
 * @throws Error if used outside AuthProvider
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);

  // TODO: Check if context exists
  // if (context === undefined) {
  //   throw new Error('useAuth must be used within an AuthProvider');
  // }

  // TODO: Return context
  // return context;

  throw new Error("Not implemented");
}

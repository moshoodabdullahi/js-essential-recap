/**
 * Auth Context Provider - Starter Template
 *
 * The AuthProvider wraps your application and provides auth state
 * to all child components. Using React Context avoids prop drilling
 * and ensures consistent auth state throughout the app.
 *
 * TODO: Implement the AuthContext and AuthProvider:
 * 1. Define the AuthContextType interface
 * 2. Create the AuthContext with default values
 * 3. Implement the AuthProvider component
 * 4. Create a useAuth hook to consume the context
 */

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User, Session } from "@supabase/supabase-js";

/**
 * TODO: Define the AuthContextType interface
 *
 * Properties:
 * - user: User | null
 * - session: Session | null
 * - loading: boolean
 * - signOut: () => Promise<void>
 */
interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

/**
 * TODO: Create the AuthContext with default values
 *
 * Default values:
 * - user: null
 * - session: null
 * - loading: true
 * - signOut: async () => {}
 */
const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signOut: async () => {},
});

/**
 * TODO: Implement the AuthProvider component
 *
 * Steps:
 * 1. Create state for user, session, and loading
 * 2. Create the Supabase client
 *
 * 3. In a useEffect:
 *    a. Create an async initAuth function that:
 *       - Gets the current session with supabase.auth.getSession()
 *       - Sets session and user state
 *       - Sets loading to false
 *
 *    b. Call initAuth()
 *
 *    c. Subscribe to auth state changes:
 *       - Call supabase.auth.onAuthStateChange()
 *       - Update session and user state in the callback
 *       - Set loading to false
 *
 *    d. Return cleanup function to unsubscribe
 *
 * 4. Create a signOut function that calls supabase.auth.signOut()
 *
 * 5. Return the Provider with value={{ user, session, loading, signOut }}
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  // TODO: Create state for user, session, and loading
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // TODO: Create the Supabase client

  // TODO: useEffect to initialize auth and subscribe to changes

  // TODO: Create signOut function
  const signOut = async () => {
    // Your implementation here
  };

  return (
    <AuthContext.Provider value={{ user, session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * TODO: Create the useAuth hook
 *
 * This hook consumes the AuthContext.
 * It should throw an error if used outside of AuthProvider.
 *
 * Steps:
 * 1. Call useContext(AuthContext)
 * 2. If the context is undefined, throw an error
 * 3. Return the context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  // TODO: Add error check if context is undefined
  return context;
};

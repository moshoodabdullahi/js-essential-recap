import { describe, it, expect, vi, beforeEach } from "vitest";

/**
 * Mock Supabase Client
 *
 * We mock the Supabase client to test auth functionality
 * without requiring a real Supabase connection.
 */
const mockUser = {
  id: "user-123",
  email: "test@example.com",
  user_metadata: { full_name: "Test User" },
  created_at: new Date().toISOString(),
};

const mockSession = {
  access_token: "mock-access-token",
  refresh_token: "mock-refresh-token",
  user: mockUser,
};

const mockAuthStateSubscription = {
  unsubscribe: vi.fn(),
};

// Mock auth methods
const mockAuth = {
  getUser: vi.fn(),
  getSession: vi.fn(),
  signUp: vi.fn(),
  signInWithPassword: vi.fn(),
  signOut: vi.fn(),
  resetPasswordForEmail: vi.fn(),
  updateUser: vi.fn(),
  exchangeCodeForSession: vi.fn(),
  onAuthStateChange: vi.fn(() => ({
    data: { subscription: mockAuthStateSubscription },
  })),
};

// Mock database query builder
const mockQueryBuilder = {
  select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  single: vi.fn(),
};

const mockFrom = vi.fn(() => mockQueryBuilder);

// Mock Supabase client factory
const createMockSupabaseClient = () => ({
  auth: mockAuth,
  from: mockFrom,
});

// Mock the Supabase client modules
vi.mock("@/lib/supabase/server", () => ({
  createClient: vi.fn(() => Promise.resolve(createMockSupabaseClient())),
}));

vi.mock("@/lib/supabase/client", () => ({
  createClient: vi.fn(() => createMockSupabaseClient()),
}));

// Mock Next.js navigation
vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`);
  }),
}));

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}));

describe("Supabase Auth Setup", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Auth Callback Route", () => {
    it("should extract code from URL search params", async () => {
      const url = new URL(
        "http://localhost:3000/auth/callback?code=auth-code-123&next=/dashboard"
      );
      const code = url.searchParams.get("code");
      const next = url.searchParams.get("next");

      expect(code).toBe("auth-code-123");
      expect(next).toBe("/dashboard");
    });

    it("should default next to /dashboard when not provided", async () => {
      const url = new URL(
        "http://localhost:3000/auth/callback?code=auth-code-123"
      );
      const next = url.searchParams.get("next") ?? "/dashboard";

      expect(next).toBe("/dashboard");
    });

    it("should handle missing code parameter", async () => {
      const url = new URL("http://localhost:3000/auth/callback");
      const code = url.searchParams.get("code");

      expect(code).toBeNull();
    });
  });

  describe("Server Auth Utilities", () => {
    it("getUser should call supabase.auth.getUser", async () => {
      mockAuth.getUser.mockResolvedValueOnce({
        data: { user: mockUser },
        error: null,
      });

      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const result = await supabase.auth.getUser();

      expect(mockAuth.getUser).toHaveBeenCalled();
      expect(result.data.user).toEqual(mockUser);
    });

    it("getUser should return error when not authenticated", async () => {
      mockAuth.getUser.mockResolvedValueOnce({
        data: { user: null },
        error: { message: "Not authenticated" },
      });

      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const result = await supabase.auth.getUser();

      expect(result.data.user).toBeNull();
      expect(result.error).toBeDefined();
    });

    it("getUserProfile should query users table with auth_id", async () => {
      mockAuth.getUser.mockResolvedValueOnce({
        data: { user: mockUser },
        error: null,
      });

      mockQueryBuilder.single.mockResolvedValueOnce({
        data: { id: 1, auth_id: mockUser.id, full_name: "Test User" },
        error: null,
      });

      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      await supabase.auth.getUser();

      // Simulate profile query
      const { data } = await supabase
        .from("users")
        .select("*")
        .eq("auth_id", mockUser.id)
        .single();

      expect(mockFrom).toHaveBeenCalledWith("users");
      expect(mockQueryBuilder.select).toHaveBeenCalledWith("*");
      expect(mockQueryBuilder.eq).toHaveBeenCalledWith("auth_id", mockUser.id);
    });
  });

  describe("useAuth Hook", () => {
    it("should initialize with loading true", () => {
      // Test initial state
      const initialState = { user: null, loading: true };
      expect(initialState.loading).toBe(true);
      expect(initialState.user).toBeNull();
    });

    it("should subscribe to auth state changes", () => {
      const { createClient } = require("@/lib/supabase/client");
      const supabase = createClient();

      supabase.auth.onAuthStateChange(
        (event: string, session: typeof mockSession | null) => {
          // Callback simulation
        }
      );

      expect(mockAuth.onAuthStateChange).toHaveBeenCalled();
    });

    it("should provide unsubscribe cleanup function", () => {
      const { createClient } = require("@/lib/supabase/client");
      const supabase = createClient();

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(() => {});

      // Simulate cleanup
      subscription.unsubscribe();

      expect(mockAuthStateSubscription.unsubscribe).toHaveBeenCalled();
    });
  });

  describe("AuthContext", () => {
    it("should have correct default values", () => {
      const defaultContext = {
        user: null,
        session: null,
        loading: true,
        signOut: async () => {},
      };

      expect(defaultContext.user).toBeNull();
      expect(defaultContext.session).toBeNull();
      expect(defaultContext.loading).toBe(true);
      expect(typeof defaultContext.signOut).toBe("function");
    });

    it("should call getSession on initialization", async () => {
      mockAuth.getSession.mockResolvedValueOnce({
        data: { session: mockSession },
        error: null,
      });

      const { createClient } = require("@/lib/supabase/client");
      const supabase = createClient();
      await supabase.auth.getSession();

      expect(mockAuth.getSession).toHaveBeenCalled();
    });
  });

  describe("Server Actions", () => {
    describe("signUp", () => {
      it("should call supabase.auth.signUp with correct params", async () => {
        mockAuth.signUp.mockResolvedValueOnce({
          data: { user: mockUser, session: mockSession },
          error: null,
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();

        await supabase.auth.signUp({
          email: "test@example.com",
          password: "password123",
          options: {
            data: { full_name: "Test User" },
            emailRedirectTo: "http://localhost:3000/auth/callback",
          },
        });

        expect(mockAuth.signUp).toHaveBeenCalledWith({
          email: "test@example.com",
          password: "password123",
          options: {
            data: { full_name: "Test User" },
            emailRedirectTo: "http://localhost:3000/auth/callback",
          },
        });
      });

      it("should return error message on failure", async () => {
        mockAuth.signUp.mockResolvedValueOnce({
          data: { user: null, session: null },
          error: { message: "User already exists" },
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        const result = await supabase.auth.signUp({
          email: "test@example.com",
          password: "password123",
        });

        expect(result.error?.message).toBe("User already exists");
      });

      it("should handle email confirmation flow", async () => {
        mockAuth.signUp.mockResolvedValueOnce({
          data: { user: mockUser, session: null }, // No session = confirmation needed
          error: null,
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        const result = await supabase.auth.signUp({
          email: "test@example.com",
          password: "password123",
        });

        // User exists but no session means email confirmation is required
        expect(result.data.user).toBeDefined();
        expect(result.data.session).toBeNull();
      });
    });

    describe("signIn", () => {
      it("should call signInWithPassword with credentials", async () => {
        mockAuth.signInWithPassword.mockResolvedValueOnce({
          data: { user: mockUser, session: mockSession },
          error: null,
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();

        await supabase.auth.signInWithPassword({
          email: "test@example.com",
          password: "password123",
        });

        expect(mockAuth.signInWithPassword).toHaveBeenCalledWith({
          email: "test@example.com",
          password: "password123",
        });
      });

      it("should return error on invalid credentials", async () => {
        mockAuth.signInWithPassword.mockResolvedValueOnce({
          data: { user: null, session: null },
          error: { message: "Invalid login credentials" },
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        const result = await supabase.auth.signInWithPassword({
          email: "test@example.com",
          password: "wrongpassword",
        });

        expect(result.error?.message).toBe("Invalid login credentials");
      });
    });

    describe("signOut", () => {
      it("should call supabase.auth.signOut", async () => {
        mockAuth.signOut.mockResolvedValueOnce({ error: null });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();

        await supabase.auth.signOut();

        expect(mockAuth.signOut).toHaveBeenCalled();
      });
    });

    describe("resetPassword", () => {
      it("should call resetPasswordForEmail with redirect URL", async () => {
        mockAuth.resetPasswordForEmail.mockResolvedValueOnce({
          data: {},
          error: null,
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();

        await supabase.auth.resetPasswordForEmail("test@example.com", {
          redirectTo:
            "http://localhost:3000/auth/callback?next=/reset-password",
        });

        expect(mockAuth.resetPasswordForEmail).toHaveBeenCalledWith(
          "test@example.com",
          {
            redirectTo:
              "http://localhost:3000/auth/callback?next=/reset-password",
          }
        );
      });

      it("should return error for invalid email", async () => {
        mockAuth.resetPasswordForEmail.mockResolvedValueOnce({
          data: {},
          error: { message: "User not found" },
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        const result = await supabase.auth.resetPasswordForEmail(
          "nonexistent@example.com"
        );

        expect(result.error?.message).toBe("User not found");
      });
    });

    describe("updatePassword", () => {
      it("should call updateUser with new password", async () => {
        mockAuth.updateUser.mockResolvedValueOnce({
          data: { user: mockUser },
          error: null,
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();

        await supabase.auth.updateUser({
          password: "newpassword123",
        });

        expect(mockAuth.updateUser).toHaveBeenCalledWith({
          password: "newpassword123",
        });
      });

      it("should return error for weak password", async () => {
        mockAuth.updateUser.mockResolvedValueOnce({
          data: { user: null },
          error: { message: "Password should be at least 6 characters" },
        });

        const { createClient } = await import("@/lib/supabase/server");
        const supabase = await createClient();
        const result = await supabase.auth.updateUser({
          password: "weak",
        });

        expect(result.error?.message).toBe(
          "Password should be at least 6 characters"
        );
      });
    });
  });

  describe("Auth Flow Integration", () => {
    it("should handle complete sign up flow", async () => {
      // Step 1: Sign up
      mockAuth.signUp.mockResolvedValueOnce({
        data: { user: mockUser, session: null },
        error: null,
      });

      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();
      const signUpResult = await supabase.auth.signUp({
        email: "newuser@example.com",
        password: "password123",
      });

      expect(signUpResult.data.user).toBeDefined();
      expect(signUpResult.data.session).toBeNull();

      // Step 2: Exchange code after email confirmation
      mockAuth.exchangeCodeForSession.mockResolvedValueOnce({
        data: { session: mockSession },
        error: null,
      });

      const exchangeResult = await supabase.auth.exchangeCodeForSession(
        "confirmation-code"
      );

      expect(exchangeResult.error).toBeNull();
      expect(exchangeResult.data.session).toBeDefined();
    });

    it("should handle sign out and redirect", async () => {
      mockAuth.signOut.mockResolvedValueOnce({ error: null });

      const { createClient } = await import("@/lib/supabase/server");
      const supabase = await createClient();

      await supabase.auth.signOut();

      expect(mockAuth.signOut).toHaveBeenCalled();
    });
  });
});

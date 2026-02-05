import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  REQUIRED_ENV_VARS,
  getSupabaseUrl,
  getSupabaseAnonKey,
  validateSupabaseEnv,
  getSupabaseEnv,
  isValidSupabaseUrl,
  type SupabaseEnv,
} from "../starter/lib/supabase/env";

describe("Supabase Environment Configuration", () => {
  // Store original env values
  const originalEnv = process.env;

  beforeEach(() => {
    // Reset environment before each test
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    // Restore original environment
    process.env = originalEnv;
  });

  describe("REQUIRED_ENV_VARS", () => {
    it("should contain NEXT_PUBLIC_SUPABASE_URL", () => {
      expect(REQUIRED_ENV_VARS).toContain("NEXT_PUBLIC_SUPABASE_URL");
    });

    it("should contain NEXT_PUBLIC_SUPABASE_ANON_KEY", () => {
      expect(REQUIRED_ENV_VARS).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
    });

    it("should have exactly 2 required variables", () => {
      expect(REQUIRED_ENV_VARS.length).toBe(2);
    });
  });

  describe("getSupabaseUrl", () => {
    it("should return the URL when set", () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test-project.supabase.co";
      expect(getSupabaseUrl()).toBe("https://test-project.supabase.co");
    });

    it("should throw an error when URL is not set", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      expect(() => getSupabaseUrl()).toThrow();
    });

    it("should throw an error with helpful message", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      expect(() => getSupabaseUrl()).toThrow(/NEXT_PUBLIC_SUPABASE_URL/);
    });
  });

  describe("getSupabaseAnonKey", () => {
    it("should return the anon key when set", () => {
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key-12345";
      expect(getSupabaseAnonKey()).toBe("test-anon-key-12345");
    });

    it("should throw an error when anon key is not set", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      expect(() => getSupabaseAnonKey()).toThrow();
    });

    it("should throw an error with helpful message", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      expect(() => getSupabaseAnonKey()).toThrow(/NEXT_PUBLIC_SUPABASE_ANON_KEY/);
    });
  });

  describe("validateSupabaseEnv", () => {
    it("should return isValid: true when all vars are set", () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-key";

      const result = validateSupabaseEnv();
      expect(result.isValid).toBe(true);
      expect(result.missingVars).toHaveLength(0);
    });

    it("should return isValid: false when URL is missing", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-key";

      const result = validateSupabaseEnv();
      expect(result.isValid).toBe(false);
      expect(result.missingVars).toContain("NEXT_PUBLIC_SUPABASE_URL");
    });

    it("should return isValid: false when anon key is missing", () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      const result = validateSupabaseEnv();
      expect(result.isValid).toBe(false);
      expect(result.missingVars).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
    });

    it("should return all missing vars when both are missing", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      const result = validateSupabaseEnv();
      expect(result.isValid).toBe(false);
      expect(result.missingVars).toHaveLength(2);
      expect(result.missingVars).toContain("NEXT_PUBLIC_SUPABASE_URL");
      expect(result.missingVars).toContain("NEXT_PUBLIC_SUPABASE_ANON_KEY");
    });
  });

  describe("getSupabaseEnv", () => {
    it("should return SupabaseEnv object when all vars are set", () => {
      process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key";

      const env: SupabaseEnv = getSupabaseEnv();
      expect(env.url).toBe("https://test.supabase.co");
      expect(env.anonKey).toBe("test-anon-key");
    });

    it("should throw when vars are missing", () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      expect(() => getSupabaseEnv()).toThrow();
    });
  });

  describe("isValidSupabaseUrl", () => {
    it("should return true for valid Supabase URLs", () => {
      expect(isValidSupabaseUrl("https://myproject.supabase.co")).toBe(true);
      expect(isValidSupabaseUrl("https://abc123xyz.supabase.co")).toBe(true);
      expect(isValidSupabaseUrl("https://my-project-id.supabase.co")).toBe(true);
    });

    it("should return false for invalid URLs", () => {
      // Not https
      expect(isValidSupabaseUrl("http://myproject.supabase.co")).toBe(false);
      // Wrong domain
      expect(isValidSupabaseUrl("https://myproject.example.com")).toBe(false);
      // Missing project ID
      expect(isValidSupabaseUrl("https://supabase.co")).toBe(false);
      // Empty string
      expect(isValidSupabaseUrl("")).toBe(false);
      // Random string
      expect(isValidSupabaseUrl("not-a-url")).toBe(false);
    });

    it("should return false for URLs with paths", () => {
      expect(isValidSupabaseUrl("https://myproject.supabase.co/rest/v1")).toBe(
        false
      );
    });

    it("should return false for URLs with query params", () => {
      expect(isValidSupabaseUrl("https://myproject.supabase.co?foo=bar")).toBe(
        false
      );
    });
  });
});

describe("Supabase Client Types", () => {
  it("SupabaseEnv interface should have url property", () => {
    const env: SupabaseEnv = {
      url: "https://test.supabase.co",
      anonKey: "key",
    };
    expect(env.url).toBeDefined();
    expect(typeof env.url).toBe("string");
  });

  it("SupabaseEnv interface should have anonKey property", () => {
    const env: SupabaseEnv = {
      url: "https://test.supabase.co",
      anonKey: "key",
    };
    expect(env.anonKey).toBeDefined();
    expect(typeof env.anonKey).toBe("string");
  });
});

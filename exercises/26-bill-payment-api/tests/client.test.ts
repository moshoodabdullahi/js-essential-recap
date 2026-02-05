import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock server-only to avoid the build error in tests
vi.mock("server-only", () => ({}));

// Mock environment variables
vi.stubEnv("RIZPAY_API_URL", "https://my.rizpay.app/api/partners/sandbox/v1");
vi.stubEnv("RIZPAY_API_KEY", "sk_test_123456789");

// Import after mocking
const { rizpayRequest, generateReference } = await import(
  "../starter/lib/rizpay/client"
);

describe("RizPay Client", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("generateReference", () => {
    it("should generate a 16-character reference", () => {
      const ref = generateReference();
      expect(ref).toHaveLength(16);
    });

    it("should start with a 10-digit timestamp", () => {
      const ref = generateReference();
      const timestamp = ref.slice(0, 10);
      expect(/^\d{10}$/.test(timestamp)).toBe(true);
    });

    it("should end with 6 alphanumeric characters", () => {
      const ref = generateReference();
      const suffix = ref.slice(10);
      expect(/^[A-Za-z0-9]{6}$/.test(suffix)).toBe(true);
    });

    it("should generate unique references", () => {
      const refs = new Set<string>();
      for (let i = 0; i < 100; i++) {
        refs.add(generateReference());
      }
      // With random suffixes, all 100 should be unique
      expect(refs.size).toBe(100);
    });

    it("should use current timestamp", () => {
      const before = Math.floor(Date.now() / 1000);
      const ref = generateReference();
      const after = Math.floor(Date.now() / 1000);

      const timestamp = parseInt(ref.slice(0, 10));
      expect(timestamp).toBeGreaterThanOrEqual(before);
      expect(timestamp).toBeLessThanOrEqual(after);
    });
  });

  describe("rizpayRequest", () => {
    it("should make request with correct headers", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            status: { code: 200, message: "Success" },
            data: { test: true },
          }),
      });
      global.fetch = mockFetch;

      await rizpayRequest("/test");

      expect(mockFetch).toHaveBeenCalledWith(
        "https://my.rizpay.app/api/partners/sandbox/v1/test",
        expect.objectContaining({
          headers: expect.objectContaining({
            "Content-Type": "application/json",
            Authorization: "Bearer sk_test_123456789",
          }),
        })
      );
    });

    it("should return data from successful response", async () => {
      const mockData = { products: ["airtime", "data"] };
      global.fetch = vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            status: { code: 200, message: "Success" },
            data: mockData,
          }),
      });

      const result = await rizpayRequest("/products");
      expect(result).toEqual(mockData);
    });

    it("should throw error for error responses", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            status: { code: 400, message: "Invalid request" },
            data: null,
          }),
      });

      await expect(rizpayRequest("/test")).rejects.toThrow("Invalid request");
    });

    it("should throw error for 401 unauthorized", async () => {
      global.fetch = vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            status: { code: 401, message: "Unauthorized" },
            data: null,
          }),
      });

      await expect(rizpayRequest("/test")).rejects.toThrow("Unauthorized");
    });

    it("should pass through request options", async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            status: { code: 201, message: "Created" },
            data: { id: "123" },
          }),
      });
      global.fetch = mockFetch;

      await rizpayRequest("/purchases", {
        method: "POST",
        body: JSON.stringify({ amount: 500 }),
      });

      expect(mockFetch).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({
          method: "POST",
          body: JSON.stringify({ amount: 500 }),
        })
      );
    });
  });
});

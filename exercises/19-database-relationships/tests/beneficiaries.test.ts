import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getBeneficiaries,
  getBeneficiariesByCategory,
  getFrequentBeneficiaries,
  searchBeneficiaries,
  getRecentBeneficiaries,
} from "../starter/queries/beneficiaries";

// Mock Supabase client
const createMockSupabase = () => {
  const mockQuery = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    is: vi.fn().mockReturnThis(),
    gt: vi.fn().mockReturnThis(),
    gte: vi.fn().mockReturnThis(),
    or: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
  };

  return {
    from: vi.fn(() => mockQuery),
    _mockQuery: mockQuery,
  };
};

describe("Beneficiary Queries", () => {
  let mockSupabase: ReturnType<typeof createMockSupabase>;

  beforeEach(() => {
    mockSupabase = createMockSupabase();
    vi.clearAllMocks();
  });

  describe("getBeneficiaries", () => {
    it("should fetch beneficiaries with product info", async () => {
      const mockBeneficiaries = [
        {
          id: "ben-1",
          name: "John Phone",
          account_number: "08012345678",
          category: "airtime",
          usage_count: 5,
          product: { id: "prod-1", name: "MTN Airtime", provider: "MTN", category: "airtime" },
        },
        {
          id: "ben-2",
          name: "Home Electricity",
          account_number: "1234567890",
          category: "electricity",
          usage_count: 3,
          product: { id: "prod-2", name: "IKEDC", provider: "IKEDC", category: "electricity" },
        },
      ];

      mockSupabase._mockQuery.order.mockResolvedValue({
        data: mockBeneficiaries,
        error: null,
      });

      const result = await getBeneficiaries(mockSupabase as any, "user-123");

      expect(mockSupabase.from).toHaveBeenCalledWith("beneficiaries");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("user_id", "user-123");
      expect(mockSupabase._mockQuery.is).toHaveBeenCalledWith("deleted_at", null);

      // Verify nested select for product
      const selectArg = mockSupabase._mockQuery.select.mock.calls[0][0];
      expect(selectArg).toContain("product");

      // Verify ordering by last_used_at
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("last_used_at", {
        ascending: false,
        nullsFirst: false,
      });

      expect(result).toEqual(mockBeneficiaries);
    });

    it("should return empty array on error", async () => {
      mockSupabase._mockQuery.order.mockResolvedValue({
        data: null,
        error: { message: "Error" },
      });

      const result = await getBeneficiaries(mockSupabase as any, "user-123");
      expect(result).toEqual([]);
    });
  });

  describe("getBeneficiariesByCategory", () => {
    it("should filter by category", async () => {
      const mockBeneficiaries = [
        {
          id: "ben-1",
          name: "John Phone",
          category: "airtime",
          usage_count: 5,
        },
      ];

      mockSupabase._mockQuery.order.mockResolvedValue({
        data: mockBeneficiaries,
        error: null,
      });

      const result = await getBeneficiariesByCategory(
        mockSupabase as any,
        "user-123",
        "airtime"
      );

      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("user_id", "user-123");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("category", "airtime");
      expect(mockSupabase._mockQuery.is).toHaveBeenCalledWith("deleted_at", null);
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("usage_count", {
        ascending: false,
      });

      expect(result).toEqual(mockBeneficiaries);
    });
  });

  describe("getFrequentBeneficiaries", () => {
    it("should fetch most used beneficiaries", async () => {
      const mockBeneficiaries = [
        { id: "ben-1", usage_count: 10 },
        { id: "ben-2", usage_count: 8 },
        { id: "ben-3", usage_count: 5 },
      ];

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockBeneficiaries,
        error: null,
      });

      const result = await getFrequentBeneficiaries(
        mockSupabase as any,
        "user-123",
        5
      );

      expect(mockSupabase._mockQuery.gt).toHaveBeenCalledWith("usage_count", 0);
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("usage_count", {
        ascending: false,
      });
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(5);

      expect(result).toEqual(mockBeneficiaries);
    });

    it("should use default limit of 5", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getFrequentBeneficiaries(mockSupabase as any, "user-123");
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(5);
    });
  });

  describe("searchBeneficiaries", () => {
    it("should search by name and account_number", async () => {
      const mockBeneficiaries = [
        { id: "ben-1", name: "John Phone", account_number: "08012345678" },
      ];

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockBeneficiaries,
        error: null,
      });

      const result = await searchBeneficiaries(
        mockSupabase as any,
        "user-123",
        "John"
      );

      expect(mockSupabase._mockQuery.or).toHaveBeenCalled();
      const orArg = mockSupabase._mockQuery.or.mock.calls[0][0];
      expect(orArg).toContain("name.ilike");
      expect(orArg).toContain("account_number.ilike");
      expect(orArg).toContain("John");

      expect(result).toEqual(mockBeneficiaries);
    });

    it("should use default limit of 10", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await searchBeneficiaries(mockSupabase as any, "user-123", "query");
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(10);
    });

    it("should order by usage_count", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await searchBeneficiaries(mockSupabase as any, "user-123", "query");
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("usage_count", {
        ascending: false,
      });
    });
  });

  describe("getRecentBeneficiaries", () => {
    it("should fetch beneficiaries used in last 30 days", async () => {
      const mockBeneficiaries = [
        { id: "ben-1", last_used_at: "2025-01-15T10:00:00Z" },
        { id: "ben-2", last_used_at: "2025-01-10T10:00:00Z" },
      ];

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockBeneficiaries,
        error: null,
      });

      const result = await getRecentBeneficiaries(
        mockSupabase as any,
        "user-123",
        10
      );

      expect(mockSupabase._mockQuery.gte).toHaveBeenCalled();
      const gteCall = mockSupabase._mockQuery.gte.mock.calls[0];
      expect(gteCall[0]).toBe("last_used_at");

      // Verify the date is approximately 30 days ago
      const dateArg = new Date(gteCall[1]);
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      // Allow 1 second tolerance
      expect(Math.abs(dateArg.getTime() - thirtyDaysAgo.getTime())).toBeLessThan(1000);

      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("last_used_at", {
        ascending: false,
      });
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(10);

      expect(result).toEqual(mockBeneficiaries);
    });

    it("should use default limit of 10", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getRecentBeneficiaries(mockSupabase as any, "user-123");
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(10);
    });
  });
});

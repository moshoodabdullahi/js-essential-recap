import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getUserWithWallet,
  getRecentTransactions,
  getMonthlySpending,
  getDashboardData,
} from "../starter/queries/dashboard";

// Mock Supabase client
const createMockSupabase = () => {
  const mockQuery = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    gte: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
  };

  return {
    from: vi.fn(() => mockQuery),
    _mockQuery: mockQuery,
  };
};

describe("Dashboard Queries", () => {
  let mockSupabase: ReturnType<typeof createMockSupabase>;

  beforeEach(() => {
    mockSupabase = createMockSupabase();
    vi.clearAllMocks();
  });

  describe("getUserWithWallet", () => {
    it("should fetch user with nested wallet data", async () => {
      const mockUser = {
        id: "user-123",
        full_name: "John Doe",
        email: "john@example.com",
        phone: "08012345678",
        created_at: "2025-01-01T00:00:00Z",
        wallets: [
          {
            id: "wallet-123",
            user_id: "user-123",
            balance: 5000,
            currency: "NGN",
            is_active: true,
          },
        ],
      };

      mockSupabase._mockQuery.single.mockResolvedValue({
        data: mockUser,
        error: null,
      });

      const result = await getUserWithWallet(mockSupabase as any, "auth-123");

      // Verify the query was built correctly
      expect(mockSupabase.from).toHaveBeenCalledWith("users");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith(
        "auth_id",
        "auth-123"
      );
      expect(mockSupabase._mockQuery.single).toHaveBeenCalled();

      // Verify nested select was used
      expect(mockSupabase._mockQuery.select).toHaveBeenCalled();
      const selectArg = mockSupabase._mockQuery.select.mock.calls[0][0];
      expect(selectArg).toContain("wallets");

      // Verify result structure
      expect(result).toEqual(mockUser);
    });

    it("should return null when user not found", async () => {
      mockSupabase._mockQuery.single.mockResolvedValue({
        data: null,
        error: { message: "Not found" },
      });

      const result = await getUserWithWallet(mockSupabase as any, "invalid-id");
      expect(result).toBeNull();
    });
  });

  describe("getRecentTransactions", () => {
    it("should fetch transactions with product info", async () => {
      const mockTransactions = [
        {
          id: "tx-1",
          reference: "TXN123",
          type: "debit",
          status: "completed",
          amount: 500,
          created_at: "2025-01-15T10:00:00Z",
          product: { id: "prod-1", name: "MTN Airtime", provider: "MTN", category: "airtime" },
        },
        {
          id: "tx-2",
          reference: "TXN124",
          type: "debit",
          status: "completed",
          amount: 1000,
          created_at: "2025-01-14T10:00:00Z",
          product: { id: "prod-2", name: "Glo Data", provider: "Glo", category: "data" },
        },
      ];

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      const result = await getRecentTransactions(
        mockSupabase as any,
        "user-123",
        5
      );

      // Verify query construction
      expect(mockSupabase.from).toHaveBeenCalledWith("transactions");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith(
        "user_id",
        "user-123"
      );
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("created_at", {
        ascending: false,
      });
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(5);

      // Verify nested select for product
      const selectArg = mockSupabase._mockQuery.select.mock.calls[0][0];
      expect(selectArg).toContain("product");

      expect(result).toEqual(mockTransactions);
    });

    it("should use default limit of 5", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getRecentTransactions(mockSupabase as any, "user-123");
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(5);
    });

    it("should return empty array on error", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: null,
        error: { message: "Error" },
      });

      const result = await getRecentTransactions(mockSupabase as any, "user-123");
      expect(result).toEqual([]);
    });
  });

  describe("getMonthlySpending", () => {
    it("should calculate total spending for current month", async () => {
      const mockTransactions = [
        { amount: 500 },
        { amount: 1000 },
        { amount: 2500 },
      ];

      mockSupabase._mockQuery.gte.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      const result = await getMonthlySpending(mockSupabase as any, "user-123");

      // Verify filters
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith(
        "user_id",
        "user-123"
      );
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("type", "debit");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith(
        "status",
        "completed"
      );

      // Verify date filter (should be start of current month)
      expect(mockSupabase._mockQuery.gte).toHaveBeenCalled();
      const gteCall = mockSupabase._mockQuery.gte.mock.calls[0];
      expect(gteCall[0]).toBe("created_at");

      // Verify sum calculation
      expect(result).toBe(4000); // 500 + 1000 + 2500
    });

    it("should return 0 when no transactions", async () => {
      mockSupabase._mockQuery.gte.mockResolvedValue({
        data: [],
        error: null,
      });

      const result = await getMonthlySpending(mockSupabase as any, "user-123");
      expect(result).toBe(0);
    });

    it("should return 0 on error", async () => {
      mockSupabase._mockQuery.gte.mockResolvedValue({
        data: null,
        error: { message: "Error" },
      });

      const result = await getMonthlySpending(mockSupabase as any, "user-123");
      expect(result).toBe(0);
    });
  });

  describe("getDashboardData", () => {
    it("should fetch all dashboard data in parallel", async () => {
      const mockUser = {
        id: "user-123",
        full_name: "John Doe",
        email: "john@example.com",
        wallets: [{ id: "wallet-1", balance: 5000 }],
      };

      const mockTransactions = [
        { id: "tx-1", amount: 500 },
        { id: "tx-2", amount: 1000 },
      ];

      // First call returns user
      mockSupabase._mockQuery.single.mockResolvedValueOnce({
        data: mockUser,
        error: null,
      });

      // Subsequent calls return transactions and spending data
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      mockSupabase._mockQuery.gte.mockResolvedValue({
        data: [{ amount: 1500 }],
        error: null,
      });

      const result = await getDashboardData(mockSupabase as any, "auth-123");

      expect(result).not.toBeNull();
      expect(result?.user).toEqual(mockUser);
    });

    it("should return null when user not found", async () => {
      mockSupabase._mockQuery.single.mockResolvedValue({
        data: null,
        error: { message: "Not found" },
      });

      const result = await getDashboardData(mockSupabase as any, "invalid-id");
      expect(result).toBeNull();
    });
  });
});

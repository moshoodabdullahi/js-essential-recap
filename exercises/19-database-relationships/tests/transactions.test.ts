import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  getTransactionHistory,
  getTransactionById,
  getTransactionsByDateRange,
  searchTransactions,
} from "../starter/queries/transactions";

// Mock Supabase client
const createMockSupabase = () => {
  const mockQuery = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    gte: vi.fn().mockReturnThis(),
    lte: vi.fn().mockReturnThis(),
    lt: vi.fn().mockReturnThis(),
    or: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
  };

  return {
    from: vi.fn(() => mockQuery),
    _mockQuery: mockQuery,
  };
};

describe("Transaction Queries", () => {
  let mockSupabase: ReturnType<typeof createMockSupabase>;

  beforeEach(() => {
    mockSupabase = createMockSupabase();
    vi.clearAllMocks();
  });

  describe("getTransactionHistory", () => {
    it("should fetch paginated transactions", async () => {
      const mockTransactions = [
        { id: "tx-1", created_at: "2025-01-15T10:00:00Z" },
        { id: "tx-2", created_at: "2025-01-14T10:00:00Z" },
        { id: "tx-3", created_at: "2025-01-13T10:00:00Z" },
      ];

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      const result = await getTransactionHistory(
        mockSupabase as any,
        "user-123",
        {},
        { limit: 10 }
      );

      expect(mockSupabase.from).toHaveBeenCalledWith("transactions");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("user_id", "user-123");
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("created_at", {
        ascending: false,
      });

      // Should fetch limit + 1 to determine hasMore
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(11);

      expect(result.data).toHaveLength(3);
      expect(result.hasMore).toBe(false);
    });

    it("should apply status filter", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getTransactionHistory(
        mockSupabase as any,
        "user-123",
        { status: "completed" },
        { limit: 10 }
      );

      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("status", "completed");
    });

    it("should apply type filter", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getTransactionHistory(
        mockSupabase as any,
        "user-123",
        { type: "debit" },
        { limit: 10 }
      );

      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("type", "debit");
    });

    it("should apply date range filters", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getTransactionHistory(
        mockSupabase as any,
        "user-123",
        { startDate: "2025-01-01", endDate: "2025-01-31" },
        { limit: 10 }
      );

      expect(mockSupabase._mockQuery.gte).toHaveBeenCalledWith(
        "created_at",
        "2025-01-01"
      );
      expect(mockSupabase._mockQuery.lte).toHaveBeenCalledWith(
        "created_at",
        "2025-01-31"
      );
    });

    it("should implement cursor-based pagination", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await getTransactionHistory(
        mockSupabase as any,
        "user-123",
        {},
        { cursor: "2025-01-15T10:00:00Z", limit: 10 }
      );

      expect(mockSupabase._mockQuery.lt).toHaveBeenCalledWith(
        "created_at",
        "2025-01-15T10:00:00Z"
      );
    });

    it("should detect hasMore correctly", async () => {
      // Return 11 items when limit is 10 (means there are more)
      const mockTransactions = Array.from({ length: 11 }, (_, i) => ({
        id: `tx-${i}`,
        created_at: `2025-01-${15 - i}T10:00:00Z`,
      }));

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      const result = await getTransactionHistory(
        mockSupabase as any,
        "user-123",
        {},
        { limit: 10 }
      );

      expect(result.hasMore).toBe(true);
      expect(result.data).toHaveLength(10); // Should only return 10
      expect(result.nextCursor).toBeDefined();
    });

    it("should return empty result on error", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: null,
        error: { message: "Error" },
      });

      const result = await getTransactionHistory(mockSupabase as any, "user-123");

      expect(result.data).toEqual([]);
      expect(result.hasMore).toBe(false);
      expect(result.nextCursor).toBeNull();
    });
  });

  describe("getTransactionById", () => {
    it("should fetch transaction with all relations", async () => {
      const mockTransaction = {
        id: "tx-123",
        reference: "TXN123",
        amount: 500,
        user: { id: "user-1", full_name: "John Doe", email: "john@example.com" },
        wallet: { id: "wallet-1", balance: 5000, currency: "NGN" },
        product: { id: "prod-1", name: "MTN Airtime", provider: "MTN", category: "airtime" },
      };

      mockSupabase._mockQuery.single.mockResolvedValue({
        data: mockTransaction,
        error: null,
      });

      const result = await getTransactionById(mockSupabase as any, "tx-123");

      expect(mockSupabase.from).toHaveBeenCalledWith("transactions");
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("id", "tx-123");
      expect(mockSupabase._mockQuery.single).toHaveBeenCalled();

      // Verify nested selects
      const selectArg = mockSupabase._mockQuery.select.mock.calls[0][0];
      expect(selectArg).toContain("user");
      expect(selectArg).toContain("wallet");
      expect(selectArg).toContain("product");

      expect(result).toEqual(mockTransaction);
    });

    it("should return null when not found", async () => {
      mockSupabase._mockQuery.single.mockResolvedValue({
        data: null,
        error: { message: "Not found" },
      });

      const result = await getTransactionById(mockSupabase as any, "invalid-id");
      expect(result).toBeNull();
    });
  });

  describe("getTransactionsByDateRange", () => {
    it("should fetch transactions in date range", async () => {
      const mockTransactions = [
        { id: "tx-1", amount: 500, created_at: "2025-01-10T10:00:00Z" },
        { id: "tx-2", amount: 1000, created_at: "2025-01-15T10:00:00Z" },
      ];

      mockSupabase._mockQuery.order.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      const result = await getTransactionsByDateRange(
        mockSupabase as any,
        "user-123",
        "2025-01-01",
        "2025-01-31"
      );

      expect(mockSupabase._mockQuery.gte).toHaveBeenCalledWith(
        "created_at",
        "2025-01-01"
      );
      expect(mockSupabase._mockQuery.lte).toHaveBeenCalledWith(
        "created_at",
        "2025-01-31"
      );
      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("status", "completed");
      expect(mockSupabase._mockQuery.order).toHaveBeenCalledWith("created_at", {
        ascending: true,
      });

      expect(result).toEqual(mockTransactions);
    });

    it("should allow custom status filter", async () => {
      mockSupabase._mockQuery.order.mockResolvedValue({
        data: [],
        error: null,
      });

      await getTransactionsByDateRange(
        mockSupabase as any,
        "user-123",
        "2025-01-01",
        "2025-01-31",
        "pending"
      );

      expect(mockSupabase._mockQuery.eq).toHaveBeenCalledWith("status", "pending");
    });
  });

  describe("searchTransactions", () => {
    it("should search by reference and bill_account", async () => {
      const mockTransactions = [
        { id: "tx-1", reference: "TXN123", bill_account: "1234567890" },
      ];

      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: mockTransactions,
        error: null,
      });

      const result = await searchTransactions(
        mockSupabase as any,
        "user-123",
        "TXN123"
      );

      expect(mockSupabase._mockQuery.or).toHaveBeenCalled();
      const orArg = mockSupabase._mockQuery.or.mock.calls[0][0];
      expect(orArg).toContain("reference.ilike");
      expect(orArg).toContain("bill_account.ilike");
      expect(orArg).toContain("TXN123");

      expect(result).toEqual(mockTransactions);
    });

    it("should use default limit of 10", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await searchTransactions(mockSupabase as any, "user-123", "query");
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(10);
    });

    it("should allow custom limit", async () => {
      mockSupabase._mockQuery.limit.mockResolvedValue({
        data: [],
        error: null,
      });

      await searchTransactions(mockSupabase as any, "user-123", "query", 5);
      expect(mockSupabase._mockQuery.limit).toHaveBeenCalledWith(5);
    });
  });
});

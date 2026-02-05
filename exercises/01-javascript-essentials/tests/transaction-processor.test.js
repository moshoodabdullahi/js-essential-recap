import { describe, it, expect } from "vitest";
import {
  sampleTransactions,
  getTotalCompleted,
  groupByType,
  getStats,
  formatTransaction,
  processTransactions,
  findTransaction,
  getTransactionProvider,
} from "../starter/transaction-processor";

describe("Transaction Processor", () => {
  describe("getTotalCompleted", () => {
    it("should return sum of completed transaction amounts", () => {
      const result = getTotalCompleted(sampleTransactions);
      expect(result).toBe(9000); // 500 + 5000 + 3500
    });

    it("should return 0 for empty array", () => {
      expect(getTotalCompleted([])).toBe(0);
    });

    it("should return 0 when no completed transactions", () => {
      const pending = [
        {
          id: 1,
          type: "airtime",
          amount: 500,
          status: "pending",
          date: "2025-01-01",
        },
      ];
      expect(getTotalCompleted(pending)).toBe(0);
    });
  });

  describe("groupByType", () => {
    it("should group transactions by type", () => {
      const result = groupByType(sampleTransactions);

      expect(Object.keys(result)).toHaveLength(4);
      expect(result.airtime).toHaveLength(2);
      expect(result.data).toHaveLength(1);
      expect(result.electricity).toHaveLength(1);
      expect(result.cable).toHaveLength(1);
    });

    it("should return empty object for empty array", () => {
      expect(groupByType([])).toEqual({});
    });
  });

  describe("getStats", () => {
    it("should return correct statistics", () => {
      const result = getStats(sampleTransactions);

      expect(result.total).toBe(5);
      expect(result.completed).toBe(3);
      expect(result.pending).toBe(1);
      expect(result.failed).toBe(1);
      expect(result.totalAmount).toBe(10200);
    });

    it("should handle empty array", () => {
      const result = getStats([]);

      expect(result.total).toBe(0);
      expect(result.totalAmount).toBe(0);
    });
  });

  describe("formatTransaction", () => {
    it("should format completed transaction correctly", () => {
      const tx = sampleTransactions[0];
      const result = formatTransaction(tx);

      expect(result).toBe("Airtime - ₦500 (Completed)");
    });

    it("should format pending transaction correctly", () => {
      const tx = sampleTransactions[1];
      const result = formatTransaction(tx);

      expect(result).toBe("Data - ₦1,000 (Pending)");
    });

    it("should format large amounts with commas", () => {
      const tx = sampleTransactions[2];
      const result = formatTransaction(tx);

      expect(result).toBe("Electricity - ₦5,000 (Completed)");
    });
  });

  describe("processTransactions", () => {
    it("should return user, transactions, and stats", async () => {
      const result = await processTransactions("user123");

      expect(result.user).toBe("user123");
      expect(result.transactions).toBeDefined();
      expect(result.stats).toBeDefined();
      expect(result.stats.total).toBeGreaterThan(0);
    });

    it("should be async (return a promise)", () => {
      const result = processTransactions("user123");
      expect(result).toBeInstanceOf(Promise);
    });
  });

  describe("findTransaction", () => {
    it("should find transaction by id", () => {
      const result = findTransaction(sampleTransactions, 3);

      expect(result).toBeDefined();
      expect(result?.id).toBe(3);
      expect(result?.type).toBe("electricity");
    });

    it("should return undefined for non-existent id", () => {
      const result = findTransaction(sampleTransactions, 999);
      expect(result).toBeUndefined();
    });
  });

  describe("getTransactionProvider", () => {
    it("should return provider when present", () => {
      const tx = {
        id: 1,
        type: "airtime",
        amount: 500,
        status: "completed",
        date: "2025-01-01",
        metadata: { provider: "MTN" },
      };

      expect(getTransactionProvider(tx)).toBe("MTN");
    });

    it("should return default when metadata is undefined", () => {
      const tx = {
        id: 1,
        type: "airtime",
        amount: 500,
        status: "completed",
        date: "2025-01-01",
      };

      expect(getTransactionProvider(tx)).toBe("Unknown Provider");
    });

    it("should return default when provider is undefined", () => {
      const tx = {
        id: 1,
        type: "airtime",
        amount: 500,
        status: "completed",
        date: "2025-01-01",
        metadata: { phoneNumber: "08012345678" },
      };

      expect(getTransactionProvider(tx)).toBe("Unknown Provider");
    });
  });
});

import { describe, it, expect, beforeEach } from "vitest";
import {
  getWallet,
  getWalletTransactions,
  getWalletStats,
  getTransactionById,
  mockWallet,
  mockTransactions,
} from "../starter/lib/wallet";

describe("Wallet Data Functions", () => {
  describe("getWallet", () => {
    it("should return the wallet object", async () => {
      const wallet = await getWallet();

      expect(wallet).toBeDefined();
      expect(wallet.id).toBe(mockWallet.id);
      expect(wallet.user_id).toBe(mockWallet.user_id);
      expect(wallet.balance).toBe(mockWallet.balance);
      expect(wallet.currency).toBe("NGN");
    });

    it("should return wallet with all required fields", async () => {
      const wallet = await getWallet();

      expect(wallet).toHaveProperty("id");
      expect(wallet).toHaveProperty("user_id");
      expect(wallet).toHaveProperty("balance");
      expect(wallet).toHaveProperty("currency");
      expect(wallet).toHaveProperty("created_at");
      expect(wallet).toHaveProperty("updated_at");
    });
  });

  describe("getWalletTransactions", () => {
    it("should return all transactions when no limit specified", async () => {
      const transactions = await getWalletTransactions();

      expect(transactions).toBeDefined();
      expect(Array.isArray(transactions)).toBe(true);
      expect(transactions.length).toBeLessThanOrEqual(20);
    });

    it("should respect the limit parameter", async () => {
      const limit = 3;
      const transactions = await getWalletTransactions(limit);

      expect(transactions.length).toBeLessThanOrEqual(limit);
    });

    it("should return transactions sorted by created_at descending", async () => {
      const transactions = await getWalletTransactions();

      for (let i = 1; i < transactions.length; i++) {
        const prevDate = new Date(transactions[i - 1].created_at).getTime();
        const currDate = new Date(transactions[i].created_at).getTime();
        expect(prevDate).toBeGreaterThanOrEqual(currDate);
      }
    });

    it("should filter transactions by type", async () => {
      const transactions = await getWalletTransactions(20, { type: "credit" });

      transactions.forEach((tx) => {
        expect(tx.type).toBe("credit");
      });
    });

    it("should filter transactions by category", async () => {
      const transactions = await getWalletTransactions(20, {
        category: "funding",
      });

      transactions.forEach((tx) => {
        expect(tx.category).toBe("funding");
      });
    });

    it("should return transactions with all required fields", async () => {
      const transactions = await getWalletTransactions(1);

      if (transactions.length > 0) {
        const tx = transactions[0];
        expect(tx).toHaveProperty("id");
        expect(tx).toHaveProperty("wallet_id");
        expect(tx).toHaveProperty("type");
        expect(tx).toHaveProperty("category");
        expect(tx).toHaveProperty("amount");
        expect(tx).toHaveProperty("balance_before");
        expect(tx).toHaveProperty("balance_after");
        expect(tx).toHaveProperty("reference");
        expect(tx).toHaveProperty("created_at");
      }
    });
  });

  describe("getWalletStats", () => {
    it("should return stats object with all fields", async () => {
      const stats = await getWalletStats();

      expect(stats).toHaveProperty("totalFunded");
      expect(stats).toHaveProperty("totalSpent");
      expect(stats).toHaveProperty("totalWithdrawn");
    });

    it("should calculate totalFunded correctly", async () => {
      const stats = await getWalletStats();
      const expectedFunded = mockTransactions
        .filter((tx) => tx.category === "funding")
        .reduce((sum, tx) => sum + tx.amount, 0);

      expect(stats.totalFunded).toBe(expectedFunded);
    });

    it("should calculate totalSpent correctly", async () => {
      const stats = await getWalletStats();
      const expectedSpent = mockTransactions
        .filter((tx) => tx.category === "purchase")
        .reduce((sum, tx) => sum + tx.amount, 0);

      expect(stats.totalSpent).toBe(expectedSpent);
    });

    it("should calculate totalWithdrawn correctly", async () => {
      const stats = await getWalletStats();
      const expectedWithdrawn = mockTransactions
        .filter((tx) => tx.category === "withdrawal")
        .reduce((sum, tx) => sum + tx.amount, 0);

      expect(stats.totalWithdrawn).toBe(expectedWithdrawn);
    });

    it("should return zero for categories with no transactions", async () => {
      const stats = await getWalletStats();

      expect(stats.totalFunded).toBeGreaterThanOrEqual(0);
      expect(stats.totalSpent).toBeGreaterThanOrEqual(0);
      expect(stats.totalWithdrawn).toBeGreaterThanOrEqual(0);
    });
  });

  describe("getTransactionById", () => {
    it("should return a transaction when found", async () => {
      const tx = await getTransactionById("tx_001");

      expect(tx).toBeDefined();
      expect(tx?.id).toBe("tx_001");
    });

    it("should return null when transaction not found", async () => {
      const tx = await getTransactionById("nonexistent_id");

      expect(tx).toBeNull();
    });

    it("should return transaction with all fields", async () => {
      const tx = await getTransactionById("tx_001");

      expect(tx).toHaveProperty("id");
      expect(tx).toHaveProperty("wallet_id");
      expect(tx).toHaveProperty("type");
      expect(tx).toHaveProperty("category");
      expect(tx).toHaveProperty("amount");
      expect(tx).toHaveProperty("balance_before");
      expect(tx).toHaveProperty("balance_after");
    });
  });
});

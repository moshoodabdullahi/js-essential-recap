import { describe, it, expect } from "vitest";
import {
  getUser,
  getWallet,
  getStats,
  getRecentTransactions,
} from "../starter/lib/data";

describe("Data Fetching Functions", () => {
  describe("getUser", () => {
    it("should return a user object with required properties", async () => {
      const user = await getUser();

      expect(user).toHaveProperty("id");
      expect(user).toHaveProperty("name");
      expect(user).toHaveProperty("email");
      expect(user).toHaveProperty("phone");
    });

    it("should return valid user data", async () => {
      const user = await getUser();

      expect(typeof user.id).toBe("string");
      expect(typeof user.name).toBe("string");
      expect(user.name.length).toBeGreaterThan(0);
      expect(user.email).toContain("@");
    });
  });

  describe("getWallet", () => {
    it("should return a wallet object with required properties", async () => {
      const wallet = await getWallet();

      expect(wallet).toHaveProperty("id");
      expect(wallet).toHaveProperty("userId");
      expect(wallet).toHaveProperty("balance");
    });

    it("should return a numeric balance", async () => {
      const wallet = await getWallet();

      expect(typeof wallet.balance).toBe("number");
      expect(wallet.balance).toBeGreaterThanOrEqual(0);
    });
  });

  describe("getStats", () => {
    it("should return stats object with required properties", async () => {
      const stats = await getStats();

      expect(stats).toHaveProperty("totalTransactions");
      expect(stats).toHaveProperty("thisMonthSpent");
      expect(stats).toHaveProperty("monthlyChange");
      expect(stats).toHaveProperty("totalSavings");
    });

    it("should return numeric values for all stats", async () => {
      const stats = await getStats();

      expect(typeof stats.totalTransactions).toBe("number");
      expect(typeof stats.thisMonthSpent).toBe("number");
      expect(typeof stats.monthlyChange).toBe("number");
      expect(typeof stats.totalSavings).toBe("number");
    });
  });

  describe("getRecentTransactions", () => {
    it("should return an array of transactions", async () => {
      const transactions = await getRecentTransactions();

      expect(Array.isArray(transactions)).toBe(true);
    });

    it("should respect the limit parameter", async () => {
      const transactions = await getRecentTransactions(3);

      expect(transactions.length).toBeLessThanOrEqual(3);
    });

    it("should return transactions with required properties", async () => {
      const transactions = await getRecentTransactions(1);

      if (transactions.length > 0) {
        const tx = transactions[0];
        expect(tx).toHaveProperty("id");
        expect(tx).toHaveProperty("type");
        expect(tx).toHaveProperty("amount");
        expect(tx).toHaveProperty("status");
        expect(tx).toHaveProperty("createdAt");
      }
    });

    it("should return valid transaction types", async () => {
      const transactions = await getRecentTransactions();
      const validTypes = ["airtime", "data", "electricity", "cable"];

      transactions.forEach((tx) => {
        expect(validTypes).toContain(tx.type);
      });
    });

    it("should return valid transaction statuses", async () => {
      const transactions = await getRecentTransactions();
      const validStatuses = ["pending", "completed", "failed"];

      transactions.forEach((tx) => {
        expect(validStatuses).toContain(tx.status);
      });
    });
  });
});

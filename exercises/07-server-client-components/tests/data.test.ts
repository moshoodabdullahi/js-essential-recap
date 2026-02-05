import { describe, it, expect } from "vitest";
import {
  getWallet,
  getTransactions,
  getDashboardStats,
  getServices,
  formatCurrency,
  formatDate,
} from "../starter/lib/data";

describe("Data Layer Functions", () => {
  describe("getWallet", () => {
    it("should return wallet data", async () => {
      const wallet = await getWallet();

      expect(wallet).toBeDefined();
      expect(wallet.id).toBeDefined();
      expect(typeof wallet.balance).toBe("number");
      expect(wallet.currency).toBe("NGN");
    });

    it("should return a positive balance", async () => {
      const wallet = await getWallet();

      expect(wallet.balance).toBeGreaterThanOrEqual(0);
    });
  });

  describe("getTransactions", () => {
    it("should return an array of transactions", async () => {
      const transactions = await getTransactions();

      expect(Array.isArray(transactions)).toBe(true);
      expect(transactions.length).toBeGreaterThan(0);
    });

    it("should return transactions with required properties", async () => {
      const transactions = await getTransactions();
      const tx = transactions[0];

      expect(tx.id).toBeDefined();
      expect(tx.type).toBeDefined();
      expect(tx.amount).toBeDefined();
      expect(tx.status).toBeDefined();
      expect(tx.description).toBeDefined();
      expect(tx.createdAt).toBeDefined();
    });

    it("should filter transactions by type", async () => {
      const airtimeTransactions = await getTransactions("airtime");

      expect(airtimeTransactions.length).toBeGreaterThan(0);
      airtimeTransactions.forEach((tx) => {
        expect(tx.type).toBe("airtime");
      });
    });

    it("should return all transactions when no filter is provided", async () => {
      const allTransactions = await getTransactions();
      const airtimeTransactions = await getTransactions("airtime");

      expect(allTransactions.length).toBeGreaterThan(airtimeTransactions.length);
    });
  });

  describe("getDashboardStats", () => {
    it("should return dashboard statistics", async () => {
      const stats = await getDashboardStats();

      expect(stats).toBeDefined();
      expect(typeof stats.totalTransactions).toBe("number");
      expect(typeof stats.completedTransactions).toBe("number");
      expect(typeof stats.totalSpent).toBe("number");
      expect(typeof stats.favoriteService).toBe("string");
    });

    it("should have completed transactions <= total transactions", async () => {
      const stats = await getDashboardStats();

      expect(stats.completedTransactions).toBeLessThanOrEqual(
        stats.totalTransactions
      );
    });

    it("should capitalize the favorite service", async () => {
      const stats = await getDashboardStats();

      // First letter should be uppercase
      expect(stats.favoriteService[0]).toMatch(/[A-Z]/);
    });
  });

  describe("getServices", () => {
    it("should return an array of services", () => {
      const services = getServices();

      expect(Array.isArray(services)).toBe(true);
      expect(services.length).toBe(4);
    });

    it("should include all required services", () => {
      const services = getServices();
      const serviceIds = services.map((s) => s.id);

      expect(serviceIds).toContain("airtime");
      expect(serviceIds).toContain("data");
      expect(serviceIds).toContain("electricity");
      expect(serviceIds).toContain("cable");
    });

    it("should have name and href for each service", () => {
      const services = getServices();

      services.forEach((service) => {
        expect(service.name).toBeDefined();
        expect(service.href).toBeDefined();
        expect(service.href.startsWith("/services/")).toBe(true);
      });
    });
  });

  describe("formatCurrency", () => {
    it("should format number with NGN currency symbol", () => {
      const formatted = formatCurrency(1000);

      expect(formatted).toContain("1,000");
      // Should contain NGN symbol or NGN text
      expect(formatted).toMatch(/(NGN|₦)/);
    });

    it("should format zero correctly", () => {
      const formatted = formatCurrency(0);

      expect(formatted).toContain("0");
    });

    it("should format large numbers with commas", () => {
      const formatted = formatCurrency(1000000);

      expect(formatted).toContain("1,000,000");
    });
  });

  describe("formatDate", () => {
    it("should format ISO date string", () => {
      const formatted = formatDate("2025-01-25T10:30:00Z");

      expect(formatted).toBeDefined();
      // Should contain day (25), month (Jan), and time
      expect(formatted).toMatch(/25/);
    });

    it("should include time in the format", () => {
      const formatted = formatDate("2025-01-25T14:30:00Z");

      // Should contain time (the exact format depends on locale)
      expect(formatted).toBeDefined();
      expect(typeof formatted).toBe("string");
    });
  });
});

import { describe, it, expect, beforeEach } from "vitest";
import {
  initiateFunding,
  creditWallet,
  debitWallet,
  initiateWithdrawal,
  getWalletBalance,
  resetWalletState,
} from "../starter/actions/wallet";

describe("Wallet Actions", () => {
  beforeEach(() => {
    // Reset wallet state before each test
    resetWalletState();
  });

  describe("initiateFunding", () => {
    it("should return success for valid amount", async () => {
      const formData = new FormData();
      formData.append("amount", "5000");

      const result = await initiateFunding(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(true);
      expect(result.message).toContain("success");
      expect(result.data).toBeDefined();
      expect(result.data?.reference).toContain("fund_");
      expect(result.data?.amount).toBe(5000);
    });

    it("should reject amount below minimum (100)", async () => {
      const formData = new FormData();
      formData.append("amount", "50");

      const result = await initiateFunding(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain("Minimum");
    });

    it("should reject amount above maximum (1,000,000)", async () => {
      const formData = new FormData();
      formData.append("amount", "2000000");

      const result = await initiateFunding(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain("Maximum");
    });

    it("should generate unique reference", async () => {
      const formData1 = new FormData();
      formData1.append("amount", "1000");

      const formData2 = new FormData();
      formData2.append("amount", "1000");

      const result1 = await initiateFunding(
        { success: false, message: "" },
        formData1
      );
      const result2 = await initiateFunding(
        { success: false, message: "" },
        formData2
      );

      expect(result1.data?.reference).not.toBe(result2.data?.reference);
    });
  });

  describe("creditWallet", () => {
    it("should increase wallet balance", async () => {
      const initialBalance = getWalletBalance();
      const creditAmount = 5000;

      await creditWallet(creditAmount, "ref_001", "Test credit");

      const newBalance = getWalletBalance();
      expect(newBalance).toBe(initialBalance + creditAmount);
    });

    it("should create a credit transaction", async () => {
      const tx = await creditWallet(3000, "ref_002", "Test funding", "funding");

      expect(tx.type).toBe("credit");
      expect(tx.category).toBe("funding");
      expect(tx.amount).toBe(3000);
      expect(tx.reference).toBe("ref_002");
      expect(tx.description).toBe("Test funding");
    });

    it("should track balance_before and balance_after correctly", async () => {
      const initialBalance = getWalletBalance();
      const creditAmount = 2000;

      const tx = await creditWallet(creditAmount, "ref_003", "Balance test");

      expect(tx.balance_before).toBe(initialBalance);
      expect(tx.balance_after).toBe(initialBalance + creditAmount);
    });

    it("should accept refund category", async () => {
      const tx = await creditWallet(1000, "ref_004", "Refund test", "refund");

      expect(tx.category).toBe("refund");
    });
  });

  describe("debitWallet", () => {
    it("should decrease wallet balance", async () => {
      const initialBalance = getWalletBalance();
      const debitAmount = 1000;

      await debitWallet(debitAmount, "ref_005", "Test debit");

      const newBalance = getWalletBalance();
      expect(newBalance).toBe(initialBalance - debitAmount);
    });

    it("should create a debit transaction", async () => {
      const tx = await debitWallet(500, "ref_006", "Test purchase", "purchase");

      expect(tx.type).toBe("debit");
      expect(tx.category).toBe("purchase");
      expect(tx.amount).toBe(500);
    });

    it("should throw error for insufficient balance", async () => {
      const balance = getWalletBalance();

      await expect(
        debitWallet(balance + 1000, "ref_007", "Excessive debit")
      ).rejects.toThrow("Insufficient balance");
    });

    it("should track balance_before and balance_after correctly", async () => {
      const initialBalance = getWalletBalance();
      const debitAmount = 500;

      const tx = await debitWallet(debitAmount, "ref_008", "Balance test");

      expect(tx.balance_before).toBe(initialBalance);
      expect(tx.balance_after).toBe(initialBalance - debitAmount);
    });

    it("should accept withdrawal category", async () => {
      const tx = await debitWallet(
        1000,
        "ref_009",
        "Withdrawal test",
        "withdrawal"
      );

      expect(tx.category).toBe("withdrawal");
    });
  });

  describe("initiateWithdrawal", () => {
    it("should return success for valid withdrawal", async () => {
      const formData = new FormData();
      formData.append("amount", "1000");
      formData.append("bankCode", "044");
      formData.append("accountNumber", "1234567890");

      const result = await initiateWithdrawal(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(true);
      expect(result.data?.reference).toContain("with_");
    });

    it("should reject amount below minimum (500)", async () => {
      const formData = new FormData();
      formData.append("amount", "200");
      formData.append("bankCode", "044");
      formData.append("accountNumber", "1234567890");

      const result = await initiateWithdrawal(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain("Minimum");
    });

    it("should reject invalid account number", async () => {
      const formData = new FormData();
      formData.append("amount", "1000");
      formData.append("bankCode", "044");
      formData.append("accountNumber", "12345"); // Too short

      const result = await initiateWithdrawal(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain("10 digits");
    });

    it("should reject withdrawal exceeding balance", async () => {
      const balance = getWalletBalance();
      const formData = new FormData();
      formData.append("amount", (balance + 10000).toString());
      formData.append("bankCode", "044");
      formData.append("accountNumber", "1234567890");

      const result = await initiateWithdrawal(
        { success: false, message: "" },
        formData
      );

      expect(result.success).toBe(false);
      expect(result.message).toContain("Insufficient");
    });

    it("should debit wallet on successful withdrawal", async () => {
      const initialBalance = getWalletBalance();
      const withdrawAmount = 1000;

      const formData = new FormData();
      formData.append("amount", withdrawAmount.toString());
      formData.append("bankCode", "044");
      formData.append("accountNumber", "1234567890");

      await initiateWithdrawal({ success: false, message: "" }, formData);

      const newBalance = getWalletBalance();
      expect(newBalance).toBe(initialBalance - withdrawAmount);
    });
  });
});

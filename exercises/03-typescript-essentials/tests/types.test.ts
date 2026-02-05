import { describe, it, expect } from "vitest";
import {
  isTransactionType,
  isTransactionStatus,
  PROVIDERS,
  type TransactionType,
  type TransactionStatus,
  type Transaction,
  type CreateTransactionInput,
  type ApiResponse,
} from "../starter/types/transactions";

describe("Transaction Types", () => {
  describe("TransactionType", () => {
    it("should accept valid transaction types", () => {
      const validTypes: TransactionType[] = [
        "airtime",
        "data",
        "electricity",
        "cable",
      ];
      validTypes.forEach((type) => {
        expect(isTransactionType(type)).toBe(true);
      });
    });

    it("should reject invalid transaction types", () => {
      expect(isTransactionType("invalid")).toBe(false);
      expect(isTransactionType("transfer")).toBe(false);
      expect(isTransactionType("")).toBe(false);
    });
  });

  describe("TransactionStatus", () => {
    it("should accept valid statuses", () => {
      const validStatuses: TransactionStatus[] = [
        "pending",
        "processing",
        "completed",
        "failed",
      ];
      validStatuses.forEach((status) => {
        expect(isTransactionStatus(status)).toBe(true);
      });
    });

    it("should reject invalid statuses", () => {
      expect(isTransactionStatus("invalid")).toBe(false);
      expect(isTransactionStatus("success")).toBe(false);
      expect(isTransactionStatus("")).toBe(false);
    });
  });

  describe("PROVIDERS", () => {
    it("should have providers for all transaction types", () => {
      const types: TransactionType[] = [
        "airtime",
        "data",
        "electricity",
        "cable",
      ];
      types.forEach((type) => {
        expect(PROVIDERS[type]).toBeDefined();
        expect(PROVIDERS[type].length).toBeGreaterThan(0);
      });
    });

    it("should have correct airtime providers", () => {
      expect(PROVIDERS.airtime).toContain("MTN");
      expect(PROVIDERS.airtime).toContain("Airtel");
    });

    it("should have correct electricity providers", () => {
      expect(PROVIDERS.electricity).toContain("IKEDC");
      expect(PROVIDERS.electricity).toContain("EKEDC");
    });
  });

  describe("Type Structure Tests", () => {
    it("Transaction should have required properties", () => {
      // This is a compile-time check - if types are wrong, TypeScript will error
      const transaction: Transaction = {
        id: "123",
        type: "airtime",
        amount: 500,
        status: "completed",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(transaction.id).toBe("123");
      expect(transaction.type).toBe("airtime");
      expect(transaction.amount).toBe(500);
    });

    it("Transaction should allow optional properties", () => {
      const transaction: Transaction = {
        id: "123",
        type: "airtime",
        amount: 500,
        status: "completed",
        createdAt: new Date(),
        updatedAt: new Date(),
        phoneNumber: "08012345678",
        provider: "MTN",
      };

      expect(transaction.phoneNumber).toBe("08012345678");
      expect(transaction.provider).toBe("MTN");
    });

    it("CreateTransactionInput should not require id or status", () => {
      const input: CreateTransactionInput = {
        type: "airtime",
        amount: 500,
        phoneNumber: "08012345678",
      };

      expect(input.type).toBe("airtime");
      expect(input.amount).toBe(500);
    });

    it("ApiResponse should be generic", () => {
      const successResponse: ApiResponse<Transaction> = {
        success: true,
        data: {
          id: "123",
          type: "airtime",
          amount: 500,
          status: "completed",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      };

      const errorResponse: ApiResponse<Transaction> = {
        success: false,
        message: "Transaction failed",
        errors: {
          amount: ["Amount must be positive"],
        },
      };

      expect(successResponse.success).toBe(true);
      expect(successResponse.data?.id).toBe("123");
      expect(errorResponse.success).toBe(false);
      expect(errorResponse.errors?.amount).toContain("Amount must be positive");
    });
  });
});

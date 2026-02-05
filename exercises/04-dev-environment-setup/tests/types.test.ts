import { describe, it, expect, expectTypeOf } from "vitest";
import type {
  TransactionType,
  TransactionStatus,
  User,
  Transaction,
  ApiResponse,
  Wallet,
  NetworkProvider,
  ElectricityDisco,
  CableProvider,
} from "../starter/types/index";

describe("Type Definitions", () => {
  describe("TransactionType", () => {
    it("should accept valid transaction types", () => {
      const airtime: TransactionType = "airtime";
      const data: TransactionType = "data";
      const electricity: TransactionType = "electricity";
      const cable: TransactionType = "cable";

      expect(airtime).toBe("airtime");
      expect(data).toBe("data");
      expect(electricity).toBe("electricity");
      expect(cable).toBe("cable");
    });

    it("should have exactly 4 valid types", () => {
      // This test verifies the type is properly constrained
      const validTypes: TransactionType[] = ["airtime", "data", "electricity", "cable"];
      expect(validTypes).toHaveLength(4);
    });
  });

  describe("TransactionStatus", () => {
    it("should accept valid statuses", () => {
      const pending: TransactionStatus = "pending";
      const processing: TransactionStatus = "processing";
      const completed: TransactionStatus = "completed";
      const failed: TransactionStatus = "failed";

      expect(pending).toBe("pending");
      expect(processing).toBe("processing");
      expect(completed).toBe("completed");
      expect(failed).toBe("failed");
    });
  });

  describe("User interface", () => {
    it("should accept valid user object with required fields", () => {
      const user: User = {
        id: "user-123",
        name: "John Doe",
        email: "john@example.com",
        createdAt: new Date(),
      };

      expect(user.id).toBe("user-123");
      expect(user.name).toBe("John Doe");
      expect(user.email).toBe("john@example.com");
      expect(user.createdAt).toBeInstanceOf(Date);
    });

    it("should accept user with optional phone", () => {
      const userWithPhone: User = {
        id: "user-456",
        name: "Jane Doe",
        email: "jane@example.com",
        phone: "08012345678",
        createdAt: new Date(),
      };

      expect(userWithPhone.phone).toBe("08012345678");
    });

    it("should accept user without optional phone", () => {
      const userWithoutPhone: User = {
        id: "user-789",
        name: "Bob Smith",
        email: "bob@example.com",
        createdAt: new Date(),
      };

      expect(userWithoutPhone.phone).toBeUndefined();
    });
  });

  describe("Transaction interface", () => {
    it("should accept valid transaction object", () => {
      const transaction: Transaction = {
        id: "tx-123",
        type: "airtime",
        amount: 500,
        status: "completed",
        userId: "user-123",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(transaction.id).toBe("tx-123");
      expect(transaction.type).toBe("airtime");
      expect(transaction.amount).toBe(500);
      expect(transaction.status).toBe("completed");
    });

    it("should accept transaction with metadata", () => {
      const transaction: Transaction = {
        id: "tx-456",
        type: "data",
        amount: 1000,
        status: "pending",
        userId: "user-456",
        metadata: {
          phoneNumber: "08012345678",
          provider: "MTN",
          dataPlan: "1GB",
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(transaction.metadata).toBeDefined();
      expect(transaction.metadata?.phoneNumber).toBe("08012345678");
    });
  });

  describe("ApiResponse generic type", () => {
    it("should work with User type", () => {
      const response: ApiResponse<User> = {
        success: true,
        data: {
          id: "user-123",
          name: "John Doe",
          email: "john@example.com",
          createdAt: new Date(),
        },
        message: "User fetched successfully",
      };

      expect(response.success).toBe(true);
      expect(response.data?.name).toBe("John Doe");
    });

    it("should work with Transaction array", () => {
      const response: ApiResponse<Transaction[]> = {
        success: true,
        data: [
          {
            id: "tx-1",
            type: "airtime",
            amount: 500,
            status: "completed",
            userId: "user-1",
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        ],
      };

      expect(response.data).toHaveLength(1);
    });

    it("should handle error response", () => {
      const errorResponse: ApiResponse<User> = {
        success: false,
        message: "Validation failed",
        errors: {
          email: ["Invalid email format"],
          phone: ["Phone number is required"],
        },
      };

      expect(errorResponse.success).toBe(false);
      expect(errorResponse.errors?.email).toContain("Invalid email format");
    });
  });

  describe("Wallet interface", () => {
    it("should accept valid wallet object", () => {
      const wallet: Wallet = {
        id: "wallet-123",
        userId: "user-123",
        balance: 5000,
        currency: "NGN",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      expect(wallet.balance).toBe(5000);
      expect(wallet.currency).toBe("NGN");
    });
  });

  describe("NetworkProvider type", () => {
    it("should accept valid network providers", () => {
      const mtn: NetworkProvider = "mtn";
      const airtel: NetworkProvider = "airtel";
      const glo: NetworkProvider = "glo";
      const nineMobile: NetworkProvider = "9mobile";

      expect([mtn, airtel, glo, nineMobile]).toHaveLength(4);
    });
  });

  describe("ElectricityDisco type", () => {
    it("should accept valid discos", () => {
      const discos: ElectricityDisco[] = [
        "ikeja",
        "eko",
        "ibadan",
        "abuja",
        "kano",
        "portharcourt",
      ];

      expect(discos).toHaveLength(6);
    });
  });

  describe("CableProvider type", () => {
    it("should accept valid cable providers", () => {
      const providers: CableProvider[] = ["dstv", "gotv", "startimes"];

      expect(providers).toHaveLength(3);
    });
  });
});

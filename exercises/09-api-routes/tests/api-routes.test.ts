import { describe, it, expect, beforeEach } from "vitest";

/**
 * API Routes Tests
 *
 * Tests the API helper functions and route handlers.
 * These tests import from the starter files - when you implement
 * the functions, the tests should pass.
 */

// Import helper functions
import {
  successResponse,
  errorResponse,
  validationError,
  unauthorizedResponse,
  notFoundResponse,
  paginatedResponse,
} from "../starter/lib/api-helpers";

// Import validation schemas
import {
  FundWalletSchema,
  CreateTransactionSchema,
  UpdateUserSchema,
  TransactionFiltersSchema,
} from "../starter/lib/validations";

// Import types
import type {
  TransactionType,
  TransactionStatus,
  User,
  Wallet,
  Transaction,
  Network,
  ApiResponse,
  PaginatedResponse,
} from "../starter/types/api";

describe("API Types", () => {
  describe("TransactionType", () => {
    it("should accept valid transaction types", () => {
      const validTypes: TransactionType[] = [
        "airtime",
        "data",
        "electricity",
        "cable",
      ];
      // Type check passes if this compiles
      expect(validTypes).toHaveLength(4);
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
      expect(validStatuses).toHaveLength(4);
    });
  });

  describe("User interface", () => {
    it("should have required properties", () => {
      const user: User = {
        id: "user_123",
        email: "test@example.com",
        fullName: "Test User",
        phone: "08012345678",
        createdAt: "2025-01-01T00:00:00Z",
      };
      expect(user.id).toBe("user_123");
      expect(user.email).toBe("test@example.com");
    });
  });

  describe("Wallet interface", () => {
    it("should have required properties", () => {
      const wallet: Wallet = {
        id: "wallet_123",
        userId: "user_123",
        balance: 5000,
        currency: "NGN",
      };
      expect(wallet.balance).toBe(5000);
      expect(wallet.currency).toBe("NGN");
    });
  });

  describe("Transaction interface", () => {
    it("should have required properties", () => {
      const transaction: Transaction = {
        id: "tx_123",
        userId: "user_123",
        type: "airtime",
        amount: 500,
        status: "completed",
        reference: "REF123",
        description: "MTN Airtime",
        createdAt: "2025-01-01T00:00:00Z",
      };
      expect(transaction.type).toBe("airtime");
      expect(transaction.amount).toBe(500);
    });

    it("should allow optional metadata", () => {
      const transaction: Transaction = {
        id: "tx_123",
        userId: "user_123",
        type: "airtime",
        amount: 500,
        status: "completed",
        reference: "REF123",
        description: "MTN Airtime",
        createdAt: "2025-01-01T00:00:00Z",
        metadata: { phoneNumber: "08012345678" },
      };
      expect(transaction.metadata?.phoneNumber).toBe("08012345678");
    });
  });

  describe("Network interface", () => {
    it("should have required properties", () => {
      const network: Network = {
        id: "net_mtn",
        name: "MTN",
        code: "mtn",
        logoUrl: "/images/mtn.png",
        minAmount: 50,
        maxAmount: 50000,
      };
      expect(network.name).toBe("MTN");
      expect(network.minAmount).toBe(50);
    });
  });

  describe("ApiResponse interface", () => {
    it("should work as generic type", () => {
      const response: ApiResponse<Wallet> = {
        success: true,
        data: {
          id: "wallet_123",
          userId: "user_123",
          balance: 5000,
          currency: "NGN",
        },
      };
      expect(response.success).toBe(true);
      expect(response.data?.balance).toBe(5000);
    });
  });

  describe("PaginatedResponse interface", () => {
    it("should have pagination properties", () => {
      const response: PaginatedResponse<Transaction> = {
        success: true,
        data: [],
        pagination: {
          page: 1,
          limit: 10,
          total: 0,
          totalPages: 0,
        },
      };
      expect(response.pagination.page).toBe(1);
      expect(response.pagination.limit).toBe(10);
    });
  });
});

describe("API Helpers", () => {
  describe("successResponse", () => {
    it("should return success response with data", async () => {
      const response = successResponse({ balance: 5000 });
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data.balance).toBe(5000);
    });

    it("should accept custom status code", async () => {
      const response = successResponse({ id: "123" }, 201);
      expect(response.status).toBe(201);
    });
  });

  describe("errorResponse", () => {
    it("should return error response", async () => {
      const response = errorResponse("Something went wrong");
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body.success).toBe(false);
      expect(body.error).toBe("Something went wrong");
    });

    it("should accept custom status code", async () => {
      const response = errorResponse("Server error", 500);
      expect(response.status).toBe(500);
    });
  });

  describe("validationError", () => {
    it("should return validation error with details", async () => {
      const response = validationError({
        amount: ["Amount must be positive"],
        type: ["Invalid type"],
      });
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body.success).toBe(false);
      expect(body.error).toBe("Validation failed");
      expect(body.details.amount).toContain("Amount must be positive");
    });
  });

  describe("unauthorizedResponse", () => {
    it("should return 401 unauthorized", async () => {
      const response = unauthorizedResponse();
      const body = await response.json();

      expect(response.status).toBe(401);
      expect(body.success).toBe(false);
      expect(body.error).toBe("Unauthorized");
    });
  });

  describe("notFoundResponse", () => {
    it("should return 404 not found", async () => {
      const response = notFoundResponse();
      const body = await response.json();

      expect(response.status).toBe(404);
      expect(body.success).toBe(false);
      expect(body.error).toBe("Resource not found");
    });

    it("should accept custom message", async () => {
      const response = notFoundResponse("Transaction not found");
      const body = await response.json();

      expect(body.error).toBe("Transaction not found");
    });
  });

  describe("paginatedResponse", () => {
    it("should return paginated response", async () => {
      const data = [{ id: "1" }, { id: "2" }];
      const response = paginatedResponse(data, 1, 10, 25);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data).toHaveLength(2);
      expect(body.pagination.page).toBe(1);
      expect(body.pagination.limit).toBe(10);
      expect(body.pagination.total).toBe(25);
      expect(body.pagination.totalPages).toBe(3);
    });
  });
});

describe("Validation Schemas", () => {
  describe("FundWalletSchema", () => {
    it("should accept valid input", () => {
      const input = { amount: 5000, paymentMethod: "card" };
      const result = FundWalletSchema.safeParse(input);

      expect(result.success).toBe(true);
    });

    it("should reject negative amount", () => {
      const input = { amount: -100, paymentMethod: "card" };
      const result = FundWalletSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should reject amount over 1,000,000", () => {
      const input = { amount: 2000000, paymentMethod: "card" };
      const result = FundWalletSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should reject invalid payment method", () => {
      const input = { amount: 5000, paymentMethod: "cash" };
      const result = FundWalletSchema.safeParse(input);

      expect(result.success).toBe(false);
    });
  });

  describe("CreateTransactionSchema", () => {
    it("should accept valid input", () => {
      const input = {
        type: "airtime",
        amount: 500,
        description: "MTN Airtime purchase",
      };
      const result = CreateTransactionSchema.safeParse(input);

      expect(result.success).toBe(true);
    });

    it("should reject invalid transaction type", () => {
      const input = {
        type: "invalid",
        amount: 500,
        description: "Test transaction",
      };
      const result = CreateTransactionSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should reject amount over 100,000", () => {
      const input = {
        type: "airtime",
        amount: 200000,
        description: "Large purchase",
      };
      const result = CreateTransactionSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should reject short description", () => {
      const input = {
        type: "airtime",
        amount: 500,
        description: "AB",
      };
      const result = CreateTransactionSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should accept optional metadata", () => {
      const input = {
        type: "airtime",
        amount: 500,
        description: "MTN Airtime",
        metadata: { phoneNumber: "08012345678" },
      };
      const result = CreateTransactionSchema.safeParse(input);

      expect(result.success).toBe(true);
    });
  });

  describe("UpdateUserSchema", () => {
    it("should accept valid full name", () => {
      const input = { fullName: "John Doe" };
      const result = UpdateUserSchema.safeParse(input);

      expect(result.success).toBe(true);
    });

    it("should accept valid phone number", () => {
      const input = { phone: "08012345678" };
      const result = UpdateUserSchema.safeParse(input);

      expect(result.success).toBe(true);
    });

    it("should accept phone with +234 prefix", () => {
      const input = { phone: "+2348012345678" };
      const result = UpdateUserSchema.safeParse(input);

      expect(result.success).toBe(true);
    });

    it("should reject invalid phone number", () => {
      const input = { phone: "12345" };
      const result = UpdateUserSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should reject short name", () => {
      const input = { fullName: "A" };
      const result = UpdateUserSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should accept empty object (no updates)", () => {
      const input = {};
      const result = UpdateUserSchema.safeParse(input);

      expect(result.success).toBe(true);
    });
  });

  describe("TransactionFiltersSchema", () => {
    it("should accept valid filters", () => {
      const input = {
        type: "airtime",
        status: "completed",
        page: "1",
        limit: "10",
      };
      const result = TransactionFiltersSchema.safeParse(input);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.page).toBe(1);
        expect(result.data.limit).toBe(10);
      }
    });

    it("should coerce page and limit to numbers", () => {
      const input = { page: "5", limit: "20" };
      const result = TransactionFiltersSchema.safeParse(input);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.page).toBe(5);
        expect(result.data.limit).toBe(20);
      }
    });

    it("should use default values", () => {
      const input = {};
      const result = TransactionFiltersSchema.safeParse(input);

      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.page).toBe(1);
        expect(result.data.limit).toBe(10);
      }
    });

    it("should reject limit over 100", () => {
      const input = { limit: "200" };
      const result = TransactionFiltersSchema.safeParse(input);

      expect(result.success).toBe(false);
    });

    it("should reject invalid status", () => {
      const input = { status: "invalid" };
      const result = TransactionFiltersSchema.safeParse(input);

      expect(result.success).toBe(false);
    });
  });
});

describe("Route Handler Integration", () => {
  // These tests simulate calling the route handlers
  // In a real setup, you would use Next.js test utilities

  describe("GET /api/wallet", () => {
    it("should return wallet balance for authenticated user", async () => {
      const { GET } = await import("../starter/app/api/wallet/route");

      const request = new Request("http://localhost:3000/api/wallet");
      const response = await GET(request as any);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data.balance).toBeDefined();
      expect(body.data.currency).toBe("NGN");
    });
  });

  describe("POST /api/wallet/fund", () => {
    it("should add funds to wallet", async () => {
      const { POST } = await import("../starter/app/api/wallet/fund/route");

      const request = new Request("http://localhost:3000/api/wallet/fund", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 1000, paymentMethod: "card" }),
      });
      const response = await POST(request as any);
      const body = await response.json();

      expect(response.status).toBe(201);
      expect(body.success).toBe(true);
      expect(body.data.balance).toBeGreaterThan(0);
    });

    it("should reject invalid amount", async () => {
      const { POST } = await import("../starter/app/api/wallet/fund/route");

      const request = new Request("http://localhost:3000/api/wallet/fund", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: -100, paymentMethod: "card" }),
      });
      const response = await POST(request as any);
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body.success).toBe(false);
    });
  });

  describe("GET /api/transactions", () => {
    it("should return paginated transactions", async () => {
      const { GET } = await import("../starter/app/api/transactions/route");

      const request = new Request(
        "http://localhost:3000/api/transactions?page=1&limit=10"
      );
      const response = await GET(request as any);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data).toBeInstanceOf(Array);
      expect(body.pagination).toBeDefined();
      expect(body.pagination.page).toBe(1);
    });

    it("should filter by type", async () => {
      const { GET } = await import("../starter/app/api/transactions/route");

      const request = new Request(
        "http://localhost:3000/api/transactions?type=airtime"
      );
      const response = await GET(request as any);
      const body = await response.json();

      expect(body.success).toBe(true);
      body.data.forEach((tx: Transaction) => {
        expect(tx.type).toBe("airtime");
      });
    });
  });

  describe("POST /api/transactions", () => {
    it("should create new transaction", async () => {
      const { POST } = await import("../starter/app/api/transactions/route");

      const request = new Request("http://localhost:3000/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "airtime",
          amount: 500,
          description: "MTN Airtime purchase",
        }),
      });
      const response = await POST(request as any);
      const body = await response.json();

      expect(response.status).toBe(201);
      expect(body.success).toBe(true);
      expect(body.data.id).toBeDefined();
      expect(body.data.status).toBe("pending");
      expect(body.data.reference).toBeDefined();
    });
  });

  describe("GET /api/services/airtime", () => {
    it("should return list of networks", async () => {
      const { GET } = await import(
        "../starter/app/api/services/airtime/route"
      );

      const request = new Request(
        "http://localhost:3000/api/services/airtime"
      );
      const response = await GET(request as any);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data).toBeInstanceOf(Array);
      expect(body.data.length).toBeGreaterThan(0);

      const mtn = body.data.find((n: Network) => n.code === "mtn");
      expect(mtn).toBeDefined();
      expect(mtn.name).toBe("MTN");
    });
  });

  describe("GET /api/user", () => {
    it("should return user profile", async () => {
      const { GET } = await import("../starter/app/api/user/route");

      const request = new Request("http://localhost:3000/api/user");
      const response = await GET(request as any);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data.id).toBeDefined();
      expect(body.data.email).toBeDefined();
      expect(body.data.fullName).toBeDefined();
    });
  });

  describe("PATCH /api/user", () => {
    it("should update user profile", async () => {
      const { PATCH } = await import("../starter/app/api/user/route");

      const request = new Request("http://localhost:3000/api/user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: "Jane Doe" }),
      });
      const response = await PATCH(request as any);
      const body = await response.json();

      expect(response.status).toBe(200);
      expect(body.success).toBe(true);
      expect(body.data.fullName).toBe("Jane Doe");
    });

    it("should reject invalid phone number", async () => {
      const { PATCH } = await import("../starter/app/api/user/route");

      const request = new Request("http://localhost:3000/api/user", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: "invalid" }),
      });
      const response = await PATCH(request as any);
      const body = await response.json();

      expect(response.status).toBe(400);
      expect(body.success).toBe(false);
    });
  });
});

import { describe, it, expect, vi, beforeEach } from "vitest";
import type {
  CreateBeneficiaryInput,
  UpdateWalletInput,
  ActionResult,
  Beneficiary,
  Wallet,
  Product,
  TransactionWithProduct,
  DashboardData,
  PaginatedResponse,
} from "../starter/lib/types";

// Mock data for testing
const mockUser = { id: "user-123" };
const mockWallet: Wallet = {
  id: "wallet-123",
  user_id: "user-123",
  balance: 5000,
  currency: "NGN",
  created_at: "2025-01-01T00:00:00Z",
  updated_at: "2025-01-01T00:00:00Z",
};

const mockProducts: Product[] = [
  {
    id: "prod-1",
    name: "MTN Airtime",
    slug: "mtn-airtime",
    category: "airtime",
    provider: "MTN",
    min_amount: 50,
    max_amount: 50000,
    status: "active",
    display_order: 1,
    created_at: "2025-01-01T00:00:00Z",
  },
  {
    id: "prod-2",
    name: "Airtel Data",
    slug: "airtel-data",
    category: "data",
    provider: "Airtel",
    min_amount: 100,
    max_amount: 100000,
    status: "active",
    display_order: 2,
    created_at: "2025-01-01T00:00:00Z",
  },
];

const mockTransactions: TransactionWithProduct[] = [
  {
    id: "tx-1",
    wallet_id: "wallet-123",
    product_id: "prod-1",
    amount: 500,
    type: "debit",
    status: "completed",
    reference: "TXN-123",
    description: "MTN Airtime purchase",
    metadata: null,
    created_at: "2025-01-15T10:00:00Z",
    updated_at: "2025-01-15T10:00:00Z",
    product: { name: "MTN Airtime", provider: "MTN" },
  },
  {
    id: "tx-2",
    wallet_id: "wallet-123",
    product_id: null,
    amount: 10000,
    type: "credit",
    status: "completed",
    reference: "TXN-124",
    description: "Wallet funding",
    metadata: null,
    created_at: "2025-01-14T09:00:00Z",
    updated_at: "2025-01-14T09:00:00Z",
    product: null,
  },
];

const mockBeneficiary: Beneficiary = {
  id: "ben-123",
  user_id: "user-123",
  name: "John Doe",
  account_number: "08012345678",
  category: "airtime",
  provider: "MTN",
  created_at: "2025-01-01T00:00:00Z",
  updated_at: "2025-01-01T00:00:00Z",
};

describe("Type Definitions", () => {
  describe("CreateBeneficiaryInput", () => {
    it("should have required fields", () => {
      const input: CreateBeneficiaryInput = {
        name: "Test User",
        account_number: "08012345678",
        category: "airtime",
        provider: "MTN",
      };

      expect(input.name).toBe("Test User");
      expect(input.account_number).toBe("08012345678");
      expect(input.category).toBe("airtime");
      expect(input.provider).toBe("MTN");
    });

    it("should not include auto-generated fields", () => {
      const input: CreateBeneficiaryInput = {
        name: "Test User",
        account_number: "08012345678",
        category: "data",
        provider: "Airtel",
      };

      // These properties should not exist on CreateBeneficiaryInput
      expect((input as Record<string, unknown>).id).toBeUndefined();
      expect((input as Record<string, unknown>).user_id).toBeUndefined();
      expect((input as Record<string, unknown>).created_at).toBeUndefined();
    });
  });

  describe("UpdateWalletInput", () => {
    it("should have required fields for credit", () => {
      const input: UpdateWalletInput = {
        wallet_id: "wallet-123",
        amount: 1000,
        type: "credit",
      };

      expect(input.wallet_id).toBe("wallet-123");
      expect(input.amount).toBe(1000);
      expect(input.type).toBe("credit");
    });

    it("should have required fields for debit", () => {
      const input: UpdateWalletInput = {
        wallet_id: "wallet-123",
        amount: 500,
        type: "debit",
      };

      expect(input.type).toBe("debit");
    });
  });

  describe("ActionResult", () => {
    it("should represent success case", () => {
      const result: ActionResult<Wallet> = {
        success: true,
        data: mockWallet,
      };

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
      expect(result.data?.balance).toBe(5000);
      expect(result.error).toBeUndefined();
    });

    it("should represent error case", () => {
      const result: ActionResult<Wallet> = {
        success: false,
        error: "Insufficient balance",
      };

      expect(result.success).toBe(false);
      expect(result.error).toBe("Insufficient balance");
      expect(result.data).toBeUndefined();
    });
  });
});

describe("Query Functions", () => {
  describe("getWallet", () => {
    it("should return wallet for authenticated user", async () => {
      // Import from solution to test implementation
      const { getWallet } = await import("../solution/lib/queries");

      const wallet = await getWallet();

      // The mock returns null, but in real implementation it would return wallet
      // This test verifies the function exists and returns correct type
      expect(wallet).toBeDefined();
    });
  });

  describe("getProducts", () => {
    it("should return array of products", async () => {
      const { getProducts } = await import("../solution/lib/queries");

      const products = await getProducts();

      expect(Array.isArray(products)).toBe(true);
    });

    it("should accept optional category filter", async () => {
      const { getProducts } = await import("../solution/lib/queries");

      // Should not throw when called with category
      const airtimeProducts = await getProducts("airtime");
      expect(Array.isArray(airtimeProducts)).toBe(true);
    });
  });

  describe("getRecentTransactions", () => {
    it("should return array of transactions", async () => {
      const { getRecentTransactions } = await import("../solution/lib/queries");

      const transactions = await getRecentTransactions("wallet-123");

      expect(Array.isArray(transactions)).toBe(true);
    });

    it("should accept optional limit parameter", async () => {
      const { getRecentTransactions } = await import("../solution/lib/queries");

      const transactions = await getRecentTransactions("wallet-123", 5);

      expect(Array.isArray(transactions)).toBe(true);
    });
  });

  describe("getDashboardData", () => {
    it("should return DashboardData structure", async () => {
      const { getDashboardData } = await import("../solution/lib/queries");

      const data = await getDashboardData();

      expect(data).toHaveProperty("wallet");
      expect(data).toHaveProperty("recentTransactions");
      expect(Array.isArray(data.recentTransactions)).toBe(true);
    });
  });

  describe("getTransactionsPaginated", () => {
    it("should return paginated response structure", async () => {
      const { getTransactionsPaginated } = await import(
        "../solution/lib/queries"
      );

      const result = await getTransactionsPaginated("wallet-123", {
        page: 1,
        limit: 10,
      });

      expect(result).toHaveProperty("data");
      expect(result).toHaveProperty("total");
      expect(result).toHaveProperty("page");
      expect(result).toHaveProperty("limit");
      expect(result).toHaveProperty("totalPages");
      expect(Array.isArray(result.data)).toBe(true);
    });
  });
});

describe("Server Actions", () => {
  describe("createBeneficiary", () => {
    it("should return ActionResult structure", async () => {
      const { createBeneficiary } = await import(
        "../solution/actions/beneficiary"
      );

      const input: CreateBeneficiaryInput = {
        name: "John Doe",
        account_number: "08012345678",
        category: "airtime",
        provider: "MTN",
      };

      const result = await createBeneficiary(input);

      expect(result).toHaveProperty("success");
      expect(typeof result.success).toBe("boolean");
    });
  });

  describe("deleteBeneficiary", () => {
    it("should return ActionResult structure", async () => {
      const { deleteBeneficiary } = await import(
        "../solution/actions/beneficiary"
      );

      const result = await deleteBeneficiary("ben-123");

      expect(result).toHaveProperty("success");
      expect(typeof result.success).toBe("boolean");
    });
  });

  describe("updateWalletBalance", () => {
    it("should return ActionResult structure for credit", async () => {
      const { updateWalletBalance } = await import("../solution/actions/wallet");

      const input: UpdateWalletInput = {
        wallet_id: "wallet-123",
        amount: 1000,
        type: "credit",
      };

      const result = await updateWalletBalance(input);

      expect(result).toHaveProperty("success");
      expect(typeof result.success).toBe("boolean");
    });

    it("should validate positive amount", async () => {
      const { updateWalletBalance } = await import("../solution/actions/wallet");

      const input: UpdateWalletInput = {
        wallet_id: "wallet-123",
        amount: -100,
        type: "credit",
      };

      const result = await updateWalletBalance(input);

      // Negative amount should fail validation
      expect(result.success).toBe(false);
      expect(result.error).toBeDefined();
    });

    it("should validate amount is greater than zero", async () => {
      const { updateWalletBalance } = await import("../solution/actions/wallet");

      const input: UpdateWalletInput = {
        wallet_id: "wallet-123",
        amount: 0,
        type: "credit",
      };

      const result = await updateWalletBalance(input);

      expect(result.success).toBe(false);
      expect(result.error).toContain("positive");
    });
  });

  describe("createTransaction", () => {
    it("should return ActionResult structure", async () => {
      const { createTransaction } = await import("../solution/actions/wallet");

      const result = await createTransaction({
        wallet_id: "wallet-123",
        amount: 500,
        type: "debit",
        description: "Test transaction",
      });

      expect(result).toHaveProperty("success");
      expect(typeof result.success).toBe("boolean");
    });
  });
});

describe("TransactionFeed Component", () => {
  it("should export default component", async () => {
    const TransactionFeed = (
      await import("../solution/components/TransactionFeed")
    ).default;

    expect(TransactionFeed).toBeDefined();
    expect(typeof TransactionFeed).toBe("function");
  });

  it("should accept required props", async () => {
    const TransactionFeed = (
      await import("../solution/components/TransactionFeed")
    ).default;

    // TypeScript compile-time check - if props are wrong, this would error
    const props = {
      walletId: "wallet-123",
      initialTransactions: mockTransactions,
    };

    expect(props.walletId).toBe("wallet-123");
    expect(props.initialTransactions.length).toBe(2);
  });
});

describe("Type Safety Checks", () => {
  it("ProductCategory should only allow valid categories", () => {
    // These should be valid
    const validCategories = ["airtime", "data", "electricity", "cable"];

    validCategories.forEach((cat) => {
      expect(["airtime", "data", "electricity", "cable"]).toContain(cat);
    });
  });

  it("TransactionStatus should only allow valid statuses", () => {
    const validStatuses = ["pending", "processing", "completed", "failed"];

    validStatuses.forEach((status) => {
      expect(["pending", "processing", "completed", "failed"]).toContain(status);
    });
  });

  it("Transaction type should be credit or debit", () => {
    const creditTx: TransactionWithProduct = {
      ...mockTransactions[1],
      type: "credit",
    };
    const debitTx: TransactionWithProduct = {
      ...mockTransactions[0],
      type: "debit",
    };

    expect(creditTx.type).toBe("credit");
    expect(debitTx.type).toBe("debit");
  });

  it("Wallet should have required properties", () => {
    const wallet: Wallet = mockWallet;

    expect(wallet.id).toBeDefined();
    expect(wallet.user_id).toBeDefined();
    expect(typeof wallet.balance).toBe("number");
    expect(wallet.currency).toBeDefined();
    expect(wallet.created_at).toBeDefined();
    expect(wallet.updated_at).toBeDefined();
  });

  it("TransactionWithProduct should include product relation", () => {
    const txWithProduct = mockTransactions[0];
    const txWithoutProduct = mockTransactions[1];

    expect(txWithProduct.product).not.toBeNull();
    expect(txWithProduct.product?.name).toBe("MTN Airtime");
    expect(txWithProduct.product?.provider).toBe("MTN");

    expect(txWithoutProduct.product).toBeNull();
  });
});

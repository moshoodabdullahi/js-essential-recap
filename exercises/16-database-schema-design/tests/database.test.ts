import { describe, it, expect } from "vitest";
import {
  isProductCategory,
  isProductStatus,
  isTransactionType,
  isTransactionStatus,
  isCurrency,
  type ProductCategory,
  type ProductStatus,
  type TransactionType,
  type TransactionStatus,
  type Currency,
  type KycLevel,
  type User,
  type Wallet,
  type Product,
  type Transaction,
  type Beneficiary,
  type NotificationPreferences,
  type CreateUserInput,
  type UpdateUserInput,
  type CreateTransactionInput,
  type TransactionWithProduct,
  type UserWithWallet,
} from "../starter/types/database";

describe("Database Types", () => {
  describe("ProductCategory", () => {
    it("should accept valid product categories", () => {
      const validCategories: ProductCategory[] = [
        "airtime",
        "data",
        "electricity",
        "cable",
        "internet",
        "education",
        "betting",
        "other",
      ];
      validCategories.forEach((category) => {
        expect(isProductCategory(category)).toBe(true);
      });
    });

    it("should reject invalid product categories", () => {
      expect(isProductCategory("invalid")).toBe(false);
      expect(isProductCategory("phone")).toBe(false);
      expect(isProductCategory("")).toBe(false);
    });
  });

  describe("ProductStatus", () => {
    it("should accept valid product statuses", () => {
      const validStatuses: ProductStatus[] = [
        "active",
        "inactive",
        "coming_soon",
      ];
      validStatuses.forEach((status) => {
        expect(isProductStatus(status)).toBe(true);
      });
    });

    it("should reject invalid product statuses", () => {
      expect(isProductStatus("disabled")).toBe(false);
      expect(isProductStatus("pending")).toBe(false);
      expect(isProductStatus("")).toBe(false);
    });
  });

  describe("TransactionType", () => {
    it("should accept valid transaction types", () => {
      const validTypes: TransactionType[] = [
        "credit",
        "debit",
        "transfer",
        "reversal",
      ];
      validTypes.forEach((type) => {
        expect(isTransactionType(type)).toBe(true);
      });
    });

    it("should reject invalid transaction types", () => {
      expect(isTransactionType("payment")).toBe(false);
      expect(isTransactionType("refund")).toBe(false);
      expect(isTransactionType("")).toBe(false);
    });
  });

  describe("TransactionStatus", () => {
    it("should accept valid transaction statuses", () => {
      const validStatuses: TransactionStatus[] = [
        "pending",
        "processing",
        "completed",
        "failed",
        "reversed",
      ];
      validStatuses.forEach((status) => {
        expect(isTransactionStatus(status)).toBe(true);
      });
    });

    it("should reject invalid transaction statuses", () => {
      expect(isTransactionStatus("success")).toBe(false);
      expect(isTransactionStatus("cancelled")).toBe(false);
      expect(isTransactionStatus("")).toBe(false);
    });
  });

  describe("Currency", () => {
    it("should accept valid currencies", () => {
      const validCurrencies: Currency[] = ["NGN", "USD", "GBP"];
      validCurrencies.forEach((currency) => {
        expect(isCurrency(currency)).toBe(true);
      });
    });

    it("should reject invalid currencies", () => {
      expect(isCurrency("EUR")).toBe(false);
      expect(isCurrency("naira")).toBe(false);
      expect(isCurrency("")).toBe(false);
    });
  });

  describe("User Interface", () => {
    it("should have correct required properties", () => {
      const user: User = {
        id: "123e4567-e89b-12d3-a456-426614174000",
        auth_id: "auth-123",
        email: "user@example.com",
        phone: null,
        full_name: "John Doe",
        avatar_url: null,
        is_verified: true,
        is_active: true,
        verification_token: null,
        bvn: null,
        bvn_verified: null,
        kyc_level: 0,
        notification_preferences: {
          email: true,
          push: true,
          sms: true,
        },
        last_login_at: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
        deleted_at: null,
      };

      expect(user.id).toBe("123e4567-e89b-12d3-a456-426614174000");
      expect(user.email).toBe("user@example.com");
      expect(user.is_active).toBe(true);
    });

    it("should allow optional properties to be set", () => {
      const user: User = {
        id: "123",
        auth_id: "auth-123",
        email: "user@example.com",
        phone: "+2348012345678",
        full_name: "John Doe",
        avatar_url: "https://example.com/avatar.jpg",
        is_verified: true,
        is_active: true,
        verification_token: "token-123",
        bvn: "12345678901",
        bvn_verified: true,
        kyc_level: 2,
        notification_preferences: {
          email: true,
          push: false,
          sms: true,
        },
        last_login_at: "2025-01-15T10:00:00Z",
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-15T10:00:00Z",
        deleted_at: null,
      };

      expect(user.phone).toBe("+2348012345678");
      expect(user.bvn).toBe("12345678901");
      expect(user.kyc_level).toBe(2);
    });

    it("should validate KycLevel union type", () => {
      const kycLevels: KycLevel[] = [0, 1, 2];
      kycLevels.forEach((level) => {
        expect([0, 1, 2]).toContain(level);
      });
    });
  });

  describe("Wallet Interface", () => {
    it("should have correct required properties", () => {
      const wallet: Wallet = {
        id: "wallet-123",
        user_id: "user-123",
        balance: 5000.0,
        currency: "NGN",
        daily_limit: 100000.0,
        transaction_limit: 50000.0,
        is_active: true,
        is_frozen: false,
        frozen_reason: null,
        pin_hash: null,
        pin_attempts: 0,
        pin_locked_until: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
      };

      expect(wallet.balance).toBe(5000.0);
      expect(wallet.currency).toBe("NGN");
      expect(wallet.is_active).toBe(true);
    });

    it("should support different currencies", () => {
      const currencies: Currency[] = ["NGN", "USD", "GBP"];
      currencies.forEach((currency) => {
        const wallet: Wallet = {
          id: "wallet-123",
          user_id: "user-123",
          balance: 1000.0,
          currency,
          daily_limit: 100000.0,
          transaction_limit: 50000.0,
          is_active: true,
          is_frozen: false,
          frozen_reason: null,
          pin_hash: null,
          pin_attempts: 0,
          pin_locked_until: null,
          created_at: "2025-01-01T00:00:00Z",
          updated_at: "2025-01-01T00:00:00Z",
        };
        expect(wallet.currency).toBe(currency);
      });
    });
  });

  describe("Product Interface", () => {
    it("should have correct required properties", () => {
      const product: Product = {
        id: "product-123",
        name: "MTN Airtime",
        slug: "mtn-airtime",
        description: null,
        category: "airtime",
        provider: "MTN",
        provider_code: null,
        min_amount: 50,
        max_amount: 50000,
        fixed_amounts: null,
        commission_rate: 0.025,
        icon_url: null,
        color: "#FFCC00",
        display_order: 1,
        status: "active",
        is_featured: true,
        required_fields: ["phone"],
        metadata: {},
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
      };

      expect(product.name).toBe("MTN Airtime");
      expect(product.category).toBe("airtime");
      expect(product.status).toBe("active");
    });

    it("should support fixed amounts array", () => {
      const product: Product = {
        id: "product-123",
        name: "MTN Data",
        slug: "mtn-data",
        description: "Data bundles",
        category: "data",
        provider: "MTN",
        provider_code: "MTN_DATA",
        min_amount: 100,
        max_amount: 10000,
        fixed_amounts: [100, 200, 500, 1000, 2000, 5000],
        commission_rate: 0.03,
        icon_url: "/icons/mtn.png",
        color: "#FFCC00",
        display_order: 2,
        status: "active",
        is_featured: false,
        required_fields: ["phone"],
        metadata: { plans: ["1GB", "2GB", "5GB"] },
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
      };

      expect(product.fixed_amounts).toEqual([100, 200, 500, 1000, 2000, 5000]);
      expect(product.metadata).toHaveProperty("plans");
    });
  });

  describe("Transaction Interface", () => {
    it("should have correct required properties", () => {
      const transaction: Transaction = {
        id: "txn-123",
        reference: "TXN20250101ABC12345",
        wallet_id: "wallet-123",
        user_id: "user-123",
        type: "debit",
        status: "completed",
        amount: 500.0,
        fee: 0,
        total_amount: 500.0,
        balance_before: 5000.0,
        balance_after: 4500.0,
        description: null,
        narration: null,
        product_id: null,
        beneficiary_id: null,
        provider_reference: null,
        provider_response: null,
        bill_account: null,
        bill_data: null,
        metadata: {},
        ip_address: null,
        user_agent: null,
        created_at: "2025-01-01T12:00:00Z",
        updated_at: "2025-01-01T12:00:00Z",
        completed_at: "2025-01-01T12:00:05Z",
      };

      expect(transaction.reference).toBe("TXN20250101ABC12345");
      expect(transaction.amount).toBe(500.0);
      expect(transaction.balance_after).toBe(4500.0);
    });

    it("should track balance correctly", () => {
      const transaction: Transaction = {
        id: "txn-123",
        reference: "TXN20250101XYZ",
        wallet_id: "wallet-123",
        user_id: "user-123",
        type: "credit",
        status: "completed",
        amount: 1000.0,
        fee: 10.0,
        total_amount: 1010.0,
        balance_before: 5000.0,
        balance_after: 6000.0, // balance_before + amount
        description: "Wallet funding",
        narration: "Card payment",
        product_id: null,
        beneficiary_id: null,
        provider_reference: "PAY_12345",
        provider_response: { gateway: "paystack", status: "success" },
        bill_account: null,
        bill_data: null,
        metadata: {},
        ip_address: "192.168.1.1",
        user_agent: "Mozilla/5.0",
        created_at: "2025-01-01T12:00:00Z",
        updated_at: "2025-01-01T12:00:00Z",
        completed_at: "2025-01-01T12:00:05Z",
      };

      expect(transaction.balance_after).toBe(
        transaction.balance_before + transaction.amount
      );
    });
  });

  describe("Beneficiary Interface", () => {
    it("should have correct required properties", () => {
      const beneficiary: Beneficiary = {
        id: "ben-123",
        user_id: "user-123",
        name: "My MTN Line",
        account_number: "08012345678",
        product_id: null,
        category: "airtime",
        provider: "MTN",
        is_favorite: true,
        usage_count: 15,
        last_used_at: "2025-01-15T10:00:00Z",
        metadata: {},
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-15T10:00:00Z",
      };

      expect(beneficiary.name).toBe("My MTN Line");
      expect(beneficiary.account_number).toBe("08012345678");
      expect(beneficiary.is_favorite).toBe(true);
    });
  });

  describe("Utility Types", () => {
    it("CreateUserInput should exclude auto-generated fields", () => {
      const input: CreateUserInput = {
        auth_id: "auth-123",
        email: "new@example.com",
        phone: null,
        full_name: "New User",
        avatar_url: null,
        is_verified: false,
        is_active: true,
        verification_token: null,
        bvn: null,
        bvn_verified: null,
        kyc_level: 0,
        notification_preferences: {
          email: true,
          push: true,
          sms: true,
        },
      };

      expect(input.email).toBe("new@example.com");
      // @ts-expect-error - id should not be in CreateUserInput
      expect(input.id).toBeUndefined();
    });

    it("UpdateUserInput should make all fields optional", () => {
      const partialUpdate: UpdateUserInput = {
        full_name: "Updated Name",
      };

      const fullUpdate: UpdateUserInput = {
        full_name: "Updated Name",
        phone: "+2348012345678",
        is_verified: true,
      };

      expect(partialUpdate.full_name).toBe("Updated Name");
      expect(fullUpdate.is_verified).toBe(true);
    });

    it("CreateTransactionInput should only include required fields", () => {
      const input: CreateTransactionInput = {
        wallet_id: "wallet-123",
        type: "debit",
        amount: 500,
        product_id: "product-123",
        bill_account: "08012345678",
      };

      expect(input.wallet_id).toBe("wallet-123");
      expect(input.type).toBe("debit");
      expect(input.amount).toBe(500);
    });

    it("TransactionWithProduct should include product relation", () => {
      const txWithProduct: TransactionWithProduct = {
        id: "txn-123",
        reference: "TXN123",
        wallet_id: "wallet-123",
        user_id: "user-123",
        type: "debit",
        status: "completed",
        amount: 500,
        fee: 0,
        total_amount: 500,
        balance_before: 1000,
        balance_after: 500,
        description: null,
        narration: null,
        product_id: "product-123",
        beneficiary_id: null,
        provider_reference: null,
        provider_response: null,
        bill_account: "08012345678",
        bill_data: null,
        metadata: {},
        ip_address: null,
        user_agent: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
        completed_at: null,
        product: {
          id: "product-123",
          name: "MTN Airtime",
          slug: "mtn-airtime",
          description: null,
          category: "airtime",
          provider: "MTN",
          provider_code: null,
          min_amount: 50,
          max_amount: 50000,
          fixed_amounts: null,
          commission_rate: 0.025,
          icon_url: null,
          color: "#FFCC00",
          display_order: 1,
          status: "active",
          is_featured: true,
          required_fields: ["phone"],
          metadata: {},
          created_at: "2025-01-01T00:00:00Z",
          updated_at: "2025-01-01T00:00:00Z",
        },
      };

      expect(txWithProduct.product?.name).toBe("MTN Airtime");
      expect(txWithProduct.product?.category).toBe("airtime");
    });

    it("UserWithWallet should include wallet relation", () => {
      const userWithWallet: UserWithWallet = {
        id: "user-123",
        auth_id: "auth-123",
        email: "user@example.com",
        phone: null,
        full_name: "John Doe",
        avatar_url: null,
        is_verified: true,
        is_active: true,
        verification_token: null,
        bvn: null,
        bvn_verified: null,
        kyc_level: 1,
        notification_preferences: {
          email: true,
          push: true,
          sms: true,
        },
        last_login_at: null,
        created_at: "2025-01-01T00:00:00Z",
        updated_at: "2025-01-01T00:00:00Z",
        deleted_at: null,
        wallet: {
          id: "wallet-123",
          user_id: "user-123",
          balance: 5000.0,
          currency: "NGN",
          daily_limit: 100000.0,
          transaction_limit: 50000.0,
          is_active: true,
          is_frozen: false,
          frozen_reason: null,
          pin_hash: null,
          pin_attempts: 0,
          pin_locked_until: null,
          created_at: "2025-01-01T00:00:00Z",
          updated_at: "2025-01-01T00:00:00Z",
        },
      };

      expect(userWithWallet.wallet?.balance).toBe(5000.0);
      expect(userWithWallet.wallet?.currency).toBe("NGN");
    });
  });
});

import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock server-only
vi.mock("server-only", () => ({}));

// Mock the client module
vi.mock("../starter/lib/rizpay/client", () => ({
  rizpayRequest: vi.fn(),
  generateReference: vi.fn(() => "1736234400A1B2C3"),
}));

import { rizpayRequest, generateReference } from "../starter/lib/rizpay/client";
import {
  purchaseAirtime,
  purchaseData,
  purchaseElectricity,
  purchaseCable,
  getPurchaseStatus,
} from "../starter/lib/rizpay/purchase";

const mockRizpayRequest = vi.mocked(rizpayRequest);
const mockGenerateReference = vi.mocked(generateReference);

describe("RizPay Purchase API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGenerateReference.mockReturnValue("1736234400A1B2C3");
  });

  describe("purchaseAirtime", () => {
    const mockPurchaseResponse = {
      id: "txn_abc123",
      external_reference: "1736234400A1B2C3",
      product_id: "prd_mtn_airtime",
      amount: "500.00",
      fee: "0.00",
      total: "500.00",
      status: "pending",
      phone_number: "08012345678",
      created_at: "2024-01-15T10:30:00Z",
    };

    it("should make POST request to /purchases", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      await purchaseAirtime("prd_mtn_airtime", "08012345678", "500");

      expect(mockRizpayRequest).toHaveBeenCalledWith("/purchases", {
        method: "POST",
        body: expect.any(String),
      });
    });

    it("should include correct body parameters", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      await purchaseAirtime("prd_mtn_airtime", "08012345678", "500");

      const callArgs = mockRizpayRequest.mock.calls[0];
      const body = JSON.parse(callArgs[1]?.body as string);

      expect(body).toEqual({
        product_id: "prd_mtn_airtime",
        phone_number: "08012345678",
        amount: "500",
        external_reference: "1736234400A1B2C3",
      });
    });

    it("should return purchase response", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      const result = await purchaseAirtime(
        "prd_mtn_airtime",
        "08012345678",
        "500"
      );

      expect(result).toEqual(mockPurchaseResponse);
    });
  });

  describe("purchaseData", () => {
    const mockPurchaseResponse = {
      id: "txn_def456",
      external_reference: "1736234400A1B2C3",
      product_id: "prd_mtn_1gb_monthly",
      amount: "500.00",
      fee: "0.00",
      total: "500.00",
      status: "pending",
      phone_number: "08012345678",
      created_at: "2024-01-15T10:30:00Z",
    };

    it("should NOT include amount in body (determined by plan)", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      await purchaseData("prd_mtn_1gb_monthly", "08012345678");

      const callArgs = mockRizpayRequest.mock.calls[0];
      const body = JSON.parse(callArgs[1]?.body as string);

      expect(body).toEqual({
        product_id: "prd_mtn_1gb_monthly",
        phone_number: "08012345678",
        external_reference: "1736234400A1B2C3",
      });
      expect(body.amount).toBeUndefined();
    });
  });

  describe("purchaseElectricity", () => {
    const mockPurchaseResponse = {
      id: "txn_ghi789",
      external_reference: "1736234400A1B2C3",
      product_id: "prd_ikedc_prepaid",
      amount: "5000.00",
      fee: "100.00",
      total: "5100.00",
      status: "successful",
      meter_number: "12345678901",
      phone_number: "08012345678",
      token: "1234-5678-9012-3456-7890",
      units: "45.5",
      created_at: "2024-01-15T10:30:00Z",
      completed_at: "2024-01-15T10:30:05Z",
    };

    it("should include meter_number, amount, and phone_number", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      await purchaseElectricity(
        "prd_ikedc_prepaid",
        "12345678901",
        "5000",
        "08012345678"
      );

      const callArgs = mockRizpayRequest.mock.calls[0];
      const body = JSON.parse(callArgs[1]?.body as string);

      expect(body).toEqual({
        product_id: "prd_ikedc_prepaid",
        meter_number: "12345678901",
        amount: "5000",
        phone_number: "08012345678",
        external_reference: "1736234400A1B2C3",
      });
    });

    it("should return token for prepaid electricity", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      const result = await purchaseElectricity(
        "prd_ikedc_prepaid",
        "12345678901",
        "5000",
        "08012345678"
      );

      expect(result.token).toBe("1234-5678-9012-3456-7890");
      expect(result.units).toBe("45.5");
    });
  });

  describe("purchaseCable", () => {
    const mockPurchaseResponse = {
      id: "txn_jkl012",
      external_reference: "1736234400A1B2C3",
      product_id: "prd_dstv_compact",
      amount: "10500.00",
      fee: "100.00",
      total: "10600.00",
      status: "successful",
      smart_number: "7012345678",
      phone_number: "08012345678",
      new_package: "Compact",
      new_due_date: "2024-02-15",
      created_at: "2024-01-15T10:30:00Z",
      completed_at: "2024-01-15T10:30:05Z",
    };

    it("should include smart_number and phone_number (no amount)", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      await purchaseCable("prd_dstv_compact", "7012345678", "08012345678");

      const callArgs = mockRizpayRequest.mock.calls[0];
      const body = JSON.parse(callArgs[1]?.body as string);

      expect(body).toEqual({
        product_id: "prd_dstv_compact",
        smart_number: "7012345678",
        phone_number: "08012345678",
        external_reference: "1736234400A1B2C3",
      });
      expect(body.amount).toBeUndefined();
    });

    it("should return new_package and new_due_date", async () => {
      mockRizpayRequest.mockResolvedValue(mockPurchaseResponse);

      const result = await purchaseCable(
        "prd_dstv_compact",
        "7012345678",
        "08012345678"
      );

      expect(result.new_package).toBe("Compact");
      expect(result.new_due_date).toBe("2024-02-15");
    });
  });

  describe("getPurchaseStatus", () => {
    it("should make GET request to /purchases/{id}", async () => {
      const mockResponse = {
        id: "txn_abc123",
        status: "successful",
        external_reference: "1736234400A1B2C3",
      };
      mockRizpayRequest.mockResolvedValue(mockResponse);

      const result = await getPurchaseStatus("txn_abc123");

      expect(mockRizpayRequest).toHaveBeenCalledWith("/purchases/txn_abc123");
      expect(result.status).toBe("successful");
    });
  });
});

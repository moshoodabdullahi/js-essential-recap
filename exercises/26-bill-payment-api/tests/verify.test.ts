import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock server-only
vi.mock("server-only", () => ({}));

// Mock the client module
vi.mock("../starter/lib/rizpay/client", () => ({
  rizpayRequest: vi.fn(),
}));

import { rizpayRequest } from "../starter/lib/rizpay/client";
import { verifyMeter, verifySmartCard } from "../starter/lib/rizpay/verify";

const mockRizpayRequest = vi.mocked(rizpayRequest);

describe("RizPay Verification API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("verifyMeter", () => {
    const mockMeterVerification = {
      verified: true,
      customer_name: "JOHN DOE",
      customer_address: "123 Main Street, Lagos",
      meter_type: "prepaid",
      meter_number: "12345678901",
    };

    it("should make POST request to /purchases/verify", async () => {
      mockRizpayRequest.mockResolvedValue(mockMeterVerification);

      await verifyMeter("prd_ikedc_prepaid", "12345678901");

      expect(mockRizpayRequest).toHaveBeenCalledWith("/purchases/verify", {
        method: "POST",
        body: JSON.stringify({
          product_id: "prd_ikedc_prepaid",
          meter_number: "12345678901",
        }),
      });
    });

    it("should return verification result on success", async () => {
      mockRizpayRequest.mockResolvedValue(mockMeterVerification);

      const result = await verifyMeter("prd_ikedc_prepaid", "12345678901");

      expect(result).toEqual(mockMeterVerification);
      expect(result?.verified).toBe(true);
      expect(result?.customer_name).toBe("JOHN DOE");
    });

    it("should return null on error", async () => {
      mockRizpayRequest.mockRejectedValue(new Error("Verification failed"));

      const result = await verifyMeter("prd_ikedc_prepaid", "invalid_meter");

      expect(result).toBeNull();
    });

    it("should handle postpaid meter type", async () => {
      const postpaidVerification = {
        ...mockMeterVerification,
        meter_type: "postpaid",
      };
      mockRizpayRequest.mockResolvedValue(postpaidVerification);

      const result = await verifyMeter("prd_ikedc_postpaid", "12345678901");

      expect(result?.meter_type).toBe("postpaid");
    });
  });

  describe("verifySmartCard", () => {
    const mockSmartCardVerification = {
      verified: true,
      customer_name: "JANE DOE",
      smart_number: "7012345678",
      current_package: "GOtv Jolli",
      due_date: "2024-01-20",
    };

    it("should make POST request to /purchases/verify with smart_number", async () => {
      mockRizpayRequest.mockResolvedValue(mockSmartCardVerification);

      await verifySmartCard("prd_gotv_jolli", "7012345678");

      expect(mockRizpayRequest).toHaveBeenCalledWith("/purchases/verify", {
        method: "POST",
        body: JSON.stringify({
          product_id: "prd_gotv_jolli",
          smart_number: "7012345678",
        }),
      });
    });

    it("should return verification result on success", async () => {
      mockRizpayRequest.mockResolvedValue(mockSmartCardVerification);

      const result = await verifySmartCard("prd_gotv_jolli", "7012345678");

      expect(result).toEqual(mockSmartCardVerification);
      expect(result?.verified).toBe(true);
      expect(result?.customer_name).toBe("JANE DOE");
      expect(result?.current_package).toBe("GOtv Jolli");
    });

    it("should return null on error", async () => {
      mockRizpayRequest.mockRejectedValue(new Error("Invalid smart card"));

      const result = await verifySmartCard("prd_dstv_compact", "invalid_card");

      expect(result).toBeNull();
    });

    it("should return due_date for subscriptions", async () => {
      mockRizpayRequest.mockResolvedValue(mockSmartCardVerification);

      const result = await verifySmartCard("prd_gotv_jolli", "7012345678");

      expect(result?.due_date).toBe("2024-01-20");
    });
  });
});

import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock server-only
vi.mock("server-only", () => ({}));

// Mock the client module
vi.mock("../starter/lib/rizpay/client", () => ({
  rizpayRequest: vi.fn(),
}));

import { rizpayRequest } from "../starter/lib/rizpay/client";
import {
  getAirtimeProducts,
  getDataPlans,
  getElectricityProducts,
  getCableTVPackages,
} from "../starter/lib/rizpay/products";

const mockRizpayRequest = vi.mocked(rizpayRequest);

describe("RizPay Products API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getAirtimeProducts", () => {
    const mockAirtimeProducts = [
      {
        id: "prd_mtn_airtime",
        name: "MTN Airtime",
        type: "airtime",
        network: "MTN",
        min_amount: "50",
        max_amount: "50000",
        fee: "0",
      },
    ];

    it("should fetch all airtime products when no network specified", async () => {
      mockRizpayRequest.mockResolvedValue(mockAirtimeProducts);

      const result = await getAirtimeProducts();

      expect(mockRizpayRequest).toHaveBeenCalledWith("/products/airtimes");
      expect(result).toEqual(mockAirtimeProducts);
    });

    it("should fetch products for specific network", async () => {
      mockRizpayRequest.mockResolvedValue(mockAirtimeProducts);

      await getAirtimeProducts("MTN");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/airtimes?network=MTN"
      );
    });

    it("should handle AIRTEL network", async () => {
      mockRizpayRequest.mockResolvedValue([]);

      await getAirtimeProducts("AIRTEL");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/airtimes?network=AIRTEL"
      );
    });
  });

  describe("getDataPlans", () => {
    const mockDataPlans = [
      {
        id: "prd_mtn_1gb_monthly",
        name: "MTN 1GB Monthly",
        type: "data",
        network: "MTN",
        bundle_size: "1GB",
        bundle_type: "monthly",
        duration: "30 days",
        amount: "500",
        fee: "0",
      },
    ];

    it("should fetch all data plans when no filters specified", async () => {
      mockRizpayRequest.mockResolvedValue(mockDataPlans);

      const result = await getDataPlans();

      expect(mockRizpayRequest).toHaveBeenCalledWith("/products/dataplans");
      expect(result).toEqual(mockDataPlans);
    });

    it("should filter by network", async () => {
      mockRizpayRequest.mockResolvedValue(mockDataPlans);

      await getDataPlans("MTN");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/dataplans?network=MTN"
      );
    });

    it("should filter by bundle type", async () => {
      mockRizpayRequest.mockResolvedValue(mockDataPlans);

      await getDataPlans(undefined, "monthly");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/dataplans?bundle_type=monthly"
      );
    });

    it("should filter by both network and bundle type", async () => {
      mockRizpayRequest.mockResolvedValue(mockDataPlans);

      await getDataPlans("MTN", "daily");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        expect.stringContaining("network=MTN")
      );
      expect(mockRizpayRequest).toHaveBeenCalledWith(
        expect.stringContaining("bundle_type=daily")
      );
    });
  });

  describe("getElectricityProducts", () => {
    const mockElectricityProducts = [
      {
        id: "prd_ikedc_prepaid",
        name: "Ikeja Electric Prepaid",
        type: "electricity",
        distributor: "IKEDC",
        meter_type: "prepaid",
        min_amount: "500",
        max_amount: "100000",
        fee: "100",
      },
    ];

    it("should fetch all electricity products when no distributor specified", async () => {
      mockRizpayRequest.mockResolvedValue(mockElectricityProducts);

      const result = await getElectricityProducts();

      expect(mockRizpayRequest).toHaveBeenCalledWith("/products/electricity");
      expect(result).toEqual(mockElectricityProducts);
    });

    it("should filter by distributor", async () => {
      mockRizpayRequest.mockResolvedValue(mockElectricityProducts);

      await getElectricityProducts("IKEDC");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/electricity?distributor=IKEDC"
      );
    });

    it("should handle different distributors", async () => {
      mockRizpayRequest.mockResolvedValue([]);

      await getElectricityProducts("EKEDC");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/electricity?distributor=EKEDC"
      );
    });
  });

  describe("getCableTVPackages", () => {
    const mockCablePackages = [
      {
        id: "prd_dstv_compact",
        name: "DStv Compact",
        type: "cabletv",
        provider: "DSTV",
        package: "Compact",
        amount: "10500",
        fee: "100",
      },
    ];

    it("should fetch all cable packages when no provider specified", async () => {
      mockRizpayRequest.mockResolvedValue(mockCablePackages);

      const result = await getCableTVPackages();

      expect(mockRizpayRequest).toHaveBeenCalledWith("/products/cabletv");
      expect(result).toEqual(mockCablePackages);
    });

    it("should filter by provider", async () => {
      mockRizpayRequest.mockResolvedValue(mockCablePackages);

      await getCableTVPackages("DSTV");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/cabletv?provider=DSTV"
      );
    });

    it("should handle GOTV provider", async () => {
      mockRizpayRequest.mockResolvedValue([]);

      await getCableTVPackages("GOTV");

      expect(mockRizpayRequest).toHaveBeenCalledWith(
        "/products/cabletv?provider=GOTV"
      );
    });
  });
});

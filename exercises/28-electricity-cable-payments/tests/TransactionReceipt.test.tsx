import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TransactionReceipt from "../solution/components/TransactionReceipt";
import type { TransactionReceipt as ReceiptType } from "../solution/types/services";

// Mock window.print
const mockPrint = vi.fn();
Object.defineProperty(window, "print", {
  value: mockPrint,
  writable: true,
});

// Mock navigator.share
const mockShare = vi.fn();
Object.defineProperty(navigator, "share", {
  value: mockShare,
  writable: true,
  configurable: true,
});

// Mock navigator.clipboard
const mockWriteText = vi.fn();
Object.defineProperty(navigator, "clipboard", {
  value: {
    writeText: mockWriteText,
  },
  writable: true,
  configurable: true,
});

describe("TransactionReceipt Component", () => {
  const electricityReceipt: ReceiptType = {
    id: "txn-123",
    type: "electricity",
    amount: 5000,
    status: "completed",
    date: "2025-01-26T10:00:00Z",
    reference: "REF-123456",
    customerName: "John Doe",
    token: "1234-5678-9012-3456-7890",
    provider: "Ikeja Electric",
    details: {
      meter_number: "12345678901",
      meter_type: "prepaid",
    },
  };

  const cableReceipt: ReceiptType = {
    id: "txn-456",
    type: "cable",
    amount: 10500,
    status: "completed",
    date: "2025-01-26T10:00:00Z",
    reference: "REF-654321",
    customerName: "Jane Doe",
    provider: "DSTV",
    details: {
      smart_card: "1234567890",
      package: "DStv Compact",
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Electricity Receipt", () => {
    it("should display transaction amount", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText(/5,000/)).toBeInTheDocument();
    });

    it("should display transaction reference", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText("REF-123456")).toBeInTheDocument();
    });

    it("should display customer name", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("should display provider name", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText("Ikeja Electric")).toBeInTheDocument();
    });

    it("should display completed status badge", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText("COMPLETED")).toBeInTheDocument();
    });

    it("should display electricity token", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText("Electricity Token")).toBeInTheDocument();
      expect(screen.getByText("1234-5678-9012-3456-7890")).toBeInTheDocument();
    });

    it("should display transaction details", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText("12345678901")).toBeInTheDocument();
      expect(screen.getByText("prepaid")).toBeInTheDocument();
    });

    it("should display transaction ID in footer", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(screen.getByText(/txn-123/)).toBeInTheDocument();
    });
  });

  describe("Cable Receipt", () => {
    it("should display transaction amount", () => {
      render(<TransactionReceipt receipt={cableReceipt} />);
      expect(screen.getByText(/10,500/)).toBeInTheDocument();
    });

    it("should display provider name", () => {
      render(<TransactionReceipt receipt={cableReceipt} />);
      expect(screen.getByText("DSTV")).toBeInTheDocument();
    });

    it("should NOT display electricity token section", () => {
      render(<TransactionReceipt receipt={cableReceipt} />);
      expect(screen.queryByText("Electricity Token")).not.toBeInTheDocument();
    });

    it("should display cable details", () => {
      render(<TransactionReceipt receipt={cableReceipt} />);
      expect(screen.getByText("1234567890")).toBeInTheDocument();
      expect(screen.getByText("DStv Compact")).toBeInTheDocument();
    });
  });

  describe("Print Functionality", () => {
    it("should call window.print when Print button is clicked", async () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const user = userEvent.setup();

      const printButton = screen.getByRole("button", { name: /print/i });
      await user.click(printButton);

      expect(mockPrint).toHaveBeenCalled();
    });
  });

  describe("Share Functionality", () => {
    it("should call navigator.share when Share button is clicked", async () => {
      mockShare.mockResolvedValue(undefined);
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const user = userEvent.setup();

      const shareButton = screen.getByRole("button", { name: /share/i });
      await user.click(shareButton);

      expect(mockShare).toHaveBeenCalled();
    });

    it("should include receipt details in share data", async () => {
      mockShare.mockResolvedValue(undefined);
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const user = userEvent.setup();

      const shareButton = screen.getByRole("button", { name: /share/i });
      await user.click(shareButton);

      expect(mockShare).toHaveBeenCalledWith(
        expect.objectContaining({
          title: expect.any(String),
          text: expect.stringContaining("REF-123456"),
        })
      );
    });

    it("should include token in share data for electricity receipt", async () => {
      mockShare.mockResolvedValue(undefined);
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const user = userEvent.setup();

      const shareButton = screen.getByRole("button", { name: /share/i });
      await user.click(shareButton);

      expect(mockShare).toHaveBeenCalledWith(
        expect.objectContaining({
          text: expect.stringContaining("1234-5678-9012-3456-7890"),
        })
      );
    });
  });

  describe("Copy Token Functionality", () => {
    it("should have Copy Token button for electricity receipt", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      expect(
        screen.getByRole("button", { name: /copy token/i })
      ).toBeInTheDocument();
    });

    it("should copy token to clipboard when Copy Token is clicked", async () => {
      mockWriteText.mockResolvedValue(undefined);
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const user = userEvent.setup();

      const copyButton = screen.getByRole("button", { name: /copy token/i });
      await user.click(copyButton);

      expect(mockWriteText).toHaveBeenCalledWith("1234-5678-9012-3456-7890");
    });

    it("should show Copied! feedback after copying", async () => {
      mockWriteText.mockResolvedValue(undefined);
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const user = userEvent.setup();

      const copyButton = screen.getByRole("button", { name: /copy token/i });
      await user.click(copyButton);

      expect(screen.getByText("Copied!")).toBeInTheDocument();
    });
  });

  describe("Status Badge Styling", () => {
    it("should show green styling for completed status", () => {
      render(<TransactionReceipt receipt={electricityReceipt} />);
      const badge = screen.getByText("COMPLETED");
      expect(badge).toHaveClass("bg-green-100", "text-green-800");
    });

    it("should show yellow styling for pending status", () => {
      const pendingReceipt = { ...electricityReceipt, status: "pending" };
      render(<TransactionReceipt receipt={pendingReceipt} />);
      const badge = screen.getByText("PENDING");
      expect(badge).toHaveClass("bg-yellow-100", "text-yellow-800");
    });

    it("should show red styling for failed status", () => {
      const failedReceipt = { ...electricityReceipt, status: "failed" };
      render(<TransactionReceipt receipt={failedReceipt} />);
      const badge = screen.getByText("FAILED");
      expect(badge).toHaveClass("bg-red-100", "text-red-800");
    });
  });
});

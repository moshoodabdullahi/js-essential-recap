/**
 * TransactionReceipt Component - Starter Template
 *
 * TODO: Build a printable receipt component with share functionality.
 *
 * Features:
 * - Display transaction details
 * - Show electricity token (for prepaid meters)
 * - Print receipt functionality
 * - Share receipt functionality (Web Share API)
 */

"use client";

import type { TransactionReceipt as ReceiptType } from "../types/services";

interface TransactionReceiptProps {
  receipt: ReceiptType;
}

/**
 * TODO: Implement the TransactionReceipt component
 *
 * Functions to implement:
 * - handlePrint(): Use window.print() to print the receipt
 * - handleShare(): Use Web Share API if available, fallback to copy
 * - formatDate(): Format the date string for display
 * - formatCurrency(): Format amount as Nigerian Naira
 */
export default function TransactionReceipt({
  receipt,
}: TransactionReceiptProps) {
  /**
   * TODO: Implement handlePrint function
   * Uses window.print() to open the browser print dialog
   */
  const handlePrint = () => {
    // Your code here
  };

  /**
   * TODO: Implement handleShare function
   *
   * Steps:
   * 1. Check if Web Share API is available (navigator.share)
   * 2. If available, use navigator.share() with title, text, url
   * 3. If not available, copy receipt text to clipboard
   * 4. Show appropriate feedback (alert or toast)
   */
  const handleShare = async () => {
    // Your code here
  };

  /**
   * TODO: Implement formatDate helper
   */
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleString("en-NG", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  /**
   * TODO: Implement formatCurrency helper
   */
  const formatCurrency = (amount: number): string => {
    return `₦${amount.toLocaleString()}`;
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Receipt Header */}
      <div className="bg-green-600 text-white p-6 text-center">
        <h2 className="text-2xl font-bold">RizPay</h2>
        <p className="text-green-100">Transaction Receipt</p>
      </div>

      {/* Receipt Body */}
      <div className="p-6 space-y-4">
        {/* TODO: Status badge */}
        <div className="text-center">
          <span
            className={`inline-block px-4 py-1 rounded-full text-sm font-medium ${
              receipt.status === "completed"
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {receipt.status.toUpperCase()}
          </span>
        </div>

        {/* TODO: Transaction Amount */}
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm">Amount</p>
          <p className="text-3xl font-bold">{formatCurrency(receipt.amount)}</p>
        </div>

        {/* TODO: Transaction Details */}
        <div className="border-t border-b py-4 space-y-3">
          {/* Reference */}
          <div className="flex justify-between">
            <span className="text-gray-500">Reference</span>
            <span className="font-medium font-mono text-sm">
              {receipt.reference}
            </span>
          </div>

          {/* Transaction Type */}
          <div className="flex justify-between">
            <span className="text-gray-500">Type</span>
            <span className="font-medium capitalize">{receipt.type}</span>
          </div>

          {/* Provider */}
          <div className="flex justify-between">
            <span className="text-gray-500">Provider</span>
            <span className="font-medium">{receipt.provider}</span>
          </div>

          {/* Customer Name */}
          <div className="flex justify-between">
            <span className="text-gray-500">Customer</span>
            <span className="font-medium">{receipt.customerName}</span>
          </div>

          {/* Date */}
          <div className="flex justify-between">
            <span className="text-gray-500">Date</span>
            <span className="font-medium">{formatDate(receipt.date)}</span>
          </div>

          {/* TODO: Map over receipt.details to display additional info */}
          {Object.entries(receipt.details).map(([key, value]) => (
            <div key={key} className="flex justify-between">
              <span className="text-gray-500 capitalize">
                {key.replace(/_/g, " ")}
              </span>
              <span className="font-medium">{value}</span>
            </div>
          ))}
        </div>

        {/* TODO: Electricity Token Display (only for electricity type) */}
        {receipt.type === "electricity" && receipt.token && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-600 font-medium mb-2">
              Electricity Token
            </p>
            <p className="font-mono text-xl text-center font-bold tracking-wider">
              {receipt.token}
            </p>
            {/* TODO: Add copy token button */}
          </div>
        )}

        {/* TODO: Action Buttons */}
        <div className="flex gap-4 pt-4">
          {/* Print Button */}
          <button
            onClick={handlePrint}
            className="flex-1 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center justify-center gap-2"
          >
            {/* TODO: Add printer icon */}
            Print
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
          >
            {/* TODO: Add share icon */}
            Share
          </button>
        </div>
      </div>

      {/* Receipt Footer */}
      <div className="bg-gray-50 p-4 text-center text-sm text-gray-500">
        <p>Thank you for using RizPay</p>
        <p className="mt-1">Transaction ID: {receipt.id}</p>
      </div>
    </div>
  );
}

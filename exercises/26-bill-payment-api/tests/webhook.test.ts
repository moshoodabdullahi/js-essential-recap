import { describe, it, expect, vi, beforeEach } from "vitest";
import crypto from "crypto";

// Mock environment variables
const WEBHOOK_SECRET = "whsec_test_secret_key";
vi.stubEnv("RIZPAY_WEBHOOK_SECRET", WEBHOOK_SECRET);

// Helper to create valid signature
function createSignature(payload: string, timestamp: number): string {
  const signedPayload = `${timestamp}.${payload}`;
  const signature = crypto
    .createHmac("sha256", WEBHOOK_SECRET)
    .update(signedPayload)
    .digest("hex");
  return `t=${timestamp},v1=${signature}`;
}

// Create a mock NextRequest
function createMockRequest(
  body: string,
  signature: string | null
): { text: () => Promise<string>; headers: { get: (name: string) => string | null } } {
  return {
    text: () => Promise.resolve(body),
    headers: {
      get: (name: string) => (name === "x-rizpay-signature" ? signature : null),
    },
  };
}

describe("RizPay Webhook Handler", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("Signature Verification", () => {
    it("should reject requests without signature header", async () => {
      // This test validates the handler checks for signature
      const payload = JSON.stringify({
        type: "transaction.successful",
        data: { object: { id: "txn_123" } },
      });

      const request = createMockRequest(payload, null);

      // Import the route handler
      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);
      const json = await response.json();

      expect(response.status).toBe(401);
      expect(json.error).toBe("Invalid signature");
    });

    it("should reject requests with invalid signature", async () => {
      const payload = JSON.stringify({
        type: "transaction.successful",
        data: { object: { id: "txn_123" } },
      });

      const request = createMockRequest(payload, "t=1234567890,v1=invalid");

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);

      expect(response.status).toBe(401);
    });

    it("should reject requests with expired timestamp (> 5 minutes)", async () => {
      const payload = JSON.stringify({
        type: "transaction.successful",
        data: { object: { id: "txn_123" } },
      });

      // Create signature with timestamp from 10 minutes ago
      const oldTimestamp = Math.floor(Date.now() / 1000) - 600;
      const signature = createSignature(payload, oldTimestamp);
      const request = createMockRequest(payload, signature);

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);

      expect(response.status).toBe(401);
    });

    it("should accept requests with valid signature", async () => {
      const payload = JSON.stringify({
        type: "transaction.successful",
        data: {
          object: {
            id: "txn_123",
            external_reference: "1736234400A1B2C3",
            token: "1234-5678",
          },
        },
      });

      const timestamp = Math.floor(Date.now() / 1000);
      const signature = createSignature(payload, timestamp);
      const request = createMockRequest(payload, signature);

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);
      const json = await response.json();

      expect(response.status).toBe(200);
      expect(json.received).toBe(true);
    });
  });

  describe("Event Handling", () => {
    it("should handle transaction.successful event", async () => {
      const payload = JSON.stringify({
        type: "transaction.successful",
        data: {
          object: {
            id: "txn_success_123",
            external_reference: "1736234400ABCDEF",
            token: "1234-5678-9012-3456",
          },
        },
      });

      const timestamp = Math.floor(Date.now() / 1000);
      const signature = createSignature(payload, timestamp);
      const request = createMockRequest(payload, signature);

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);

      expect(response.status).toBe(200);
    });

    it("should handle transaction.failed event", async () => {
      const payload = JSON.stringify({
        type: "transaction.failed",
        data: {
          object: {
            id: "txn_failed_456",
            external_reference: "1736234400GHIJKL",
          },
        },
      });

      const timestamp = Math.floor(Date.now() / 1000);
      const signature = createSignature(payload, timestamp);
      const request = createMockRequest(payload, signature);

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);

      expect(response.status).toBe(200);
    });

    it("should acknowledge unknown event types with 200", async () => {
      const payload = JSON.stringify({
        type: "transaction.unknown",
        data: { object: {} },
      });

      const timestamp = Math.floor(Date.now() / 1000);
      const signature = createSignature(payload, timestamp);
      const request = createMockRequest(payload, signature);

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);
      const json = await response.json();

      // Should still return 200 to acknowledge receipt
      expect(response.status).toBe(200);
      expect(json.received).toBe(true);
    });
  });

  describe("Signature Format Parsing", () => {
    it("should handle signature with multiple parts", async () => {
      const payload = JSON.stringify({
        type: "transaction.successful",
        data: { object: { id: "txn_123", external_reference: "ref123" } },
      });

      const timestamp = Math.floor(Date.now() / 1000);
      const signedPayload = `${timestamp}.${payload}`;
      const sig = crypto
        .createHmac("sha256", WEBHOOK_SECRET)
        .update(signedPayload)
        .digest("hex");

      // Include extra parts like v0 (old signature version)
      const signature = `t=${timestamp},v0=old_sig,v1=${sig}`;
      const request = createMockRequest(payload, signature);

      const { POST } = await import(
        "../starter/app/api/webhook/rizpay/route"
      );

      const response = await POST(request as any);

      expect(response.status).toBe(200);
    });
  });
});

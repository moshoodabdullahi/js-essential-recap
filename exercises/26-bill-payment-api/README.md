# RizPay Bill Payment API Integration

**Difficulty:** advanced
**Estimated Time:** 120-180 minutes

## Description

Build a complete API integration with RizPay for bill payments including client setup, product fetching, purchases, verification, and webhook handling

## Learning Objectives

- Set up a secure API client with authentication
- Generate unique external references for duplicate prevention
- Implement product fetching functions for airtime, data, electricity, and cable
- Create purchase functions for all service types
- Build verification functions for meter and smart card validation
- Implement secure webhook handling with signature verification

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/26-bill-payment-api` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- The external reference must be exactly 16 characters: 10-digit timestamp + 6 alphanumeric
- Use 'server-only' import to ensure API code only runs on the server
- Parse the signature header format: t=timestamp,v1=signature
- Use crypto.timingSafeEqual for constant-time signature comparison
- Always return 200 from webhooks to acknowledge receipt, even for unknown events
- Verify meter/smart card numbers before allowing purchases

</details>

## Files to Edit

- `starter/lib/rizpay/client.ts` - API client with request wrapper and reference generator
- `starter/lib/rizpay/products.ts` - Product fetching functions for all service types
- `starter/lib/rizpay/purchase.ts` - Purchase functions for airtime, data, electricity, and cable
- `starter/lib/rizpay/verify.ts` - Verification functions for meter and smart card numbers
- `starter/app/api/services/verify/route.ts` - API route for meter and smart card verification
- `starter/app/api/webhook/rizpay/route.ts` - Webhook handler with signature verification

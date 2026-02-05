# Bill Payment API Endpoints

**Difficulty:** intermediate
**Estimated Time:** 90-120 minutes

## Description

Create RESTful API endpoints for a bill payment platform using Next.js Route Handlers

## Learning Objectives

- Create API endpoints with Route Handlers
- Handle different HTTP methods (GET, POST, PATCH)
- Implement request validation with Zod
- Build proper error handling patterns
- Use TypeScript types for requests and responses
- Implement authentication checks on protected routes

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/09-api-routes` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use Response.json() for JSON responses with status codes
- Zod's safeParse returns { success, data, error } for validation
- Access query params via request.nextUrl.searchParams
- Return early with error responses for validation failures
- Use helper functions to standardize API response formats

</details>

## Files to Edit

- `starter/types/api.ts` - API types and interfaces
- `starter/lib/api-helpers.ts` - API response helper functions
- `starter/lib/validations.ts` - Zod validation schemas
- `starter/app/api/wallet/route.ts` - Wallet balance endpoint
- `starter/app/api/wallet/fund/route.ts` - Fund wallet endpoint
- `starter/app/api/transactions/route.ts` - List and create transactions endpoint
- `starter/app/api/services/airtime/route.ts` - Airtime networks endpoint
- `starter/app/api/user/route.ts` - User profile endpoint

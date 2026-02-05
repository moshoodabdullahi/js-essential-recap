# Supabase Configuration

**Difficulty:** beginner
**Estimated Time:** 45-60 minutes

## Description

Set up Supabase client configuration for a Next.js application with browser, server, and middleware clients

## Learning Objectives

- Create environment variable validation utilities
- Configure the browser client for client-side usage
- Configure the server client for Server Components and Server Actions
- Set up middleware utilities for session management
- Understand when to use each client type

## Instructions

1. Open the files in the `starter/` directory
2. Read the TODO comments and implement the required functionality
3. Run `npm test -- exercises/15-supabase-setup` to check your progress
4. Keep implementing until all tests pass!

## Hints

<details>
<summary>Click to reveal hints</summary>

- Use process.env to access environment variables
- NEXT_PUBLIC_ prefixed variables are available in the browser
- The server client needs to access cookies for authentication
- Middleware runs on every request to refresh sessions
- Use createBrowserClient for client-side and createServerClient for server-side

</details>

## Files to Edit

- `starter/lib/supabase/env.ts` - Environment variable validation
- `starter/lib/supabase/client.ts` - Browser client configuration
- `starter/lib/supabase/server.ts` - Server client configuration
- `starter/lib/supabase/middleware.ts` - Middleware client for session refresh

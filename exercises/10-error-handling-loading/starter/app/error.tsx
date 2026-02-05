"use client";

import { useEffect } from "react";

/**
 * Error Page - Starter Template
 *
 * TODO: Create an error page that handles runtime errors.
 *
 * Requirements:
 * - Must be a Client Component ("use client")
 * - Display user-friendly error message
 * - Provide a retry button using the reset function
 * - Log errors for debugging (useEffect)
 * - Optionally show error digest for support reference
 *
 * Note: This file would be placed at app/error.tsx for global errors
 * or app/(dashboard)/transactions/error.tsx for route-specific errors
 */

/**
 * Props interface for error pages
 *
 * @property error - The error object with optional digest
 * @property reset - Function to attempt re-rendering the segment
 */
interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  /**
   * TODO: Implement error logging with useEffect
   *
   * Log the error to the console and/or an error reporting service.
   * The effect should run when the error changes.
   */
  useEffect(() => {
    // TODO: Log the error
    // In production, send to error reporting service (Sentry, etc.)
    // console.error("Error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      {/* TODO: Add an icon or emoji to make the error page friendly */}
      <div className="text-6xl mb-4">
        {/* Add error icon or emoji */}
      </div>

      {/* TODO: Add error heading */}
      <h2 className="text-xl font-bold text-gray-900 mb-2">
        {/* Error title */}
      </h2>

      {/* TODO: Add error description */}
      <p className="text-gray-600 mb-6 text-center max-w-md">
        {/* Friendly error message */}
      </p>

      {/* TODO: Add action buttons */}
      <div className="flex gap-4">
        {/*
          Retry button - calls reset() to attempt re-rendering
          Hint: Use primary button styling
        */}
        <button
          onClick={reset}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Try again
        </button>

        {/*
          Navigation button - link back to a safe page
          Hint: Use secondary button styling
        */}
        <a
          href="/dashboard"
          className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Go to Dashboard
        </a>
      </div>

      {/* TODO: Optionally display error digest for support reference */}
      {error.digest && (
        <p className="mt-4 text-sm text-gray-400">
          Error ID: {error.digest}
        </p>
      )}
    </div>
  );
}

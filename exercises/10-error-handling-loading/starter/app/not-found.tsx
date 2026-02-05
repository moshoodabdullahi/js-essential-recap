import Link from "next/link";

/**
 * Not Found Page - Starter Template
 *
 * TODO: Create a 404 page for when users navigate to non-existent routes.
 *
 * Requirements:
 * - Display a clear "404" or "Not Found" message
 * - Explain what happened in user-friendly terms
 * - Provide navigation options to valid pages
 * - Use Next.js Link component for navigation
 *
 * Note: This file would be placed at:
 * - app/not-found.tsx for global 404s
 * - app/(dashboard)/transactions/[id]/not-found.tsx for specific routes
 */

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        {/* TODO: Large 404 display */}
        <h1 className="text-9xl font-bold text-gray-200">
          {/* 404 */}
        </h1>

        {/* TODO: Title */}
        <h2 className="text-2xl font-bold text-gray-900 mt-4">
          {/* Page Not Found */}
        </h2>

        {/* TODO: Description */}
        <p className="text-gray-600 mt-2 mb-8">
          {/* Explain what happened */}
        </p>

        {/* TODO: Navigation buttons */}
        <div className="flex gap-4 justify-center">
          {/*
            Primary action - Go Home
            Use Next.js Link component
          */}
          <Link
            href="/"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go Home
          </Link>

          {/*
            Secondary action - Go to Dashboard
            Use Next.js Link component
          */}
          <Link
            href="/dashboard"
            className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

/**
 * Bonus: Route-specific not-found page example
 *
 * For a transaction not found page (app/(dashboard)/transactions/[id]/not-found.tsx),
 * you would customize the message and navigation:
 *
 * export default function TransactionNotFound() {
 *   return (
 *     <div className="text-center py-12">
 *       <h2 className="text-xl font-bold mb-2">Transaction Not Found</h2>
 *       <p className="text-gray-600 mb-6">
 *         This transaction doesn't exist or you don't have access to it.
 *       </p>
 *       <Link
 *         href="/transactions"
 *         className="px-6 py-2 bg-blue-600 text-white rounded-lg"
 *       >
 *         View All Transactions
 *       </Link>
 *     </div>
 *   );
 * }
 */

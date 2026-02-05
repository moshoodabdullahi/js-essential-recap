/**
 * Skeleton Components - Starter Template
 *
 * TODO: Create reusable skeleton components for loading states.
 * Skeletons provide visual placeholders while content loads,
 * improving perceived performance and user experience.
 *
 * Requirements:
 * - Use animate-pulse class for subtle breathing animation
 * - Match the approximate shape/size of actual content
 * - Use gray background colors (bg-gray-200)
 * - Export all components for use in loading.tsx files
 */

/**
 * TODO: Implement WalletCardSkeleton
 *
 * This skeleton should mimic a wallet card with:
 * - A small label placeholder (narrow, short height)
 * - A large balance placeholder (wider, taller)
 * - Rounded corners and padding
 *
 * Hint: Use div elements with fixed heights and widths
 */
export function WalletCardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-lg shadow animate-pulse">
      {/* TODO: Add skeleton elements */}
      {/* Label placeholder: h-4 w-24 */}
      {/* Balance placeholder: h-8 w-32 */}
    </div>
  );
}

/**
 * TODO: Implement TransactionItemSkeleton
 *
 * This skeleton should mimic a transaction list item with:
 * - Left side: circular avatar + two text lines (description, date)
 * - Right side: amount + status badge
 *
 * Hint: Use flex layout with justify-between
 */
export function TransactionItemSkeleton() {
  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg shadow animate-pulse">
      {/* TODO: Left side - avatar and text */}
      <div className="flex items-center gap-4">
        {/* Avatar: w-10 h-10 rounded-full */}
        {/* Two text lines: h-4 w-24 and h-3 w-16 */}
      </div>
      {/* TODO: Right side - amount and status */}
      <div className="text-right">
        {/* Amount: h-4 w-20 */}
        {/* Status: h-3 w-16 */}
      </div>
    </div>
  );
}

/**
 * TODO: Implement ServiceCardSkeleton
 *
 * This skeleton should mimic a service card (airtime, data, etc.) with:
 * - Icon placeholder (square or circle)
 * - Title placeholder
 * - Description placeholder (optional)
 *
 * Hint: Center the content vertically and horizontally
 */
export function ServiceCardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-lg shadow animate-pulse flex flex-col items-center">
      {/* TODO: Add skeleton elements */}
      {/* Icon: w-12 h-12 rounded-full */}
      {/* Title: h-4 w-20 mt-4 */}
    </div>
  );
}

/**
 * TODO: Implement TableSkeleton
 *
 * This skeleton should mimic a data table with:
 * - Header row with column placeholders
 * - Multiple body rows with cell placeholders
 * - Accept a `rows` prop to control how many rows to show
 *
 * @param rows - Number of skeleton rows to display (default: 5)
 */
interface TableSkeletonProps {
  rows?: number;
}

export function TableSkeleton({ rows = 5 }: TableSkeletonProps) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* TODO: Header row */}
      <div className="bg-gray-50 px-6 py-3 flex gap-4">
        {/* Add 4 header cell placeholders */}
      </div>

      {/* TODO: Body rows */}
      {/* Use Array(rows).fill(0).map() or [...Array(rows)].map() */}
      {/* Each row should have 4 cell placeholders */}
    </div>
  );
}

/**
 * TODO: Implement CardSkeleton (generic card)
 *
 * A generic card skeleton that can be used for various card layouts.
 * Simple version with just a title and content area.
 */
export function CardSkeleton() {
  return (
    <div className="p-6 bg-white rounded-lg shadow animate-pulse">
      {/* TODO: Add skeleton elements */}
      {/* Title: h-4 w-24 */}
      {/* Content: h-8 w-32 mt-2 */}
    </div>
  );
}

/**
 * TODO: Implement StatsSkeleton
 *
 * Used for dashboard statistics cards.
 * Shows 3 stat cards in a grid layout.
 */
export function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* TODO: Render 3 CardSkeleton components */}
    </div>
  );
}

/**
 * TODO: Implement TransactionListSkeleton
 *
 * Shows multiple transaction item skeletons.
 *
 * @param count - Number of items to show (default: 5)
 */
interface TransactionListSkeletonProps {
  count?: number;
}

export function TransactionListSkeleton({ count = 5 }: TransactionListSkeletonProps) {
  return (
    <div className="space-y-3">
      {/* TODO: Render `count` TransactionItemSkeleton components */}
    </div>
  );
}

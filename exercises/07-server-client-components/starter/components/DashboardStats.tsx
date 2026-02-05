/**
 * DashboardStats Component - Starter Template
 *
 * This is a SERVER COMPONENT because:
 * - It fetches statistics data from the server
 * - It only displays data, no interactivity needed
 * - It doesn't use any hooks or event handlers
 *
 * Server Components are the DEFAULT in Next.js App Router.
 * NO "use client" directive is needed!
 */

import { getDashboardStats, formatCurrency } from "../lib/data";

/**
 * TODO: Make this component async
 *
 * Change: export default function DashboardStats
 * To:     export default async function DashboardStats
 */
export default function DashboardStats() {
  /**
   * TODO: Fetch dashboard statistics from the data layer
   *
   * Use await to fetch the stats:
   * const stats = await getDashboardStats();
   *
   * The stats object contains:
   * - totalTransactions: number
   * - completedTransactions: number
   * - totalSpent: number
   * - favoriteService: string
   */
  // const stats = ???

  // Temporary placeholder data - remove this once you implement the fetch
  const stats = {
    totalTransactions: 0,
    completedTransactions: 0,
    totalSpent: 0,
    favoriteService: "Loading...",
  };

  /**
   * Statistics cards configuration
   * Each card shows a different stat
   */
  const statCards = [
    {
      id: "total",
      label: "Total Transactions",
      value: stats.totalTransactions.toString(),
      color: "bg-blue-50 text-blue-600",
    },
    {
      id: "completed",
      label: "Completed",
      value: stats.completedTransactions.toString(),
      color: "bg-green-50 text-green-600",
    },
    {
      id: "spent",
      label: "Total Spent",
      value: formatCurrency(stats.totalSpent),
      color: "bg-purple-50 text-purple-600",
    },
    {
      id: "favorite",
      label: "Most Used Service",
      value: stats.favoriteService,
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Dashboard Statistics
      </h2>

      {/**
       * TODO: Render the statistics grid
       *
       * Map over statCards to render each stat card.
       * Remember to include the key prop!
       */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.id}
            className={`rounded-lg p-4 ${card.color.split(" ")[0]}`}
          >
            {/* Stat label */}
            <p className="text-sm text-gray-600 mb-1">{card.label}</p>

            {/* Stat value */}
            <p className={`text-2xl font-bold ${card.color.split(" ")[1]}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/**
       * BONUS: Add a "success rate" indicator
       *
       * Calculate: (completedTransactions / totalTransactions) * 100
       * Handle the case where totalTransactions is 0 to avoid division by zero
       */}
      {/* Add success rate indicator here */}
    </div>
  );
}

/**
 * DashboardStats Component - Starter Template
 *
 * TODO: Build an async Server Component that displays account statistics
 *
 * Requirements:
 * 1. Make this an async function component
 * 2. Fetch stats using getStats()
 * 3. Display stats in a grid of cards
 * 4. Color-code change indicators (positive=green, negative=red, neutral=gray)
 *
 * Stats to display:
 * - Total Transactions (with +12% change indicator)
 * - This Month spending (with dynamic monthly change)
 * - Savings (with "From discounts" label)
 */

import { getStats } from "../../lib/data";
import { formatCurrency } from "../../lib/utils";

// TODO: Make this an async Server Component
export default function DashboardStats() {
  // TODO: Fetch stats data
  // const stats = await getStats();

  /**
   * TODO: Create statCards array with the following structure:
   *
   * const statCards = [
   *   {
   *     label: "Total Transactions",
   *     value: stats.totalTransactions.toString(),
   *     change: "+12%",
   *     changeType: "positive" as const,
   *   },
   *   {
   *     label: "This Month",
   *     value: formatCurrency(stats.thisMonthSpent),
   *     change: stats.monthlyChange > 0
   *       ? `+${stats.monthlyChange}%`
   *       : `${stats.monthlyChange}%`,
   *     changeType: stats.monthlyChange > 0 ? "positive" as const : "negative" as const,
   *   },
   *   {
   *     label: "Savings",
   *     value: formatCurrency(stats.totalSavings),
   *     change: "From discounts",
   *     changeType: "neutral" as const,
   *   },
   * ];
   */

  // Placeholder data - replace with actual statCards
  const statCards: Array<{
    label: string;
    value: string;
    change: string;
    changeType: "positive" | "negative" | "neutral";
  }> = [
    {
      label: "Total Transactions",
      value: "0",
      change: "+0%",
      changeType: "neutral",
    },
    {
      label: "This Month",
      value: "Loading...",
      change: "0%",
      changeType: "neutral",
    },
    {
      label: "Savings",
      value: "Loading...",
      change: "From discounts",
      changeType: "neutral",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {statCards.map((stat) => (
        <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm">
          <p className="text-sm text-gray-600">{stat.label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
          {/* TODO: Apply conditional styling based on changeType */}
          <p
            className={`text-sm mt-2 ${
              stat.changeType === "positive"
                ? "text-green-600"
                : stat.changeType === "negative"
                  ? "text-red-600"
                  : "text-gray-500"
            }`}
          >
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
}

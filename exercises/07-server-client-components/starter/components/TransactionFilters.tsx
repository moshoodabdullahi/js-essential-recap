/**
 * TransactionFilters Component - Starter Template
 *
 * This is a CLIENT COMPONENT because it needs:
 * - useState to track the currently selected filter
 * - onClick event handlers for the filter buttons
 *
 * TODO: Add the "use client" directive at the top of this file
 *
 * In a real app, this component might also:
 * - Update the URL search params
 * - Trigger a re-fetch of filtered data
 */

// TODO: Add "use client" directive here

import { useState } from "react";

// Filter options available
const FILTER_OPTIONS = [
  { id: "all", label: "All" },
  { id: "airtime", label: "Airtime" },
  { id: "data", label: "Data" },
  { id: "electricity", label: "Electricity" },
  { id: "cable", label: "Cable TV" },
] as const;

// Type for valid filter values
type FilterType = (typeof FILTER_OPTIONS)[number]["id"];

interface TransactionFiltersProps {
  /**
   * Optional callback when filter changes
   * In a real app, this might trigger data refetching
   */
  onFilterChange?: (filter: FilterType) => void;
}

export default function TransactionFilters({
  onFilterChange,
}: TransactionFiltersProps) {
  /**
   * TODO: Create state to track the active filter
   *
   * Initialize to "all" (show all transactions by default)
   * Type should be: FilterType
   */
  // const [activeFilter, setActiveFilter] = useState<FilterType>(???)

  /**
   * TODO: Implement the handleFilterClick function
   *
   * This should:
   * 1. Update the activeFilter state
   * 2. Call onFilterChange callback if provided
   *
   * @param filterId - The id of the clicked filter
   */
  const handleFilterClick = (filterId: FilterType) => {
    // Your code here
    // Don't forget to call onFilterChange if it exists!
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow mb-4">
      <div className="flex items-center gap-2 overflow-x-auto">
        {FILTER_OPTIONS.map((option) => (
          /**
           * TODO: Add onClick handler and conditional styling
           *
           * 1. Add onClick={() => handleFilterClick(option.id)}
           * 2. Apply different styles based on whether this filter is active:
           *    - Active: "bg-green-600 text-white"
           *    - Inactive: "bg-gray-100 text-gray-700 hover:bg-gray-200"
           *
           * Hint: Use a ternary in the className
           */
          <button
            key={option.id}
            // Add onClick here
            className="px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition bg-gray-100 text-gray-700 hover:bg-gray-200"
            // TODO: Add aria-pressed attribute for accessibility
            // aria-pressed={???}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/**
       * BONUS TODO: Show a clear filters button when a filter (other than "all") is active
       *
       * If activeFilter !== "all", show a button that resets to "all"
       */}
      {/* Add clear filter button here */}
    </div>
  );
}

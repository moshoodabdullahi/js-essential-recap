/**
 * AmountSelector Component - Starter Template
 *
 * TODO: Build an amount selection component with quick-select buttons
 * and a custom amount input field.
 */

"use client";

/**
 * TODO: Define AmountSelectorProps interface
 *
 * Properties:
 * - amounts: number[] (array of quick-select amounts)
 * - value: string (current amount as string from input)
 * - onChange: (value: string) => void (callback when amount changes)
 * - label?: string (optional label, default "Amount")
 * - min?: number (optional minimum amount)
 * - max?: number (optional maximum amount)
 */
interface AmountSelectorProps {
  // Your code here
}

/**
 * TODO: Implement AmountSelector component
 *
 * Requirements:
 * 1. Display a label (use the label prop or default to "Amount")
 * 2. Render a grid of quick-select amount buttons (3 columns)
 * 3. Each button should:
 *    - Show the amount formatted with Naira symbol (e.g., "N500")
 *    - Be highlighted when its amount matches the current value
 *    - Call onChange with the amount as a string when clicked
 * 4. Render a custom amount input below the buttons
 *    - Input should be type="number"
 *    - Apply min and max constraints
 *    - Update value on change
 *
 * Styling hints:
 * - Selected buttons: border-primary, bg-primary/5, text-primary
 * - Unselected buttons: border-gray-200, hover:border-gray-300
 */
export default function AmountSelector({
  amounts,
  value,
  onChange,
  label = "Amount",
  min = 0,
  max = Infinity,
}: AmountSelectorProps) {
  // Your code here
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="grid grid-cols-3 gap-2">
        {/* TODO: Map over amounts and render quick-select buttons */}
        {amounts.map((amount) => (
          <button
            key={amount}
            type="button"
            // TODO: Add onClick handler
            // TODO: Add dynamic className for selected state
            className="py-3 rounded-lg border-2 font-medium transition"
          >
            {/* TODO: Format amount with Naira symbol */}
            N{amount.toLocaleString()}
          </button>
        ))}
      </div>

      {/* TODO: Add custom amount input */}
      <input
        type="number"
        // TODO: Add value, onChange, min, max props
        placeholder="Or enter custom amount"
        className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </div>
  );
}

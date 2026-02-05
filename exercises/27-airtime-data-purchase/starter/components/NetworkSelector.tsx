/**
 * NetworkSelector Component - Starter Template
 *
 * TODO: Build a network selection component that displays all available networks
 * with visual indicators (colors) and allows users to select one.
 */

"use client";

import { type NetworkType, NETWORKS } from "../types/services";

/**
 * TODO: Define NetworkSelectorProps interface
 *
 * Properties:
 * - value: NetworkType | string (currently selected network)
 * - onChange: (network: NetworkType) => void (callback when selection changes)
 */
interface NetworkSelectorProps {
  // Your code here
}

/**
 * TODO: Implement NetworkSelector component
 *
 * Requirements:
 * 1. Display a label "Select Network"
 * 2. Render a grid of network buttons (use grid-cols-4 for layout)
 * 3. Each button should:
 *    - Show the network name
 *    - Have a visual indicator (border or background) with the network's color
 *    - Show selected state with different styling
 * 4. Call onChange when a network is clicked
 *
 * Styling hints:
 * - Use rounded-lg for button shape
 * - Use border-2 for borders
 * - Apply the network's color to the border when selected
 * - Use transition for smooth state changes
 */
export default function NetworkSelector({ value, onChange }: NetworkSelectorProps) {
  // Your code here
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Select Network
      </label>

      <div className="grid grid-cols-4 gap-2">
        {/* TODO: Map over NETWORKS and render buttons */}
        {NETWORKS.map((network) => (
          <button
            key={network.id}
            type="button"
            // TODO: Add onClick handler
            // TODO: Add dynamic className for selected state
            className="py-3 rounded-lg border-2 font-medium transition"
          >
            {network.name}
          </button>
        ))}
      </div>
    </div>
  );
}

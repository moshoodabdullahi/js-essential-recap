/**
 * QuickActions Component - Starter Template
 *
 * This is a CLIENT COMPONENT because it needs:
 * - useState for tracking the selected/hovered service
 * - onClick event handlers for service selection
 * - Hover effects with state
 *
 * TODO: Add the "use client" directive at the top of this file
 */

// TODO: Add "use client" directive here

import { useState } from "react";
import { getServices, type Service } from "../lib/data";

export default function QuickActions() {
  // Get the list of available services (this is static data, not a server fetch)
  const services = getServices();

  /**
   * TODO: Create state to track the currently selected service
   *
   * Initialize to null (no service selected initially)
   * Type should be: string | null
   */
  // const [selectedService, setSelectedService] = useState<string | null>(???)

  /**
   * TODO: Implement the handleServiceClick function
   *
   * This should:
   * 1. Update the selectedService state with the service id
   * 2. In a real app, this might navigate to the service page
   *
   * For now, just update the state so we can show visual feedback
   */
  const handleServiceClick = (serviceId: string) => {
    // Your code here
    console.log(`Service clicked: ${serviceId}`);
  };

  /**
   * Helper function to get icon for a service
   * In a real app, you might use an icon library like lucide-react
   */
  const getServiceIcon = (iconName: string): string => {
    const icons: Record<string, string> = {
      phone: "phone-icon",
      wifi: "wifi-icon",
      zap: "zap-icon",
      tv: "tv-icon",
    };
    return icons[iconName] || "default-icon";
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {services.map((service) => (
          /**
           * TODO: Add onClick handler and conditional styling
           *
           * 1. Add onClick={() => handleServiceClick(service.id)}
           * 2. Add conditional class for selected state:
           *    - If service.id === selectedService: add "ring-2 ring-green-500 bg-green-50"
           *    - Otherwise: keep default styling
           *
           * Hint: Use template literal with ternary:
           * className={`base-classes ${condition ? 'selected-classes' : ''}`}
           */
          <button
            key={service.id}
            // Add onClick here
            className="flex flex-col items-center justify-center p-4 rounded-lg border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition-all duration-200"
          >
            {/* Icon placeholder - in real app, use actual icons */}
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-2">
              <span className="text-green-600 text-xl" aria-hidden="true">
                {service.icon === "phone" && "O"}
                {service.icon === "wifi" && "W"}
                {service.icon === "zap" && "Z"}
                {service.icon === "tv" && "T"}
              </span>
            </div>

            <span className="text-sm font-medium text-gray-700">
              {service.name}
            </span>

            {/**
             * TODO: Show a checkmark or indicator when this service is selected
             *
             * Only render this when service.id === selectedService
             */}
            {/* Add selected indicator here */}
          </button>
        ))}
      </div>

      {/**
       * TODO: Show which service is selected (if any)
       *
       * If selectedService is not null, show a message like:
       * "Selected: Airtime" (find the service name from the services array)
       */}
      {/* Add selected service message here */}
    </div>
  );
}

/**
 * Badge Component - Starter Template
 *
 * TODO: Create a Badge component for status indicators:
 *
 * Variants:
 * - success: Green colors (for completed, active, etc.)
 * - warning: Yellow/amber colors (for pending, attention needed)
 * - danger: Red colors (for failed, error, etc.)
 * - info: Blue colors (for informational messages)
 * - neutral: Gray colors (for default/inactive states)
 *
 * Sizes:
 * - sm: Smaller badge
 * - md: Default size
 *
 * Props:
 * - children: React.ReactNode (the badge text)
 * - variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
 * - size: 'sm' | 'md'
 * - className: string
 */

import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "info" | "neutral";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({
  children,
  variant = "neutral",
  size = "md",
  className = "",
}: BadgeProps) {
  // TODO: Define base styles that apply to all badges
  // Hint: Include inline-flex, items-center, font-medium, rounded-full
  const baseStyles = "";

  // TODO: Define variant styles object with background and text colors
  const variants = {
    success: "", // bg-green-100 text-green-800
    warning: "", // bg-yellow-100 text-yellow-800
    danger: "", // bg-red-100 text-red-800
    info: "", // bg-blue-100 text-blue-800
    neutral: "", // bg-gray-100 text-gray-800
  };

  // TODO: Define size styles object
  const sizes = {
    sm: "", // px-2 py-0.5 text-xs
    md: "", // px-2.5 py-1 text-sm
  };

  return (
    <span
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;

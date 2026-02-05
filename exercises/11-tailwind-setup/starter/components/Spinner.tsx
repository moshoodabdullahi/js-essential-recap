/**
 * Spinner Component - Starter Template
 *
 * TODO: Create a loading Spinner component:
 *
 * Features:
 * - Animated spinning indicator
 * - Multiple sizes
 * - Color variants
 *
 * Sizes:
 * - sm: 16px (w-4 h-4)
 * - md: 24px (w-6 h-6)
 * - lg: 32px (w-8 h-8)
 * - xl: 48px (w-12 h-12)
 *
 * Colors:
 * - primary: Blue spinner
 * - secondary: Cyan spinner
 * - white: White spinner (for dark backgrounds)
 * - gray: Gray spinner
 *
 * Props:
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 * - color: 'primary' | 'secondary' | 'white' | 'gray'
 * - className: string
 */

import React from "react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg" | "xl";
  color?: "primary" | "secondary" | "white" | "gray";
  className?: string;
}

export function Spinner({
  size = "md",
  color = "primary",
  className = "",
}: SpinnerProps) {
  // TODO: Define base styles for the spinner
  // Hint: animate-spin, rounded-full, border-2 (or border-4 for larger)
  // The spinner effect is created with: border-transparent border-t-[color]
  const baseStyles = "";

  // TODO: Define size styles object
  const sizes = {
    sm: "", // w-4 h-4 border-2
    md: "", // w-6 h-6 border-2
    lg: "", // w-8 h-8 border-4
    xl: "", // w-12 h-12 border-4
  };

  // TODO: Define color styles object
  // The spinner shows color on top border, transparent on others
  const colors = {
    primary: "", // border-blue-600 border-t-transparent (or use border-blue-200 border-t-blue-600)
    secondary: "", // border-cyan-500 border-t-transparent
    white: "", // border-white border-t-transparent
    gray: "", // border-gray-300 border-t-gray-600
  };

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`
        ${baseStyles}
        ${sizes[size]}
        ${colors[color]}
        ${className}
      `}
    />
  );
}

export default Spinner;

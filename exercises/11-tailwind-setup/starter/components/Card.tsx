/**
 * Card Component - Starter Template
 *
 * TODO: Create a reusable Card component with the following features:
 *
 * Variants:
 * - default: White background, subtle shadow
 * - elevated: White background, larger shadow, hover effect
 * - bordered: White background, border, no shadow
 *
 * Props:
 * - children: React.ReactNode
 * - variant: 'default' | 'elevated' | 'bordered'
 * - className: string (for additional custom styles)
 * - padding: 'none' | 'sm' | 'md' | 'lg' (padding options)
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  variant?: "default" | "elevated" | "bordered";
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

export function Card({
  children,
  variant = "default",
  className = "",
  padding = "md",
}: CardProps) {
  // TODO: Define base styles that apply to all cards
  // Hint: Include bg-white, rounded-xl
  const baseStyles = "";

  // TODO: Define variant styles object
  const variants = {
    default: "", // shadow-sm
    elevated: "", // shadow-lg hover:shadow-xl transition-shadow
    bordered: "", // border border-gray-200
  };

  // TODO: Define padding styles object
  const paddings = {
    none: "", // p-0
    sm: "", // p-4
    md: "", // p-6
    lg: "", // p-8
  };

  return (
    <div
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${paddings[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;

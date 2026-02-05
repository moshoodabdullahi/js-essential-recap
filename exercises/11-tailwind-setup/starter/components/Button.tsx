/**
 * Button Component - Starter Template
 *
 * TODO: Create a reusable Button component with the following features:
 *
 * Variants:
 * - primary: Blue background, white text
 * - secondary: Cyan/teal background, white text
 * - outline: Border with primary color, transparent background
 * - ghost: No background, subtle hover effect
 *
 * Sizes:
 * - sm: Smaller padding and text
 * - md: Default size
 * - lg: Larger padding and text
 *
 * States:
 * - Hover: Darker shade or visible background change
 * - Active: Scale down slightly (active:scale-95)
 * - Disabled: Reduced opacity, not-allowed cursor
 *
 * Props:
 * - children: React.ReactNode
 * - variant: 'primary' | 'secondary' | 'outline' | 'ghost'
 * - size: 'sm' | 'md' | 'lg'
 * - disabled: boolean
 * - onClick: () => void
 * - className: string (for additional custom styles)
 */

import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  className = "",
  type = "button",
}: ButtonProps) {
  // TODO: Define base styles that apply to all buttons
  // Hint: Include font-medium, rounded-lg, transition-all, inline-flex, items-center, justify-center
  const baseStyles = "";

  // TODO: Define variant styles object
  // Each variant should have appropriate colors, borders, and hover states
  const variants = {
    primary: "", // bg-blue-600 text-white hover:bg-blue-700 active:scale-95
    secondary: "", // bg-cyan-500 text-white hover:bg-cyan-600
    outline: "", // border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white
    ghost: "", // text-gray-600 hover:bg-gray-100
  };

  // TODO: Define size styles object
  // Each size should have appropriate padding and text size
  const sizes = {
    sm: "", // px-3 py-1.5 text-sm
    md: "", // px-4 py-2 text-base
    lg: "", // px-6 py-3 text-lg
  };

  // TODO: Define disabled styles
  // Hint: opacity-50 cursor-not-allowed
  const disabledStyles = disabled ? "" : "";

  return (
    <button
      type={type}
      className={`
        ${baseStyles}
        ${variants[variant]}
        ${sizes[size]}
        ${disabledStyles}
        ${className}
      `}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;

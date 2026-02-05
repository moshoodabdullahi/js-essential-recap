/**
 * Input Component - Starter Template
 *
 * TODO: Create an Input component with label and error state:
 *
 * Features:
 * - Label with optional required indicator
 * - Input field with focus states
 * - Error state with red border and error message
 * - Helper text support
 *
 * Props:
 * - label: string
 * - name: string (used for id and name attributes)
 * - type: string (text, email, password, number, etc.)
 * - placeholder: string
 * - value: string
 * - onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
 * - error: string (error message, shows error state when present)
 * - helperText: string (additional help text below input)
 * - required: boolean (shows * next to label)
 * - disabled: boolean
 * - className: string
 */

import React from "react";

interface InputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export function Input({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  className = "",
}: InputProps) {
  // TODO: Define base input styles
  // Hint: w-full, px-4, py-3, border, rounded-lg, transition-colors
  // Focus: focus:outline-none, focus:ring-2, focus:ring-blue-500, focus:border-transparent
  const baseInputStyles = "";

  // TODO: Define error styles for the input
  // Hint: border-red-500 focus:ring-red-500
  const errorInputStyles = "";

  // TODO: Define normal border styles
  // Hint: border-gray-300
  const normalInputStyles = "";

  // TODO: Define disabled styles
  // Hint: bg-gray-50 cursor-not-allowed opacity-60
  const disabledStyles = "";

  return (
    <div className={`space-y-1 ${className}`}>
      {/* TODO: Label with optional required indicator */}
      <label
        htmlFor={name}
        className="" // text-sm font-medium text-gray-700
      >
        {label}
        {/* TODO: Show red asterisk if required */}
        {required && <span className="">*</span>}
      </label>

      {/* TODO: Input field */}
      <input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`
          ${baseInputStyles}
          ${error ? errorInputStyles : normalInputStyles}
          ${disabled ? disabledStyles : ""}
        `}
      />

      {/* TODO: Error message (show only if error exists) */}
      {error && <p className="">{error}</p>}

      {/* TODO: Helper text (show only if no error and helperText exists) */}
      {!error && helperText && <p className="">{helperText}</p>}
    </div>
  );
}

export default Input;

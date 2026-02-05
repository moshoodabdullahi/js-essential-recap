"use client";

/**
 * Registration Form - Starter Template
 *
 * TODO: Build a complete registration form with:
 * - Full name, email, phone (optional), password, confirm password
 * - Password strength indicator
 * - Terms acceptance checkbox
 * - Zod validation
 * - Error display
 */

import { useState, FormEvent } from "react";
import { Alert } from "./Alert";
import { PasswordStrength } from "./PasswordStrength";
import { signUpSchema, validateFormData, type SignUpInput } from "../validations/auth";

/**
 * TODO: Define the form state interface
 */
interface FormState {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

/**
 * TODO: Define the initial form state
 */
const initialFormState: FormState = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export function RegisterForm() {
  /**
   * TODO: Set up state for:
   * - formData: FormState
   * - errors: Record<string, string[]>
   * - globalError: string | null
   * - isLoading: boolean
   * - success: boolean
   */
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /**
   * TODO: Implement handleChange function
   *
   * - Update the specific field in formData
   * - Clear any existing error for that field
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // TODO: Update formData
    // TODO: Clear field error
  };

  /**
   * TODO: Implement handleSubmit function
   *
   * Steps:
   * 1. Prevent default form submission
   * 2. Clear previous errors
   * 3. Validate form data using signUpSchema
   * 4. If validation fails, set errors
   * 5. If validation passes, simulate API call
   * 6. Show success message on completion
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    setErrors({});
    setIsLoading(true);

    // TODO: Validate form data
    const result = validateFormData(signUpSchema, formData);

    if (!result.success) {
      // TODO: Set errors from validation
      setIsLoading(false);
      return;
    }

    // TODO: Simulate API call (use setTimeout)
    // On success, set success to true
    // On error, set globalError

    setIsLoading(false);
  };

  // Show success message after registration
  if (success) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <Alert variant="success">
          <h3 className="font-semibold mb-2">Check your email</h3>
          <p>Please check your email to verify your account.</p>
        </Alert>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-lg space-y-6"
    >
      {/* TODO: Global error display */}
      {globalError && <Alert variant="error">{globalError}</Alert>}

      {/* TODO: Full Name field */}
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Full Name
        </label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="John Doe"
          required
          autoComplete="name"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.fullName ? "border-red-500" : "border-gray-300"
          }`}
        />
        {/* TODO: Display error message */}
        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1">{errors.fullName[0]}</p>
        )}
      </div>

      {/* TODO: Email field */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="john@example.com"
          required
          autoComplete="email"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>
        )}
      </div>

      {/* TODO: Phone field (optional) */}
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone Number
          <span className="text-gray-400 text-xs ml-1">(Optional)</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+234 800 000 0000"
          autoComplete="tel"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.phone ? "border-red-500" : "border-gray-300"
          }`}
        />
        <p className="text-gray-500 text-xs mt-1">
          For transaction notifications
        </p>
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone[0]}</p>
        )}
      </div>

      {/* TODO: Password field with strength indicator */}
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Password
        </label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a strong password"
          required
          autoComplete="new-password"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>
        )}
        {/* TODO: Add PasswordStrength component */}
        <PasswordStrength password={formData.password} />
      </div>

      {/* TODO: Confirm Password field */}
      <div>
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Confirm Password
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
          required
          autoComplete="new-password"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.confirmPassword ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.confirmPassword && (
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword[0]}
          </p>
        )}
      </div>

      {/* TODO: Terms checkbox */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="terms"
          name="terms"
          required
          className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor="terms" className="text-sm text-gray-600">
          I agree to the{" "}
          <a href="/terms" className="text-blue-600 hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/privacy" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
        </label>
      </div>

      {/* TODO: Submit button with loading state */}
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3 px-4 rounded-lg text-white font-medium transition-colors ${
          isLoading
            ? "bg-blue-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {isLoading ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}

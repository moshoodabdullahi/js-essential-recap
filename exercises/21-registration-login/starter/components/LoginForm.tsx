"use client";

/**
 * Login Form - Starter Template
 *
 * TODO: Build a login form with:
 * - Email and password fields
 * - Remember me checkbox
 * - Forgot password link
 * - Error handling
 * - Loading state
 */

import { useState, FormEvent } from "react";
import { Alert } from "./Alert";
import { signInSchema, validateFormData, type SignInInput } from "../validations/auth";

/**
 * TODO: Define the form state interface
 */
interface FormState {
  email: string;
  password: string;
  rememberMe: boolean;
}

/**
 * TODO: Define initial form state
 */
const initialFormState: FormState = {
  email: "",
  password: "",
  rememberMe: false,
};

export function LoginForm() {
  /**
   * TODO: Set up state for:
   * - formData: FormState
   * - errors: Record<string, string[]>
   * - globalError: string | null
   * - isLoading: boolean
   */
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * TODO: Implement handleChange function
   *
   * - Handle both text inputs and checkbox
   * - Update the specific field in formData
   * - Clear any existing error for that field
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    // TODO: Update formData (handle checkbox vs text input)
    // TODO: Clear field error
  };

  /**
   * TODO: Implement handleSubmit function
   *
   * Steps:
   * 1. Prevent default form submission
   * 2. Clear previous errors
   * 3. Validate form data using signInSchema
   * 4. If validation fails, set errors
   * 5. If validation passes, simulate API call
   * 6. Handle success/error responses
   */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGlobalError(null);
    setErrors({});
    setIsLoading(true);

    // TODO: Validate form data
    const result = validateFormData(signInSchema, {
      email: formData.email,
      password: formData.password,
    });

    if (!result.success) {
      // TODO: Set errors from validation
      setIsLoading(false);
      return;
    }

    // TODO: Simulate API call (use setTimeout)
    // For demo purposes, you can simulate success/failure

    setIsLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-lg space-y-6"
    >
      {/* TODO: Global error display */}
      {globalError && <Alert variant="error">{globalError}</Alert>}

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

      {/* TODO: Password field */}
      <div className="space-y-1">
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
          placeholder="Enter your password"
          required
          autoComplete="current-password"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.password ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>
        )}
        {/* TODO: Forgot password link */}
        <div className="text-right">
          <a
            href="/forgot-password"
            className="text-sm text-blue-600 hover:underline"
          >
            Forgot password?
          </a>
        </div>
      </div>

      {/* TODO: Remember me checkbox */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="rememberMe"
          name="rememberMe"
          checked={formData.rememberMe}
          onChange={handleChange}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor="rememberMe" className="text-sm text-gray-600">
          Remember me for 30 days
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
        {isLoading ? "Signing In..." : "Sign In"}
      </button>

      {/* TODO: OAuth divider and buttons (optional) */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-gray-500">or continue with</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <span className="text-sm font-medium">Google</span>
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <span className="text-sm font-medium">Apple</span>
        </button>
      </div>
    </form>
  );
}

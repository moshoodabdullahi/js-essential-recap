"use client";

/**
 * ProfileForm Component - Starter Template
 *
 * TODO: Build a Client Component for editing user profile
 *
 * Requirements:
 * 1. Use useActionState hook to handle form state
 * 2. Display success/error messages from the server action
 * 3. Pre-populate form fields with current user data
 * 4. Show loading state while form is submitting
 *
 * Fields:
 * - Full Name (required)
 * - Email Address (required, email type)
 * - Phone Number (required, tel type)
 */

import { useActionState } from "react";
import { updateProfile } from "../../actions/user";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
}

interface ProfileFormProps {
  user: User;
}

// Initial state for useActionState
const initialState = {
  success: false,
  message: "",
};

export default function ProfileForm({ user }: ProfileFormProps) {
  /**
   * TODO: Use useActionState hook
   *
   * const [state, formAction, isPending] = useActionState(
   *   updateProfile,
   *   initialState
   * );
   */

  // Placeholder - replace with useActionState
  const state = initialState;
  const isPending = false;
  const formAction = (formData: FormData) => {
    console.log("Form submitted", formData);
  };

  return (
    <form action={formAction} className="space-y-6">
      {/* TODO: Display success/error message based on state */}
      {state.message && (
        <div
          className={`p-4 rounded-lg ${
            state.success
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {state.message}
        </div>
      )}

      {/* Full Name Field */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          defaultValue={user.name}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter your full name"
        />
      </div>

      {/* Email Field */}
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
          defaultValue={user.email}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter your email"
        />
      </div>

      {/* Phone Field */}
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Phone Number
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          defaultValue={user.phone}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter your phone number"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {/* TODO: Show loading state when isPending */}
        {isPending ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}

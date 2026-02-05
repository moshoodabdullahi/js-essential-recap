"use client";

import { Component, ReactNode } from "react";

/**
 * ErrorBoundary Component - Starter Template
 *
 * TODO: Create a reusable error boundary component that:
 * - Catches JavaScript errors in child components
 * - Displays a fallback UI when an error occurs
 * - Provides a retry mechanism to attempt recovery
 * - Logs errors for debugging/monitoring
 *
 * Requirements:
 * - Must be a class component (error boundaries can't be function components)
 * - Implement getDerivedStateFromError for updating state
 * - Implement componentDidCatch for logging
 * - Accept optional fallback prop for custom error UI
 * - Provide a reset/retry button
 */

/**
 * TODO: Define the Props interface
 *
 * Properties:
 * - children: ReactNode (required) - The wrapped content
 * - fallback?: ReactNode (optional) - Custom error UI
 */
interface Props {
  // Your code here
  children: ReactNode;
}

/**
 * TODO: Define the State interface
 *
 * Properties:
 * - hasError: boolean - Whether an error has occurred
 * - error?: Error (optional) - The actual error object
 */
interface State {
  // Your code here
  hasError: boolean;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    // TODO: Initialize state with hasError: false
    this.state = { hasError: false };
  }

  /**
   * TODO: Implement getDerivedStateFromError
   *
   * This static method is called when an error is thrown.
   * It should return the new state to trigger a re-render with error UI.
   *
   * @param error - The error that was thrown
   * @returns New state object with hasError: true and the error
   */
  static getDerivedStateFromError(error: Error): State {
    // Your code here
    return { hasError: false };
  }

  /**
   * TODO: Implement componentDidCatch
   *
   * This method is called after an error has been thrown.
   * Use it to log the error to an error reporting service.
   *
   * @param error - The error that was thrown
   * @param errorInfo - Additional information about the error
   */
  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // TODO: Log the error
    // In production, you would send this to a service like Sentry
    // console.error("ErrorBoundary caught:", error, errorInfo);
  }

  /**
   * TODO: Implement handleReset method
   *
   * This method resets the error state, allowing the component
   * to attempt rendering its children again.
   *
   * Hint: Use this.setState to set hasError back to false
   */
  handleReset = () => {
    // Your code here
  };

  render() {
    // TODO: Check if there's an error
    if (this.state.hasError) {
      // TODO: If fallback prop is provided, render it
      // Otherwise, render the default error UI

      // Default error UI (customize as needed):
      return (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg">
          <p className="font-medium">Something went wrong</p>
          {/* TODO: Add a retry button that calls handleReset */}
          <button
            onClick={this.handleReset}
            className="text-sm underline mt-2"
          >
            Try again
          </button>
        </div>
      );
    }

    // TODO: If no error, render children
    return this.props.children;
  }
}

/**
 * Bonus: Create a functional wrapper hook
 *
 * While error boundaries must be class components,
 * you can create a hook to make using them easier.
 *
 * TODO: Implement useErrorBoundary hook (optional)
 *
 * This hook could provide:
 * - A way to manually trigger errors
 * - Access to the current error state
 */
// export function useErrorBoundary() {
//   // This would need to be implemented with context
//   // to communicate with the ErrorBoundary class component
// }

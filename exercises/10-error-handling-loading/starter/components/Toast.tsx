"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";

/**
 * Toast Notification System - Starter Template
 *
 * TODO: Create a complete toast notification system with:
 * - Toast context for global access
 * - ToastProvider component to wrap the app
 * - useToast hook for consuming the context
 * - ToastContainer to render active toasts
 *
 * Requirements:
 * - Support multiple toast types (success, error, info)
 * - Auto-dismiss after configurable duration
 * - Allow manual dismissal
 * - Use useCallback to prevent unnecessary re-renders
 */

/**
 * TODO: Define the Toast interface
 *
 * Properties:
 * - id: string - Unique identifier for the toast
 * - message: string - The message to display
 * - type: "success" | "error" | "info" - The type of toast
 */
interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

/**
 * TODO: Define the ToastContextType interface
 *
 * Properties:
 * - toasts: Toast[] - Array of active toasts
 * - addToast: function to add a new toast
 * - removeToast: function to remove a toast by id
 */
interface ToastContextType {
  toasts: Toast[];
  addToast: (message: string, type: Toast["type"]) => void;
  removeToast: (id: string) => void;
}

/**
 * TODO: Create the ToastContext
 *
 * Initialize with null - we'll check for this in useToast
 */
const ToastContext = createContext<ToastContextType | null>(null);

/**
 * TODO: Implement ToastProvider component
 *
 * This component:
 * - Manages the toasts state array
 * - Provides addToast and removeToast functions
 * - Renders children and ToastContainer
 *
 * @param children - The app content to wrap
 */
interface ToastProviderProps {
  children: ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
  // TODO: Initialize toasts state as empty array
  const [toasts, setToasts] = useState<Toast[]>([]);

  /**
   * TODO: Implement addToast function
   *
   * Steps:
   * 1. Generate a unique ID (use Date.now().toString())
   * 2. Create the toast object
   * 3. Add it to the toasts array
   * 4. Set up auto-dismiss timer (5 seconds)
   *
   * Hint: Use useCallback to memoize this function
   */
  const addToast = useCallback((message: string, type: Toast["type"]) => {
    // Your code here
  }, []);

  /**
   * TODO: Implement removeToast function
   *
   * Filter out the toast with the given id from the array.
   *
   * Hint: Use useCallback to memoize this function
   */
  const removeToast = useCallback((id: string) => {
    // Your code here
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      {/* TODO: Render ToastContainer here */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
}

/**
 * TODO: Implement useToast hook
 *
 * This hook provides access to the toast context.
 * It should throw an error if used outside ToastProvider.
 */
export function useToast() {
  const context = useContext(ToastContext);
  // TODO: Check if context is null and throw error
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

/**
 * TODO: Implement ToastContainer component
 *
 * This component renders all active toasts.
 * Position them in the bottom-right corner of the screen.
 *
 * Requirements:
 * - Fixed position (bottom-right)
 * - Stack toasts vertically with spacing
 * - Different colors for different toast types
 * - Close button on each toast
 */
interface ToastContainerProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
}

function ToastContainer({ toasts, removeToast }: ToastContainerProps) {
  // TODO: Return null if no toasts
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {/* TODO: Map over toasts and render each one */}
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            p-4 rounded-lg shadow-lg flex items-center gap-3 min-w-[300px]
            ${/* TODO: Add conditional classes based on toast.type */ ""}
          `}
        >
          {/* TODO: Display message and close button */}
          <span className="flex-1">{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-white hover:text-gray-200"
            aria-label="Close notification"
          >
            {/* Close icon - X */}
          </button>
        </div>
      ))}
    </div>
  );
}

/**
 * Helper function to get toast background color class
 *
 * @param type - The toast type
 * @returns Tailwind CSS class for background color
 */
function getToastColorClass(type: Toast["type"]): string {
  switch (type) {
    case "success":
      return "bg-green-500 text-white";
    case "error":
      return "bg-red-500 text-white";
    case "info":
      return "bg-blue-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
}

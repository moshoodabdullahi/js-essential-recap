import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast } from "../starter/components/Toast";

// Test component that uses the toast hook
function TestComponent() {
  const { addToast, toasts } = useToast();

  return (
    <div>
      <button onClick={() => addToast("Success message", "success")}>
        Show Success
      </button>
      <button onClick={() => addToast("Error message", "error")}>
        Show Error
      </button>
      <button onClick={() => addToast("Info message", "info")}>
        Show Info
      </button>
      <div data-testid="toast-count">{toasts.length}</div>
    </div>
  );
}

describe("Toast System", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("ToastProvider", () => {
    it("should render children", () => {
      render(
        <ToastProvider>
          <div>Child content</div>
        </ToastProvider>
      );

      expect(screen.getByText("Child content")).toBeInTheDocument();
    });
  });

  describe("useToast hook", () => {
    it("should throw error when used outside ToastProvider", () => {
      // Suppress console.error for this test
      const spy = vi.spyOn(console, "error").mockImplementation(() => {});

      expect(() => {
        render(<TestComponent />);
      }).toThrow("useToast must be used within ToastProvider");

      spy.mockRestore();
    });

    it("should provide addToast and toasts", () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      expect(screen.getByText("Show Success")).toBeInTheDocument();
      expect(screen.getByTestId("toast-count")).toHaveTextContent("0");
    });
  });

  describe("Adding toasts", () => {
    it("should add a success toast", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      expect(screen.getByText("Success message")).toBeInTheDocument();
      expect(screen.getByTestId("toast-count")).toHaveTextContent("1");
    });

    it("should add an error toast", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Error"));
      });

      expect(screen.getByText("Error message")).toBeInTheDocument();
    });

    it("should add multiple toasts", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
        fireEvent.click(screen.getByText("Show Error"));
        fireEvent.click(screen.getByText("Show Info"));
      });

      expect(screen.getByTestId("toast-count")).toHaveTextContent("3");
    });
  });

  describe("Toast styling", () => {
    it("should have success styling for success toast", async () => {
      const { container } = render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      expect(container.querySelector(".bg-green-500")).toBeInTheDocument();
    });

    it("should have error styling for error toast", async () => {
      const { container } = render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Error"));
      });

      expect(container.querySelector(".bg-red-500")).toBeInTheDocument();
    });

    it("should have info styling for info toast", async () => {
      const { container } = render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Info"));
      });

      expect(container.querySelector(".bg-blue-500")).toBeInTheDocument();
    });
  });

  describe("Toast auto-dismiss", () => {
    it("should auto-dismiss toast after 5 seconds", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      expect(screen.getByText("Success message")).toBeInTheDocument();

      // Fast-forward 5 seconds
      await act(async () => {
        vi.advanceTimersByTime(5000);
      });

      expect(screen.queryByText("Success message")).not.toBeInTheDocument();
    });
  });

  describe("Toast manual dismiss", () => {
    it("should have a close button", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      const closeButton = screen.getByLabelText("Close notification");
      expect(closeButton).toBeInTheDocument();
    });

    it("should remove toast when close button is clicked", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      expect(screen.getByText("Success message")).toBeInTheDocument();

      await act(async () => {
        fireEvent.click(screen.getByLabelText("Close notification"));
      });

      expect(screen.queryByText("Success message")).not.toBeInTheDocument();
    });
  });

  describe("Toast container positioning", () => {
    it("should be positioned fixed at bottom-right", async () => {
      const { container } = render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      const toastContainer = container.querySelector(".fixed.bottom-4.right-4");
      expect(toastContainer).toBeInTheDocument();
    });

    it("should have high z-index", async () => {
      const { container } = render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      const toastContainer = container.querySelector(".z-50");
      expect(toastContainer).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should have role=alert on toasts", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    it("should have accessible close button", async () => {
      render(
        <ToastProvider>
          <TestComponent />
        </ToastProvider>
      );

      await act(async () => {
        fireEvent.click(screen.getByText("Show Success"));
      });

      const closeButton = screen.getByLabelText("Close notification");
      expect(closeButton).toBeInTheDocument();
    });
  });
});

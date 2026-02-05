import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Alert from "../starter/components/ui/Alert";

describe("Alert Component", () => {
  describe("Basic Rendering", () => {
    it("should render children content", () => {
      render(<Alert>Test message</Alert>);

      expect(screen.getByText("Test message")).toBeInTheDocument();
    });

    it("should have role alert for accessibility", () => {
      render(<Alert>Alert content</Alert>);

      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    it("should render with title", () => {
      render(<Alert title="Alert Title">Alert message</Alert>);

      expect(screen.getByText("Alert Title")).toBeInTheDocument();
      expect(screen.getByText("Alert message")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("should render success variant with green styling", () => {
      render(<Alert variant="success">Success!</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("bg-green-50");
      expect(alert).toHaveClass("text-green-800");
    });

    it("should render warning variant with yellow styling", () => {
      render(<Alert variant="warning">Warning!</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("bg-yellow-50");
      expect(alert).toHaveClass("text-yellow-800");
    });

    it("should render error variant with red styling", () => {
      render(<Alert variant="error">Error!</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("bg-red-50");
      expect(alert).toHaveClass("text-red-800");
    });

    it("should render info variant by default", () => {
      render(<Alert>Info message</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("bg-blue-50");
      expect(alert).toHaveClass("text-blue-800");
    });
  });

  describe("Icons", () => {
    it("should render an icon", () => {
      render(<Alert variant="success">Success with icon</Alert>);

      // Check for SVG element (icon)
      const alert = screen.getByRole("alert");
      const svg = alert.querySelector("svg");
      expect(svg).toBeInTheDocument();
    });

    it("should have different icons for each variant", () => {
      const { rerender } = render(<Alert variant="success">Test</Alert>);
      const successAlert = screen.getByRole("alert");
      const successIcon = successAlert.querySelector("svg");
      const successPath = successIcon?.querySelector("path")?.getAttribute("d");

      rerender(<Alert variant="error">Test</Alert>);
      const errorAlert = screen.getByRole("alert");
      const errorIcon = errorAlert.querySelector("svg");
      const errorPath = errorIcon?.querySelector("path")?.getAttribute("d");

      // Icons should have different paths
      expect(successPath).not.toBe(errorPath);
    });
  });

  describe("Dismissible", () => {
    it("should show dismiss button when dismissible", () => {
      render(
        <Alert dismissible onDismiss={() => {}}>
          Dismissible alert
        </Alert>
      );

      expect(
        screen.getByRole("button", { name: /dismiss/i })
      ).toBeInTheDocument();
    });

    it("should not show dismiss button when not dismissible", () => {
      render(<Alert>Not dismissible</Alert>);

      expect(
        screen.queryByRole("button", { name: /dismiss/i })
      ).not.toBeInTheDocument();
    });

    it("should call onDismiss when dismiss button is clicked", async () => {
      const user = userEvent.setup();
      const handleDismiss = vi.fn();

      render(
        <Alert dismissible onDismiss={handleDismiss}>
          Click to dismiss
        </Alert>
      );

      const dismissButton = screen.getByRole("button", { name: /dismiss/i });
      await user.click(dismissButton);

      expect(handleDismiss).toHaveBeenCalledTimes(1);
    });

    it("should not show dismiss button without onDismiss handler", () => {
      render(<Alert dismissible>No handler</Alert>);

      expect(
        screen.queryByRole("button", { name: /dismiss/i })
      ).not.toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("should accept additional className", () => {
      render(<Alert className="custom-class">Styled alert</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("custom-class");
    });

    it("should have rounded corners", () => {
      render(<Alert>Rounded alert</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("rounded-lg");
    });

    it("should have padding", () => {
      render(<Alert>Padded alert</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("p-4");
    });

    it("should have border", () => {
      render(<Alert>Bordered alert</Alert>);

      const alert = screen.getByRole("alert");
      expect(alert).toHaveClass("border");
    });
  });

  describe("Title Styling", () => {
    it("should render title with font-semibold", () => {
      render(<Alert title="Bold Title">Content</Alert>);

      const title = screen.getByText("Bold Title");
      expect(title).toHaveClass("font-semibold");
    });
  });
});

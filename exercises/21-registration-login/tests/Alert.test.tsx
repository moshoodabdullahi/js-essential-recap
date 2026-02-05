import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Alert } from "../starter/components/Alert";

describe("Alert Component", () => {
  it("should render children content", () => {
    render(<Alert>Test message</Alert>);
    expect(screen.getByText("Test message")).toBeInTheDocument();
  });

  it("should render with default info variant", () => {
    render(<Alert>Info message</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("bg-blue-50");
  });

  it("should render success variant correctly", () => {
    render(<Alert variant="success">Success message</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("bg-green-50");
    expect(alert).toHaveClass("text-green-800");
    expect(alert).toHaveClass("border-green-200");
  });

  it("should render error variant correctly", () => {
    render(<Alert variant="error">Error message</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("bg-red-50");
    expect(alert).toHaveClass("text-red-800");
    expect(alert).toHaveClass("border-red-200");
  });

  it("should render warning variant correctly", () => {
    render(<Alert variant="warning">Warning message</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("bg-yellow-50");
    expect(alert).toHaveClass("text-yellow-800");
    expect(alert).toHaveClass("border-yellow-200");
  });

  it("should apply additional className", () => {
    render(<Alert className="custom-class">Test</Alert>);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveClass("custom-class");
  });

  it("should render icon for each variant", () => {
    const { container: successContainer } = render(
      <Alert variant="success">Success</Alert>
    );
    expect(successContainer.querySelector("svg")).toBeInTheDocument();

    const { container: errorContainer } = render(
      <Alert variant="error">Error</Alert>
    );
    expect(errorContainer.querySelector("svg")).toBeInTheDocument();
  });

  it("should render complex children", () => {
    render(
      <Alert variant="success">
        <h3>Title</h3>
        <p>Description text</p>
      </Alert>
    );
    expect(screen.getByText("Title")).toBeInTheDocument();
    expect(screen.getByText("Description text")).toBeInTheDocument();
  });
});

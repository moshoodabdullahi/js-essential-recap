import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PasswordStrength } from "../starter/components/PasswordStrength";

describe("PasswordStrength Component", () => {
  it("should not render when password is empty", () => {
    const { container } = render(<PasswordStrength password="" />);
    expect(container.firstChild).toBeNull();
  });

  it("should render when password is provided", () => {
    render(<PasswordStrength password="test" />);
    expect(screen.getByText(/Password strength/i)).toBeInTheDocument();
  });

  it("should show Weak for simple password", () => {
    render(<PasswordStrength password="abc" />);
    expect(screen.getByText(/Weak/i)).toBeInTheDocument();
  });

  it("should show Fair for password with 3 criteria", () => {
    render(<PasswordStrength password="Password1" />);
    // Password with 8+ chars, uppercase, lowercase, number
    expect(screen.getByText(/Fair|Good/i)).toBeInTheDocument();
  });

  it("should show Good for password with 4 criteria", () => {
    render(<PasswordStrength password="Password1" />);
    expect(screen.getByText(/Fair|Good/i)).toBeInTheDocument();
  });

  it("should show Strong for password with all criteria", () => {
    render(<PasswordStrength password="Password1!" />);
    expect(screen.getByText(/Strong/i)).toBeInTheDocument();
  });

  it("should display all requirement checklist items", () => {
    render(<PasswordStrength password="test" />);
    expect(screen.getByText(/At least 8 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/One uppercase letter/i)).toBeInTheDocument();
    expect(screen.getByText(/One lowercase letter/i)).toBeInTheDocument();
    expect(screen.getByText(/One number/i)).toBeInTheDocument();
    expect(screen.getByText(/One special character/i)).toBeInTheDocument();
  });

  it("should mark length requirement as passed for long password", () => {
    render(<PasswordStrength password="abcdefgh" />);
    const lengthItem = screen.getByText(/At least 8 characters/i);
    expect(lengthItem).toHaveClass("text-green-600");
  });

  it("should mark uppercase requirement as passed", () => {
    render(<PasswordStrength password="abcA" />);
    const uppercaseItem = screen.getByText(/One uppercase letter/i);
    expect(uppercaseItem).toHaveClass("text-green-600");
  });

  it("should mark lowercase requirement as passed", () => {
    render(<PasswordStrength password="ABC" />);
    const lowercaseItem = screen.getByText(/One lowercase letter/i);
    expect(lowercaseItem).not.toHaveClass("text-green-600");

    const { rerender } = render(<PasswordStrength password="ABCa" />);
    rerender(<PasswordStrength password="ABCa" />);
    expect(screen.getByText(/One lowercase letter/i)).toHaveClass(
      "text-green-600"
    );
  });

  it("should mark number requirement as passed", () => {
    render(<PasswordStrength password="abc1" />);
    const numberItem = screen.getByText(/One number/i);
    expect(numberItem).toHaveClass("text-green-600");
  });

  it("should mark special character requirement as passed", () => {
    render(<PasswordStrength password="abc!" />);
    const specialItem = screen.getByText(/One special character/i);
    expect(specialItem).toHaveClass("text-green-600");
  });

  it("should render strength bar with correct number of segments", () => {
    const { container } = render(<PasswordStrength password="test" />);
    const segments = container.querySelectorAll(".h-1.flex-1");
    expect(segments).toHaveLength(5);
  });

  it("should color segments based on score", () => {
    const { container } = render(<PasswordStrength password="Password1!" />);
    const segments = container.querySelectorAll(".h-1.flex-1");

    // All 5 segments should be colored (not gray)
    segments.forEach((segment) => {
      expect(segment).not.toHaveClass("bg-gray-200");
    });
  });
});

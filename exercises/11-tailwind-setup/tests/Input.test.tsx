import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Input } from "../starter/components/Input";

describe("Input Component", () => {
  describe("Rendering", () => {
    it("should render label text", () => {
      render(<Input label="Email" name="email" />);
      expect(screen.getByText("Email")).toBeInTheDocument();
    });

    it("should render input element", () => {
      render(<Input label="Email" name="email" />);
      expect(screen.getByRole("textbox")).toBeInTheDocument();
    });

    it("should connect label to input via htmlFor", () => {
      render(<Input label="Email" name="email" />);
      const input = screen.getByRole("textbox");
      expect(input).toHaveAttribute("id", "email");
      expect(input).toHaveAttribute("name", "email");
    });
  });

  describe("Required Field", () => {
    it("should show asterisk when required", () => {
      render(<Input label="Email" name="email" required />);
      expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("should not show asterisk when not required", () => {
      render(<Input label="Email" name="email" />);
      expect(screen.queryByText("*")).not.toBeInTheDocument();
    });

    it("should have required attribute when required", () => {
      render(<Input label="Email" name="email" required />);
      expect(screen.getByRole("textbox")).toHaveAttribute("required");
    });
  });

  describe("Error State", () => {
    it("should display error message", () => {
      render(
        <Input label="Email" name="email" error="Invalid email format" />
      );
      expect(screen.getByText("Invalid email format")).toBeInTheDocument();
    });

    it("should apply error styles to input", () => {
      render(<Input label="Email" name="email" error="Error" />);
      const input = screen.getByRole("textbox");
      expect(input.className).toMatch(/border-red-500/);
    });

    it("should not show helper text when error is present", () => {
      render(
        <Input
          label="Email"
          name="email"
          error="Error"
          helperText="Enter your email"
        />
      );
      expect(screen.queryByText("Enter your email")).not.toBeInTheDocument();
    });
  });

  describe("Helper Text", () => {
    it("should display helper text when no error", () => {
      render(
        <Input label="Email" name="email" helperText="We'll never share your email" />
      );
      expect(
        screen.getByText("We'll never share your email")
      ).toBeInTheDocument();
    });
  });

  describe("Input Types", () => {
    it("should render text type by default", () => {
      render(<Input label="Name" name="name" />);
      expect(screen.getByRole("textbox")).toHaveAttribute("type", "text");
    });

    it("should render specified type", () => {
      render(<Input label="Email" name="email" type="email" />);
      expect(screen.getByRole("textbox")).toHaveAttribute("type", "email");
    });
  });

  describe("Disabled State", () => {
    it("should be disabled when disabled prop is true", () => {
      render(<Input label="Email" name="email" disabled />);
      expect(screen.getByRole("textbox")).toBeDisabled();
    });

    it("should apply disabled styles", () => {
      render(<Input label="Email" name="email" disabled />);
      const input = screen.getByRole("textbox");
      expect(input.className).toMatch(/cursor-not-allowed/);
      expect(input.className).toMatch(/opacity-60/);
    });
  });

  describe("Value and onChange", () => {
    it("should display value", () => {
      render(<Input label="Email" name="email" value="test@example.com" />);
      expect(screen.getByRole("textbox")).toHaveValue("test@example.com");
    });

    it("should call onChange when typing", () => {
      const handleChange = vi.fn();
      render(<Input label="Email" name="email" onChange={handleChange} />);
      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "test" },
      });
      expect(handleChange).toHaveBeenCalled();
    });
  });

  describe("Placeholder", () => {
    it("should display placeholder text", () => {
      render(
        <Input label="Email" name="email" placeholder="Enter your email" />
      );
      expect(screen.getByPlaceholderText("Enter your email")).toBeInTheDocument();
    });
  });

  describe("Base Styles", () => {
    it("should have full width", () => {
      render(<Input label="Email" name="email" />);
      const input = screen.getByRole("textbox");
      expect(input.className).toMatch(/w-full/);
    });

    it("should have rounded corners", () => {
      render(<Input label="Email" name="email" />);
      const input = screen.getByRole("textbox");
      expect(input.className).toMatch(/rounded-lg/);
    });

    it("should have focus styles", () => {
      render(<Input label="Email" name="email" />);
      const input = screen.getByRole("textbox");
      expect(input.className).toMatch(/focus:outline-none/);
      expect(input.className).toMatch(/focus:ring-2/);
    });
  });
});

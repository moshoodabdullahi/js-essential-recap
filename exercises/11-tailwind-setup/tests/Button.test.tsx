import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "../starter/components/Button";

describe("Button Component", () => {
  describe("Rendering", () => {
    it("should render children text", () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole("button")).toHaveTextContent("Click me");
    });

    it("should render as a button element", () => {
      render(<Button>Test</Button>);
      expect(screen.getByRole("button")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("should apply primary variant styles by default", () => {
      render(<Button>Primary</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/bg-blue-600/);
      expect(button.className).toMatch(/text-white/);
    });

    it("should apply secondary variant styles", () => {
      render(<Button variant="secondary">Secondary</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/bg-cyan-500/);
    });

    it("should apply outline variant styles", () => {
      render(<Button variant="outline">Outline</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/border-2/);
      expect(button.className).toMatch(/border-blue-600/);
    });

    it("should apply ghost variant styles", () => {
      render(<Button variant="ghost">Ghost</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/text-gray-600/);
    });
  });

  describe("Sizes", () => {
    it("should apply medium size by default", () => {
      render(<Button>Medium</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/px-4/);
      expect(button.className).toMatch(/py-2/);
    });

    it("should apply small size styles", () => {
      render(<Button size="sm">Small</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/px-3/);
      expect(button.className).toMatch(/text-sm/);
    });

    it("should apply large size styles", () => {
      render(<Button size="lg">Large</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/px-6/);
      expect(button.className).toMatch(/text-lg/);
    });
  });

  describe("Disabled State", () => {
    it("should apply disabled styles when disabled", () => {
      render(<Button disabled>Disabled</Button>);
      const button = screen.getByRole("button");
      expect(button).toBeDisabled();
      expect(button.className).toMatch(/opacity-50/);
      expect(button.className).toMatch(/cursor-not-allowed/);
    });

    it("should not be disabled by default", () => {
      render(<Button>Not Disabled</Button>);
      expect(screen.getByRole("button")).not.toBeDisabled();
    });
  });

  describe("Click Handler", () => {
    it("should call onClick when clicked", () => {
      const handleClick = vi.fn();
      render(<Button onClick={handleClick}>Click me</Button>);
      fireEvent.click(screen.getByRole("button"));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("should not call onClick when disabled", () => {
      const handleClick = vi.fn();
      render(
        <Button onClick={handleClick} disabled>
          Click me
        </Button>
      );
      fireEvent.click(screen.getByRole("button"));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Additional Props", () => {
    it("should apply custom className", () => {
      render(<Button className="custom-class">Custom</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/custom-class/);
    });

    it("should set button type", () => {
      render(<Button type="submit">Submit</Button>);
      expect(screen.getByRole("button")).toHaveAttribute("type", "submit");
    });
  });

  describe("Base Styles", () => {
    it("should have transition styles", () => {
      render(<Button>Transition</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/transition/);
    });

    it("should have rounded corners", () => {
      render(<Button>Rounded</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/rounded-lg/);
    });

    it("should have flex centering", () => {
      render(<Button>Centered</Button>);
      const button = screen.getByRole("button");
      expect(button.className).toMatch(/inline-flex/);
      expect(button.className).toMatch(/items-center/);
      expect(button.className).toMatch(/justify-center/);
    });
  });
});

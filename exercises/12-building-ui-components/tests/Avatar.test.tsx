import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Avatar from "../starter/components/ui/Avatar";

describe("Avatar Component", () => {
  describe("With Image", () => {
    it("should render an image when src is provided", () => {
      render(<Avatar src="/avatar.jpg" alt="John Doe" />);

      const img = screen.getByRole("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "/avatar.jpg");
      expect(img).toHaveAttribute("alt", "John Doe");
    });

    it("should use name as alt text when alt is not provided", () => {
      render(<Avatar src="/avatar.jpg" name="Jane Smith" />);

      const img = screen.getByRole("img");
      expect(img).toHaveAttribute("alt", "Jane Smith");
    });
  });

  describe("With Initials Fallback", () => {
    it("should display initials when no src is provided", () => {
      render(<Avatar name="John Doe" />);

      expect(screen.getByText("JD")).toBeInTheDocument();
    });

    it("should display single initial for single name", () => {
      render(<Avatar name="Jane" />);

      expect(screen.getByText("J")).toBeInTheDocument();
    });

    it("should display ? for empty name", () => {
      render(<Avatar name="" />);

      expect(screen.getByText("?")).toBeInTheDocument();
    });

    it("should display ? when no name is provided", () => {
      render(<Avatar />);

      expect(screen.getByText("?")).toBeInTheDocument();
    });

    it("should handle names with multiple words", () => {
      render(<Avatar name="Mary Jane Watson" />);

      // Should use first and last name initials
      expect(screen.getByText("MW")).toBeInTheDocument();
    });

    it("should handle names with extra whitespace", () => {
      render(<Avatar name="  John   Doe  " />);

      expect(screen.getByText("JD")).toBeInTheDocument();
    });
  });

  describe("Size Variants", () => {
    it("should apply small size classes", () => {
      render(<Avatar name="JD" size="sm" />);

      const avatar = screen.getByText("JD");
      expect(avatar).toHaveClass("w-8", "h-8");
    });

    it("should apply medium size classes (default)", () => {
      render(<Avatar name="JD" />);

      const avatar = screen.getByText("JD");
      expect(avatar).toHaveClass("w-10", "h-10");
    });

    it("should apply large size classes", () => {
      render(<Avatar name="JD" size="lg" />);

      const avatar = screen.getByText("JD");
      expect(avatar).toHaveClass("w-12", "h-12");
    });

    it("should apply extra large size classes", () => {
      render(<Avatar name="JD" size="xl" />);

      const avatar = screen.getByText("JD");
      expect(avatar).toHaveClass("w-16", "h-16");
    });
  });

  describe("Styling", () => {
    it("should be circular (rounded-full)", () => {
      render(<Avatar name="JD" />);

      const avatar = screen.getByText("JD");
      expect(avatar).toHaveClass("rounded-full");
    });

    it("should accept additional className", () => {
      render(<Avatar name="JD" className="custom-class" />);

      const avatar = screen.getByText("JD");
      expect(avatar).toHaveClass("custom-class");
    });
  });
});

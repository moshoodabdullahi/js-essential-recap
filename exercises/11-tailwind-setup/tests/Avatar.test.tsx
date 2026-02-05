import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Avatar } from "../starter/components/Avatar";

describe("Avatar Component", () => {
  describe("Rendering with Image", () => {
    it("should render image when src is provided", () => {
      render(
        <Avatar src="https://example.com/avatar.jpg" name="John Doe" />
      );
      const img = screen.getByRole("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", "https://example.com/avatar.jpg");
    });

    it("should use alt text from alt prop", () => {
      render(
        <Avatar
          src="https://example.com/avatar.jpg"
          name="John Doe"
          alt="User avatar"
        />
      );
      expect(screen.getByAltText("User avatar")).toBeInTheDocument();
    });

    it("should use name as alt text when alt not provided", () => {
      render(
        <Avatar src="https://example.com/avatar.jpg" name="John Doe" />
      );
      expect(screen.getByAltText("John Doe")).toBeInTheDocument();
    });
  });

  describe("Fallback with Initials", () => {
    it("should show initials when no image src", () => {
      render(<Avatar name="John Doe" />);
      expect(screen.getByText("JD")).toBeInTheDocument();
    });

    it("should show single initial for single name", () => {
      render(<Avatar name="John" />);
      expect(screen.getByText("J")).toBeInTheDocument();
    });

    it("should show first and last initials for multiple names", () => {
      render(<Avatar name="John Middle Doe" />);
      expect(screen.getByText("JD")).toBeInTheDocument();
    });

    it("should show initials when image fails to load", () => {
      render(
        <Avatar src="https://example.com/broken.jpg" name="Jane Smith" />
      );
      const img = screen.getByRole("img");
      fireEvent.error(img);
      expect(screen.getByText("JS")).toBeInTheDocument();
    });

    it("should uppercase initials", () => {
      render(<Avatar name="john doe" />);
      expect(screen.getByText("JD")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("should apply medium size by default", () => {
      render(<Avatar name="Test User" />);
      const avatar = screen.getByText("TU").parentElement;
      expect(avatar?.className).toMatch(/w-10/);
      expect(avatar?.className).toMatch(/h-10/);
    });

    it("should apply small size", () => {
      render(<Avatar name="Test User" size="sm" />);
      const avatar = screen.getByText("TU").parentElement;
      expect(avatar?.className).toMatch(/w-8/);
      expect(avatar?.className).toMatch(/h-8/);
    });

    it("should apply large size", () => {
      render(<Avatar name="Test User" size="lg" />);
      const avatar = screen.getByText("TU").parentElement;
      expect(avatar?.className).toMatch(/w-12/);
      expect(avatar?.className).toMatch(/h-12/);
    });

    it("should apply extra large size", () => {
      render(<Avatar name="Test User" size="xl" />);
      const avatar = screen.getByText("TU").parentElement;
      expect(avatar?.className).toMatch(/w-16/);
      expect(avatar?.className).toMatch(/h-16/);
    });
  });

  describe("Base Styles", () => {
    it("should be circular (rounded-full)", () => {
      render(<Avatar name="Test" />);
      const avatar = screen.getByText("T").parentElement;
      expect(avatar?.className).toMatch(/rounded-full/);
    });

    it("should have overflow hidden", () => {
      render(<Avatar name="Test" />);
      const avatar = screen.getByText("T").parentElement;
      expect(avatar?.className).toMatch(/overflow-hidden/);
    });

    it("should have background color", () => {
      render(<Avatar name="Test" />);
      const avatar = screen.getByText("T").parentElement;
      expect(avatar?.className).toMatch(/bg-gray-200/);
    });

    it("should center content", () => {
      render(<Avatar name="Test" />);
      const avatar = screen.getByText("T").parentElement;
      expect(avatar?.className).toMatch(/flex/);
      expect(avatar?.className).toMatch(/items-center/);
      expect(avatar?.className).toMatch(/justify-center/);
    });
  });

  describe("Custom ClassName", () => {
    it("should apply custom className", () => {
      render(<Avatar name="Test" className="custom-avatar" />);
      const avatar = screen.getByText("T").parentElement;
      expect(avatar?.className).toMatch(/custom-avatar/);
    });
  });
});

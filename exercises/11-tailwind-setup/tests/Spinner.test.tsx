import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Spinner } from "../starter/components/Spinner";

describe("Spinner Component", () => {
  describe("Rendering", () => {
    it("should render with status role", () => {
      render(<Spinner />);
      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("should have loading aria-label", () => {
      render(<Spinner />);
      expect(screen.getByLabelText("Loading")).toBeInTheDocument();
    });
  });

  describe("Sizes", () => {
    it("should apply medium size by default", () => {
      render(<Spinner />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/w-6/);
      expect(spinner.className).toMatch(/h-6/);
    });

    it("should apply small size", () => {
      render(<Spinner size="sm" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/w-4/);
      expect(spinner.className).toMatch(/h-4/);
    });

    it("should apply large size", () => {
      render(<Spinner size="lg" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/w-8/);
      expect(spinner.className).toMatch(/h-8/);
    });

    it("should apply extra large size", () => {
      render(<Spinner size="xl" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/w-12/);
      expect(spinner.className).toMatch(/h-12/);
    });
  });

  describe("Colors", () => {
    it("should apply primary color by default", () => {
      render(<Spinner />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/border-blue/);
    });

    it("should apply secondary color", () => {
      render(<Spinner color="secondary" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/border-cyan/);
    });

    it("should apply white color", () => {
      render(<Spinner color="white" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/border-white/);
    });

    it("should apply gray color", () => {
      render(<Spinner color="gray" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/border-gray/);
    });
  });

  describe("Animation", () => {
    it("should have spin animation", () => {
      render(<Spinner />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/animate-spin/);
    });
  });

  describe("Base Styles", () => {
    it("should be circular (rounded-full)", () => {
      render(<Spinner />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/rounded-full/);
    });

    it("should have border", () => {
      render(<Spinner />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/border-/);
    });
  });

  describe("Custom ClassName", () => {
    it("should apply custom className", () => {
      render(<Spinner className="custom-spinner" />);
      const spinner = screen.getByRole("status");
      expect(spinner.className).toMatch(/custom-spinner/);
    });
  });
});

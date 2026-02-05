import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "../starter/components/Card";

describe("Card Component", () => {
  describe("Rendering", () => {
    it("should render children content", () => {
      render(<Card>Card content</Card>);
      expect(screen.getByText("Card content")).toBeInTheDocument();
    });

    it("should render as a div element", () => {
      render(<Card>Content</Card>);
      expect(screen.getByText("Content").tagName).toBe("DIV");
    });
  });

  describe("Variants", () => {
    it("should apply default variant styles", () => {
      render(<Card>Default</Card>);
      const card = screen.getByText("Default");
      expect(card.className).toMatch(/shadow-sm/);
    });

    it("should apply elevated variant styles", () => {
      render(<Card variant="elevated">Elevated</Card>);
      const card = screen.getByText("Elevated");
      expect(card.className).toMatch(/shadow-lg/);
      expect(card.className).toMatch(/hover:shadow-xl/);
      expect(card.className).toMatch(/transition-shadow/);
    });

    it("should apply bordered variant styles", () => {
      render(<Card variant="bordered">Bordered</Card>);
      const card = screen.getByText("Bordered");
      expect(card.className).toMatch(/border/);
      expect(card.className).toMatch(/border-gray-200/);
    });
  });

  describe("Padding", () => {
    it("should apply medium padding by default", () => {
      render(<Card>Medium Padding</Card>);
      const card = screen.getByText("Medium Padding");
      expect(card.className).toMatch(/p-6/);
    });

    it("should apply no padding when specified", () => {
      render(<Card padding="none">No Padding</Card>);
      const card = screen.getByText("No Padding");
      expect(card.className).toMatch(/p-0/);
    });

    it("should apply small padding", () => {
      render(<Card padding="sm">Small Padding</Card>);
      const card = screen.getByText("Small Padding");
      expect(card.className).toMatch(/p-4/);
    });

    it("should apply large padding", () => {
      render(<Card padding="lg">Large Padding</Card>);
      const card = screen.getByText("Large Padding");
      expect(card.className).toMatch(/p-8/);
    });
  });

  describe("Base Styles", () => {
    it("should have white background", () => {
      render(<Card>White BG</Card>);
      const card = screen.getByText("White BG");
      expect(card.className).toMatch(/bg-white/);
    });

    it("should have rounded corners", () => {
      render(<Card>Rounded</Card>);
      const card = screen.getByText("Rounded");
      expect(card.className).toMatch(/rounded-xl/);
    });
  });

  describe("Custom ClassName", () => {
    it("should apply custom className", () => {
      render(<Card className="custom-card">Custom</Card>);
      const card = screen.getByText("Custom");
      expect(card.className).toMatch(/custom-card/);
    });
  });
});

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "../starter/components/Badge";

describe("Badge Component", () => {
  describe("Rendering", () => {
    it("should render children text", () => {
      render(<Badge>Active</Badge>);
      expect(screen.getByText("Active")).toBeInTheDocument();
    });

    it("should render as a span element", () => {
      render(<Badge>Status</Badge>);
      expect(screen.getByText("Status").tagName).toBe("SPAN");
    });
  });

  describe("Variants", () => {
    it("should apply neutral variant by default", () => {
      render(<Badge>Neutral</Badge>);
      const badge = screen.getByText("Neutral");
      expect(badge.className).toMatch(/bg-gray-100/);
      expect(badge.className).toMatch(/text-gray-800/);
    });

    it("should apply success variant styles", () => {
      render(<Badge variant="success">Completed</Badge>);
      const badge = screen.getByText("Completed");
      expect(badge.className).toMatch(/bg-green-100/);
      expect(badge.className).toMatch(/text-green-800/);
    });

    it("should apply warning variant styles", () => {
      render(<Badge variant="warning">Pending</Badge>);
      const badge = screen.getByText("Pending");
      expect(badge.className).toMatch(/bg-yellow-100/);
      expect(badge.className).toMatch(/text-yellow-800/);
    });

    it("should apply danger variant styles", () => {
      render(<Badge variant="danger">Failed</Badge>);
      const badge = screen.getByText("Failed");
      expect(badge.className).toMatch(/bg-red-100/);
      expect(badge.className).toMatch(/text-red-800/);
    });

    it("should apply info variant styles", () => {
      render(<Badge variant="info">Info</Badge>);
      const badge = screen.getByText("Info");
      expect(badge.className).toMatch(/bg-blue-100/);
      expect(badge.className).toMatch(/text-blue-800/);
    });
  });

  describe("Sizes", () => {
    it("should apply medium size by default", () => {
      render(<Badge>Medium</Badge>);
      const badge = screen.getByText("Medium");
      expect(badge.className).toMatch(/px-2\.5/);
      expect(badge.className).toMatch(/py-1/);
      expect(badge.className).toMatch(/text-sm/);
    });

    it("should apply small size styles", () => {
      render(<Badge size="sm">Small</Badge>);
      const badge = screen.getByText("Small");
      expect(badge.className).toMatch(/px-2/);
      expect(badge.className).toMatch(/py-0\.5/);
      expect(badge.className).toMatch(/text-xs/);
    });
  });

  describe("Base Styles", () => {
    it("should be inline-flex", () => {
      render(<Badge>Inline</Badge>);
      const badge = screen.getByText("Inline");
      expect(badge.className).toMatch(/inline-flex/);
    });

    it("should have rounded-full", () => {
      render(<Badge>Round</Badge>);
      const badge = screen.getByText("Round");
      expect(badge.className).toMatch(/rounded-full/);
    });

    it("should have font-medium", () => {
      render(<Badge>Bold</Badge>);
      const badge = screen.getByText("Bold");
      expect(badge.className).toMatch(/font-medium/);
    });
  });

  describe("Custom ClassName", () => {
    it("should apply custom className", () => {
      render(<Badge className="custom-badge">Custom</Badge>);
      const badge = screen.getByText("Custom");
      expect(badge.className).toMatch(/custom-badge/);
    });
  });
});

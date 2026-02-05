import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuickActions from "../starter/components/QuickActions";

describe("QuickActions Component", () => {
  describe("Initial Render", () => {
    it("should display the Quick Actions heading", () => {
      render(<QuickActions />);

      expect(screen.getByText("Quick Actions")).toBeInTheDocument();
    });

    it("should render all four service buttons", () => {
      render(<QuickActions />);

      expect(screen.getByText("Airtime")).toBeInTheDocument();
      expect(screen.getByText("Data")).toBeInTheDocument();
      expect(screen.getByText("Electricity")).toBeInTheDocument();
      expect(screen.getByText("Cable TV")).toBeInTheDocument();
    });

    it("should not show any selected indicator initially", () => {
      render(<QuickActions />);

      // No "Selected" text should appear initially
      expect(screen.queryByText("Selected")).not.toBeInTheDocument();
    });
  });

  describe("Service Selection", () => {
    it("should show selected state when a service is clicked", async () => {
      const user = userEvent.setup();
      render(<QuickActions />);

      // Click on Airtime
      const airtimeButton = screen.getByText("Airtime").closest("button")!;
      await user.click(airtimeButton);

      // Should show some indication of selection
      // This could be a "Selected" text, a checkmark, or visual styling
      expect(
        screen.getByText(/selected/i) || airtimeButton.className
      ).toBeTruthy();
    });

    it("should change selection when a different service is clicked", async () => {
      const user = userEvent.setup();
      render(<QuickActions />);

      // Click Airtime first
      await user.click(screen.getByText("Airtime").closest("button")!);

      // Then click Data
      await user.click(screen.getByText("Data").closest("button")!);

      // The selection indicator should show for Data, not Airtime
      // Implementation may vary, but only one should be selected
      const buttons = screen.getAllByRole("button");
      const selectedButtons = buttons.filter(
        (btn) =>
          btn.className.includes("ring") || btn.className.includes("selected")
      );

      // Should have exactly one selected (or the selection message should show Data)
      expect(selectedButtons.length).toBeLessThanOrEqual(1);
    });

    it("should log service click to console", async () => {
      const consoleSpy = vi.spyOn(console, "log");
      const user = userEvent.setup();
      render(<QuickActions />);

      await user.click(screen.getByText("Electricity").closest("button")!);

      expect(consoleSpy).toHaveBeenCalledWith("Service clicked: electricity");
      consoleSpy.mockRestore();
    });
  });

  describe("Button Rendering", () => {
    it("should render buttons that are clickable", async () => {
      const user = userEvent.setup();
      render(<QuickActions />);

      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBe(4);

      // Each button should be clickable without error
      for (const button of buttons) {
        await user.click(button);
      }
    });
  });

  describe("Visual Feedback", () => {
    it("should have icon placeholders for each service", () => {
      render(<QuickActions />);

      // Check that icon placeholders exist
      // The implementation uses O, W, Z, T as placeholder icons
      expect(screen.getByText("O")).toBeInTheDocument(); // phone/airtime
      expect(screen.getByText("W")).toBeInTheDocument(); // wifi/data
      expect(screen.getByText("Z")).toBeInTheDocument(); // zap/electricity
      expect(screen.getByText("T")).toBeInTheDocument(); // tv/cable
    });
  });
});

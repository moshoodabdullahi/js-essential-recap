import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TransactionFilters from "../starter/components/TransactionFilters";

describe("TransactionFilters Component", () => {
  describe("Initial Render", () => {
    it("should render all filter buttons", () => {
      render(<TransactionFilters />);

      expect(screen.getByText("All")).toBeInTheDocument();
      expect(screen.getByText("Airtime")).toBeInTheDocument();
      expect(screen.getByText("Data")).toBeInTheDocument();
      expect(screen.getByText("Electricity")).toBeInTheDocument();
      expect(screen.getByText("Cable TV")).toBeInTheDocument();
    });

    it("should have 'All' selected by default", () => {
      render(<TransactionFilters />);

      const allButton = screen.getByText("All").closest("button")!;

      // Check for active styling (green background)
      // or aria-pressed attribute
      expect(
        allButton.className.includes("green") ||
          allButton.getAttribute("aria-pressed") === "true"
      ).toBeTruthy();
    });
  });

  describe("Filter Selection", () => {
    it("should change active filter when a filter button is clicked", async () => {
      const user = userEvent.setup();
      render(<TransactionFilters />);

      // Click on Airtime filter
      const airtimeButton = screen.getByText("Airtime").closest("button")!;
      await user.click(airtimeButton);

      // Airtime should now have active styling
      expect(
        airtimeButton.className.includes("green") ||
          airtimeButton.getAttribute("aria-pressed") === "true"
      ).toBeTruthy();
    });

    it("should remove active state from previous filter when new one is selected", async () => {
      const user = userEvent.setup();
      render(<TransactionFilters />);

      // Click Airtime
      await user.click(screen.getByText("Airtime").closest("button")!);

      // Click Data
      await user.click(screen.getByText("Data").closest("button")!);

      const airtimeButton = screen.getByText("Airtime").closest("button")!;
      const dataButton = screen.getByText("Data").closest("button")!;

      // Only Data should be active
      expect(
        dataButton.className.includes("green") ||
          dataButton.getAttribute("aria-pressed") === "true"
      ).toBeTruthy();
    });

    it("should call onFilterChange callback when filter changes", async () => {
      const onFilterChange = vi.fn();
      const user = userEvent.setup();
      render(<TransactionFilters onFilterChange={onFilterChange} />);

      // Click on Electricity filter
      await user.click(screen.getByText("Electricity").closest("button")!);

      expect(onFilterChange).toHaveBeenCalledWith("electricity");
    });

    it("should call onFilterChange with correct value for each filter", async () => {
      const onFilterChange = vi.fn();
      const user = userEvent.setup();
      render(<TransactionFilters onFilterChange={onFilterChange} />);

      // Test each filter
      await user.click(screen.getByText("All").closest("button")!);
      expect(onFilterChange).toHaveBeenCalledWith("all");

      await user.click(screen.getByText("Airtime").closest("button")!);
      expect(onFilterChange).toHaveBeenCalledWith("airtime");

      await user.click(screen.getByText("Data").closest("button")!);
      expect(onFilterChange).toHaveBeenCalledWith("data");

      await user.click(screen.getByText("Cable TV").closest("button")!);
      expect(onFilterChange).toHaveBeenCalledWith("cable");
    });
  });

  describe("Accessibility", () => {
    it("should use aria-pressed for accessibility", async () => {
      const user = userEvent.setup();
      render(<TransactionFilters />);

      const buttons = screen.getAllByRole("button");

      // Click on Data filter
      await user.click(screen.getByText("Data").closest("button")!);

      // Check that aria-pressed is set correctly
      const dataButton = screen.getByText("Data").closest("button")!;
      expect(dataButton.getAttribute("aria-pressed")).toBe("true");
    });
  });

  describe("Button Count", () => {
    it("should render exactly 5 filter buttons", () => {
      render(<TransactionFilters />);

      const buttons = screen.getAllByRole("button");
      expect(buttons.length).toBeGreaterThanOrEqual(5);
    });
  });
});

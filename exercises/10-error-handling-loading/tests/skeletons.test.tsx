import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import {
  WalletCardSkeleton,
  TransactionItemSkeleton,
  ServiceCardSkeleton,
  TableSkeleton,
  CardSkeleton,
  StatsSkeleton,
  TransactionListSkeleton,
} from "../starter/components/skeletons";

describe("Skeleton Components", () => {
  describe("WalletCardSkeleton", () => {
    it("should render without crashing", () => {
      render(<WalletCardSkeleton />);
      const skeleton = document.querySelector(".animate-pulse");
      expect(skeleton).toBeInTheDocument();
    });

    it("should have animate-pulse class for loading animation", () => {
      const { container } = render(<WalletCardSkeleton />);
      expect(container.querySelector(".animate-pulse")).toBeInTheDocument();
    });

    it("should have proper structure with placeholder elements", () => {
      const { container } = render(<WalletCardSkeleton />);
      // Should have gray placeholder elements
      const placeholders = container.querySelectorAll(".bg-gray-200");
      expect(placeholders.length).toBeGreaterThan(0);
    });
  });

  describe("TransactionItemSkeleton", () => {
    it("should render without crashing", () => {
      render(<TransactionItemSkeleton />);
      const skeleton = document.querySelector(".animate-pulse");
      expect(skeleton).toBeInTheDocument();
    });

    it("should have circular avatar placeholder", () => {
      const { container } = render(<TransactionItemSkeleton />);
      const avatar = container.querySelector(".rounded-full");
      expect(avatar).toBeInTheDocument();
    });

    it("should have flex layout for left and right sections", () => {
      const { container } = render(<TransactionItemSkeleton />);
      expect(container.querySelector(".justify-between")).toBeInTheDocument();
    });
  });

  describe("ServiceCardSkeleton", () => {
    it("should render without crashing", () => {
      render(<ServiceCardSkeleton />);
      const skeleton = document.querySelector(".animate-pulse");
      expect(skeleton).toBeInTheDocument();
    });

    it("should have centered content", () => {
      const { container } = render(<ServiceCardSkeleton />);
      expect(container.querySelector(".items-center")).toBeInTheDocument();
    });
  });

  describe("TableSkeleton", () => {
    it("should render without crashing", () => {
      render(<TableSkeleton />);
      const skeleton = document.querySelector(".overflow-hidden");
      expect(skeleton).toBeInTheDocument();
    });

    it("should render default 5 rows", () => {
      const { container } = render(<TableSkeleton />);
      // Count rows (excluding header)
      const rows = container.querySelectorAll(".border-t");
      expect(rows.length).toBe(5);
    });

    it("should render custom number of rows", () => {
      const { container } = render(<TableSkeleton rows={3} />);
      const rows = container.querySelectorAll(".border-t");
      expect(rows.length).toBe(3);
    });

    it("should have header row with different background", () => {
      const { container } = render(<TableSkeleton />);
      expect(container.querySelector(".bg-gray-50")).toBeInTheDocument();
    });
  });

  describe("CardSkeleton", () => {
    it("should render without crashing", () => {
      render(<CardSkeleton />);
      const skeleton = document.querySelector(".animate-pulse");
      expect(skeleton).toBeInTheDocument();
    });

    it("should have rounded corners and shadow", () => {
      const { container } = render(<CardSkeleton />);
      expect(container.querySelector(".rounded-lg")).toBeInTheDocument();
      expect(container.querySelector(".shadow")).toBeInTheDocument();
    });
  });

  describe("StatsSkeleton", () => {
    it("should render without crashing", () => {
      render(<StatsSkeleton />);
      const grid = document.querySelector(".grid");
      expect(grid).toBeInTheDocument();
    });

    it("should render 3 card skeletons", () => {
      const { container } = render(<StatsSkeleton />);
      const cards = container.querySelectorAll(".shadow");
      expect(cards.length).toBe(3);
    });

    it("should have responsive grid layout", () => {
      const { container } = render(<StatsSkeleton />);
      expect(container.querySelector(".md\\:grid-cols-3")).toBeInTheDocument();
    });
  });

  describe("TransactionListSkeleton", () => {
    it("should render without crashing", () => {
      render(<TransactionListSkeleton />);
      const list = document.querySelector(".space-y-3");
      expect(list).toBeInTheDocument();
    });

    it("should render default 5 items", () => {
      const { container } = render(<TransactionListSkeleton />);
      const items = container.querySelectorAll(".justify-between");
      expect(items.length).toBe(5);
    });

    it("should render custom number of items", () => {
      const { container } = render(<TransactionListSkeleton count={3} />);
      const items = container.querySelectorAll(".justify-between");
      expect(items.length).toBe(3);
    });
  });
});

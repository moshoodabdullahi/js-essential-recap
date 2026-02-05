import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Checkbox from "../starter/components/ui/Checkbox";

describe("Checkbox Component", () => {
  describe("Basic Rendering", () => {
    it("should render a checkbox input", () => {
      render(<Checkbox />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeInTheDocument();
    });

    it("should render with label", () => {
      render(<Checkbox label="Accept terms" />);

      expect(screen.getByText("Accept terms")).toBeInTheDocument();
    });

    it("should render with description", () => {
      render(
        <Checkbox label="Subscribe" description="Get weekly updates" />
      );

      expect(screen.getByText("Subscribe")).toBeInTheDocument();
      expect(screen.getByText("Get weekly updates")).toBeInTheDocument();
    });
  });

  describe("Interaction", () => {
    it("should toggle when clicked", async () => {
      const user = userEvent.setup();
      render(<Checkbox label="Toggle me" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).not.toBeChecked();

      await user.click(checkbox);
      expect(checkbox).toBeChecked();

      await user.click(checkbox);
      expect(checkbox).not.toBeChecked();
    });

    it("should toggle when label is clicked", async () => {
      const user = userEvent.setup();
      render(<Checkbox label="Click my label" />);

      const label = screen.getByText("Click my label");
      const checkbox = screen.getByRole("checkbox");

      await user.click(label);
      expect(checkbox).toBeChecked();
    });

    it("should call onChange when toggled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox label="Test" onChange={handleChange} />);

      const checkbox = screen.getByRole("checkbox");
      await user.click(checkbox);

      expect(handleChange).toHaveBeenCalledTimes(1);
    });
  });

  describe("Controlled Mode", () => {
    it("should respect checked prop", () => {
      render(<Checkbox checked={true} onChange={() => {}} />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeChecked();
    });

    it("should respect defaultChecked prop", () => {
      render(<Checkbox defaultChecked={true} />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeChecked();
    });
  });

  describe("Disabled State", () => {
    it("should be disabled when disabled prop is true", () => {
      render(<Checkbox label="Disabled" disabled />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toBeDisabled();
    });

    it("should not toggle when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<Checkbox label="Disabled" disabled onChange={handleChange} />);

      const checkbox = screen.getByRole("checkbox");
      await user.click(checkbox);

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Error State", () => {
    it("should display error message", () => {
      render(<Checkbox label="Required" error="This field is required" />);

      expect(screen.getByText("This field is required")).toBeInTheDocument();
    });

    it("should have aria-invalid when error is present", () => {
      render(<Checkbox error="Error message" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("aria-invalid", "true");
    });

    it("should have role alert on error message", () => {
      render(<Checkbox error="Error message" />);

      const errorMessage = screen.getByRole("alert");
      expect(errorMessage).toHaveTextContent("Error message");
    });
  });

  describe("Required Indicator", () => {
    it("should show asterisk when required", () => {
      render(<Checkbox label="Required field" required />);

      expect(screen.getByText("*")).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should associate label with checkbox via htmlFor", () => {
      render(<Checkbox id="my-checkbox" label="My checkbox" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("id", "my-checkbox");
    });

    it("should have aria-describedby pointing to error", () => {
      render(<Checkbox id="test" error="Error text" />);

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("aria-describedby", "test-error");
    });

    it("should have aria-describedby pointing to description when no error", () => {
      render(
        <Checkbox id="test" label="Label" description="Description text" />
      );

      const checkbox = screen.getByRole("checkbox");
      expect(checkbox).toHaveAttribute("aria-describedby", "test-description");
    });
  });
});

import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProfileForm from "../starter/components/settings/ProfileForm";

// Mock user data
const mockUser = {
  id: "user-1",
  name: "John Doe",
  email: "john@example.com",
  phone: "08012345678",
};

describe("ProfileForm Component", () => {
  describe("Initial Render", () => {
    it("should render all form fields", () => {
      render(<ProfileForm user={mockUser} />);

      expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    });

    it("should pre-populate fields with user data", () => {
      render(<ProfileForm user={mockUser} />);

      expect(screen.getByDisplayValue(mockUser.name)).toBeInTheDocument();
      expect(screen.getByDisplayValue(mockUser.email)).toBeInTheDocument();
      expect(screen.getByDisplayValue(mockUser.phone)).toBeInTheDocument();
    });

    it("should render a submit button", () => {
      render(<ProfileForm user={mockUser} />);

      expect(
        screen.getByRole("button", { name: /save changes/i })
      ).toBeInTheDocument();
    });

    it("should not show any messages initially", () => {
      render(<ProfileForm user={mockUser} />);

      // No success or error messages should be visible initially
      expect(screen.queryByText(/updated successfully/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/error/i)).not.toBeInTheDocument();
    });
  });

  describe("Form Fields", () => {
    it("should have name field as required", () => {
      render(<ProfileForm user={mockUser} />);

      const nameInput = screen.getByLabelText(/full name/i);
      expect(nameInput).toBeRequired();
    });

    it("should have email field as required", () => {
      render(<ProfileForm user={mockUser} />);

      const emailInput = screen.getByLabelText(/email/i);
      expect(emailInput).toBeRequired();
    });

    it("should have phone field as required", () => {
      render(<ProfileForm user={mockUser} />);

      const phoneInput = screen.getByLabelText(/phone/i);
      expect(phoneInput).toBeRequired();
    });

    it("should have correct input types", () => {
      render(<ProfileForm user={mockUser} />);

      const emailInput = screen.getByLabelText(/email/i);
      const phoneInput = screen.getByLabelText(/phone/i);

      expect(emailInput).toHaveAttribute("type", "email");
      expect(phoneInput).toHaveAttribute("type", "tel");
    });
  });

  describe("User Interaction", () => {
    it("should allow editing the name field", async () => {
      const user = userEvent.setup();
      render(<ProfileForm user={mockUser} />);

      const nameInput = screen.getByLabelText(/full name/i);
      await user.clear(nameInput);
      await user.type(nameInput, "Jane Doe");

      expect(nameInput).toHaveValue("Jane Doe");
    });

    it("should allow editing the email field", async () => {
      const user = userEvent.setup();
      render(<ProfileForm user={mockUser} />);

      const emailInput = screen.getByLabelText(/email/i);
      await user.clear(emailInput);
      await user.type(emailInput, "jane@example.com");

      expect(emailInput).toHaveValue("jane@example.com");
    });

    it("should allow editing the phone field", async () => {
      const user = userEvent.setup();
      render(<ProfileForm user={mockUser} />);

      const phoneInput = screen.getByLabelText(/phone/i);
      await user.clear(phoneInput);
      await user.type(phoneInput, "09012345678");

      expect(phoneInput).toHaveValue("09012345678");
    });
  });

  describe("Different User Data", () => {
    it("should work with different user data", () => {
      const differentUser = {
        id: "user-2",
        name: "Jane Smith",
        email: "jane@company.com",
        phone: "09087654321",
      };

      render(<ProfileForm user={differentUser} />);

      expect(screen.getByDisplayValue(differentUser.name)).toBeInTheDocument();
      expect(screen.getByDisplayValue(differentUser.email)).toBeInTheDocument();
      expect(screen.getByDisplayValue(differentUser.phone)).toBeInTheDocument();
    });
  });
});

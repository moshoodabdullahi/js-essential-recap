import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "../starter/components/LoginForm";

describe("LoginForm Component", () => {
  beforeEach(() => {
    render(<LoginForm />);
  });

  describe("Initial State", () => {
    it("should render email input", () => {
      expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    });

    it("should render password input", () => {
      expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument();
    });

    it("should render remember me checkbox", () => {
      expect(
        screen.getByRole("checkbox", { name: /Remember me/i })
      ).toBeInTheDocument();
    });

    it("should render forgot password link", () => {
      expect(screen.getByText(/Forgot password/i)).toBeInTheDocument();
    });

    it("should render sign in button", () => {
      expect(
        screen.getByRole("button", { name: /Sign In/i })
      ).toBeInTheDocument();
    });

    it("should have empty inputs initially", () => {
      expect(screen.getByLabelText(/Email Address/i)).toHaveValue("");
      expect(screen.getByLabelText(/^Password$/i)).toHaveValue("");
    });

    it("should have remember me unchecked initially", () => {
      expect(
        screen.getByRole("checkbox", { name: /Remember me/i })
      ).not.toBeChecked();
    });
  });

  describe("Form Input", () => {
    it("should update email on input", async () => {
      const user = userEvent.setup();
      const input = screen.getByLabelText(/Email Address/i);

      await user.type(input, "john@example.com");
      expect(input).toHaveValue("john@example.com");
    });

    it("should update password on input", async () => {
      const user = userEvent.setup();
      const input = screen.getByLabelText(/^Password$/i);

      await user.type(input, "password123");
      expect(input).toHaveValue("password123");
    });

    it("should toggle remember me checkbox", async () => {
      const user = userEvent.setup();
      const checkbox = screen.getByRole("checkbox", { name: /Remember me/i });

      expect(checkbox).not.toBeChecked();
      await user.click(checkbox);
      expect(checkbox).toBeChecked();
      await user.click(checkbox);
      expect(checkbox).not.toBeChecked();
    });
  });

  describe("Form Validation", () => {
    it("should show error for invalid email on submit", async () => {
      const user = userEvent.setup();

      await user.type(
        screen.getByLabelText(/Email Address/i),
        "invalid-email"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "password123");
      await user.click(screen.getByRole("button", { name: /Sign In/i }));

      await waitFor(() => {
        expect(screen.getByText(/valid email/i)).toBeInTheDocument();
      });
    });

    it("should show error for empty password on submit", async () => {
      const user = userEvent.setup();

      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      // Leave password empty
      await user.click(screen.getByRole("button", { name: /Sign In/i }));

      await waitFor(() => {
        expect(
          screen.getByText(/required/i) || screen.getByText(/password/i)
        ).toBeInTheDocument();
      });
    });
  });

  describe("Form Submission", () => {
    it("should show loading state during submission", async () => {
      const user = userEvent.setup();

      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "password123");
      await user.click(screen.getByRole("button", { name: /Sign In/i }));

      expect(screen.getByText(/Signing In/i)).toBeInTheDocument();
    });

    it("should disable button during submission", async () => {
      const user = userEvent.setup();

      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "password123");
      await user.click(screen.getByRole("button", { name: /Sign In/i }));

      expect(screen.getByRole("button", { name: /Signing In/i })).toBeDisabled();
    });
  });

  describe("Error Clearing", () => {
    it("should clear error when user starts typing in errored field", async () => {
      const user = userEvent.setup();

      // Trigger validation error
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "invalid-email"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "password123");
      await user.click(screen.getByRole("button", { name: /Sign In/i }));

      await waitFor(() => {
        expect(screen.getByText(/valid email/i)).toBeInTheDocument();
      });

      // Clear the email field and type valid email
      await user.clear(screen.getByLabelText(/Email Address/i));
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );

      await waitFor(() => {
        expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument();
      });
    });
  });

  describe("OAuth Options", () => {
    it("should render Google button", () => {
      expect(
        screen.getByRole("button", { name: /Google/i })
      ).toBeInTheDocument();
    });

    it("should render Apple button", () => {
      expect(
        screen.getByRole("button", { name: /Apple/i })
      ).toBeInTheDocument();
    });

    it("should render OAuth divider", () => {
      expect(screen.getByText(/or continue with/i)).toBeInTheDocument();
    });
  });

  describe("Navigation Links", () => {
    it("should have forgot password link with correct href", () => {
      const link = screen.getByRole("link", { name: /Forgot password/i });
      expect(link).toHaveAttribute("href", "/forgot-password");
    });
  });
});

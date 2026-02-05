import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RegisterForm } from "../starter/components/RegisterForm";

describe("RegisterForm Component", () => {
  beforeEach(() => {
    render(<RegisterForm />);
  });

  describe("Initial State", () => {
    it("should render all form fields", () => {
      expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Phone Number/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
    });

    it("should render terms checkbox", () => {
      expect(
        screen.getByRole("checkbox", { name: /Terms of Service/i })
      ).toBeInTheDocument();
    });

    it("should render submit button", () => {
      expect(
        screen.getByRole("button", { name: /Create Account/i })
      ).toBeInTheDocument();
    });

    it("should have empty input fields initially", () => {
      expect(screen.getByLabelText(/Full Name/i)).toHaveValue("");
      expect(screen.getByLabelText(/Email Address/i)).toHaveValue("");
      expect(screen.getByLabelText(/^Password$/i)).toHaveValue("");
    });
  });

  describe("Form Input", () => {
    it("should update full name on input", async () => {
      const user = userEvent.setup();
      const input = screen.getByLabelText(/Full Name/i);

      await user.type(input, "John Doe");
      expect(input).toHaveValue("John Doe");
    });

    it("should update email on input", async () => {
      const user = userEvent.setup();
      const input = screen.getByLabelText(/Email Address/i);

      await user.type(input, "john@example.com");
      expect(input).toHaveValue("john@example.com");
    });

    it("should update password on input", async () => {
      const user = userEvent.setup();
      const input = screen.getByLabelText(/^Password$/i);

      await user.type(input, "Password123");
      expect(input).toHaveValue("Password123");
    });

    it("should show password strength when typing password", async () => {
      const user = userEvent.setup();
      const input = screen.getByLabelText(/^Password$/i);

      await user.type(input, "Pass");
      expect(screen.getByText(/Password strength/i)).toBeInTheDocument();
    });
  });

  describe("Form Validation", () => {
    it("should show error for invalid email on submit", async () => {
      const user = userEvent.setup();

      await user.type(screen.getByLabelText(/Full Name/i), "John Doe");
      await user.type(screen.getByLabelText(/Email Address/i), "invalid-email");
      await user.type(screen.getByLabelText(/^Password$/i), "Password123");
      await user.type(
        screen.getByLabelText(/Confirm Password/i),
        "Password123"
      );
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      await waitFor(() => {
        expect(
          screen.getByText(/valid email/i) || screen.getByText(/email/i)
        ).toBeInTheDocument();
      });
    });

    it("should show error for short name on submit", async () => {
      const user = userEvent.setup();

      await user.type(screen.getByLabelText(/Full Name/i), "J");
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "Password123");
      await user.type(
        screen.getByLabelText(/Confirm Password/i),
        "Password123"
      );
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      await waitFor(() => {
        expect(
          screen.getByText(/at least 2 characters/i)
        ).toBeInTheDocument();
      });
    });

    it("should show error for weak password on submit", async () => {
      const user = userEvent.setup();

      await user.type(screen.getByLabelText(/Full Name/i), "John Doe");
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "weak");
      await user.type(screen.getByLabelText(/Confirm Password/i), "weak");
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      await waitFor(() => {
        expect(
          screen.getByText(/at least 8 characters/i)
        ).toBeInTheDocument();
      });
    });

    it("should show error for mismatched passwords on submit", async () => {
      const user = userEvent.setup();

      await user.type(screen.getByLabelText(/Full Name/i), "John Doe");
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "Password123");
      await user.type(
        screen.getByLabelText(/Confirm Password/i),
        "DifferentPassword123"
      );
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      await waitFor(() => {
        expect(screen.getByText(/do not match/i)).toBeInTheDocument();
      });
    });
  });

  describe("Form Submission", () => {
    it("should show loading state during submission", async () => {
      const user = userEvent.setup();

      await user.type(screen.getByLabelText(/Full Name/i), "John Doe");
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "Password123");
      await user.type(
        screen.getByLabelText(/Confirm Password/i),
        "Password123"
      );
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      expect(screen.getByText(/Creating Account/i)).toBeInTheDocument();
    });

    it("should show success message after valid submission", async () => {
      const user = userEvent.setup();

      await user.type(screen.getByLabelText(/Full Name/i), "John Doe");
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "Password123");
      await user.type(
        screen.getByLabelText(/Confirm Password/i),
        "Password123"
      );
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      await waitFor(
        () => {
          expect(screen.getByText(/Check your email/i)).toBeInTheDocument();
        },
        { timeout: 3000 }
      );
    });
  });

  describe("Error Clearing", () => {
    it("should clear error when user starts typing in errored field", async () => {
      const user = userEvent.setup();

      // Trigger validation error
      await user.type(screen.getByLabelText(/Full Name/i), "J");
      await user.type(
        screen.getByLabelText(/Email Address/i),
        "john@example.com"
      );
      await user.type(screen.getByLabelText(/^Password$/i), "Password123");
      await user.type(
        screen.getByLabelText(/Confirm Password/i),
        "Password123"
      );
      await user.click(screen.getByRole("checkbox", { name: /Terms/i }));
      await user.click(screen.getByRole("button", { name: /Create Account/i }));

      await waitFor(() => {
        expect(
          screen.getByText(/at least 2 characters/i)
        ).toBeInTheDocument();
      });

      // Start typing to clear error
      await user.type(screen.getByLabelText(/Full Name/i), "ohn");

      await waitFor(() => {
        expect(
          screen.queryByText(/at least 2 characters/i)
        ).not.toBeInTheDocument();
      });
    });
  });
});

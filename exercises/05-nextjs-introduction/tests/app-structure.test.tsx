/**
 * Next.js App Structure Tests
 *
 * These tests verify that the app structure is correctly implemented
 * following Next.js App Router conventions.
 */

import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";

// Mock next/link since we're testing outside Next.js
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

// Import components from starter (change to solution to verify)
import RootLayout, {
  metadata as rootMetadata,
} from "../starter/app/layout";
import HomePage from "../starter/app/page";
import LoginPage, {
  metadata as loginMetadata,
} from "../starter/app/(auth)/login/page";
import RegisterPage, {
  metadata as registerMetadata,
} from "../starter/app/(auth)/register/page";
import DashboardLayout from "../starter/app/(dashboard)/layout";
import DashboardPage, {
  metadata as dashboardMetadata,
} from "../starter/app/(dashboard)/dashboard/page";
import ServicesPage, {
  metadata as servicesMetadata,
} from "../starter/app/services/page";
import ServicePage, {
  generateMetadata,
} from "../starter/app/services/[service]/page";

describe("Root Layout", () => {
  describe("Metadata", () => {
    it("should have correct title", () => {
      expect(rootMetadata.title).toBe("RizPay - Bill Payment Platform");
    });

    it("should have description", () => {
      expect(rootMetadata.description).toContain("Pay bills");
    });
  });

  describe("Component", () => {
    it("should render children", () => {
      render(
        <RootLayout>
          <div data-testid="child">Test Content</div>
        </RootLayout>
      );

      expect(screen.getByTestId("child")).toBeInTheDocument();
    });

    it("should include navigation with links", () => {
      render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      );

      // Check for navigation links
      expect(screen.getByRole("link", { name: /rizpay/i })).toBeInTheDocument();
    });

    it("should include footer", () => {
      render(
        <RootLayout>
          <div>Content</div>
        </RootLayout>
      );

      expect(screen.getByText(/2025/)).toBeInTheDocument();
    });
  });
});

describe("Home Page", () => {
  beforeEach(() => {
    render(<HomePage />);
  });

  it("should display main heading", () => {
    expect(
      screen.getByRole("heading", { name: /pay bills easily/i })
    ).toBeInTheDocument();
  });

  it("should have Get Started link", () => {
    expect(screen.getByRole("link", { name: /get started/i })).toHaveAttribute(
      "href",
      "/register"
    );
  });

  it("should have Login link", () => {
    expect(screen.getByRole("link", { name: /login/i })).toHaveAttribute(
      "href",
      "/login"
    );
  });

  it("should display services section", () => {
    expect(
      screen.getByRole("heading", { name: /our services/i })
    ).toBeInTheDocument();
  });

  it("should list all four services", () => {
    expect(screen.getByText(/airtime/i)).toBeInTheDocument();
    expect(screen.getByText(/data/i)).toBeInTheDocument();
    expect(screen.getByText(/electricity/i)).toBeInTheDocument();
    expect(screen.getByText(/cable/i)).toBeInTheDocument();
  });
});

describe("Login Page", () => {
  describe("Metadata", () => {
    it("should have correct title", () => {
      expect(loginMetadata.title).toBe("Login | RizPay");
    });
  });

  describe("Component", () => {
    beforeEach(() => {
      render(<LoginPage />);
    });

    it("should display Login heading", () => {
      expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();
    });

    it("should have link to register page", () => {
      const registerLink = screen.getByRole("link", { name: /create/i });
      expect(registerLink).toHaveAttribute("href", "/register");
    });
  });
});

describe("Register Page", () => {
  describe("Metadata", () => {
    it("should have correct title", () => {
      expect(registerMetadata.title).toBe("Create Account | RizPay");
    });
  });

  describe("Component", () => {
    beforeEach(() => {
      render(<RegisterPage />);
    });

    it("should display Create Account heading", () => {
      expect(
        screen.getByRole("heading", { name: /create account/i })
      ).toBeInTheDocument();
    });

    it("should have link to login page", () => {
      const loginLink = screen.getByRole("link", { name: /login/i });
      expect(loginLink).toHaveAttribute("href", "/login");
    });
  });
});

describe("Dashboard Layout", () => {
  it("should render children", () => {
    render(
      <DashboardLayout>
        <div data-testid="dashboard-content">Dashboard Content</div>
      </DashboardLayout>
    );

    expect(screen.getByTestId("dashboard-content")).toBeInTheDocument();
  });

  it("should include sidebar navigation", () => {
    render(
      <DashboardLayout>
        <div>Content</div>
      </DashboardLayout>
    );

    expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /wallet/i })).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /transactions/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /settings/i })).toBeInTheDocument();
  });
});

describe("Dashboard Page", () => {
  describe("Metadata", () => {
    it("should have correct title", () => {
      expect(dashboardMetadata.title).toBe("Dashboard | RizPay");
    });
  });

  describe("Component", () => {
    beforeEach(() => {
      render(<DashboardPage />);
    });

    it("should display Dashboard heading", () => {
      expect(
        screen.getByRole("heading", { name: /dashboard/i })
      ).toBeInTheDocument();
    });

    it("should display stats cards", () => {
      expect(screen.getByText(/wallet balance/i)).toBeInTheDocument();
      expect(screen.getByText(/total transactions/i)).toBeInTheDocument();
    });

    it("should display quick actions", () => {
      expect(
        screen.getByRole("heading", { name: /quick actions/i })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /buy airtime/i })
      ).toBeInTheDocument();
    });
  });
});

describe("Services Page", () => {
  describe("Metadata", () => {
    it("should have correct title", () => {
      expect(servicesMetadata.title).toBe("Services | RizPay");
    });
  });

  describe("Component", () => {
    beforeEach(() => {
      render(<ServicesPage />);
    });

    it("should display Our Services heading", () => {
      expect(
        screen.getByRole("heading", { name: /our services/i })
      ).toBeInTheDocument();
    });

    it("should link to individual service pages", () => {
      expect(screen.getByRole("link", { name: /airtime/i })).toHaveAttribute(
        "href",
        "/services/airtime"
      );
      expect(screen.getByRole("link", { name: /data/i })).toHaveAttribute(
        "href",
        "/services/data"
      );
    });
  });
});

describe("Dynamic Service Page", () => {
  describe("generateMetadata", () => {
    it("should generate metadata for airtime", async () => {
      const params = Promise.resolve({ service: "airtime" });
      const metadata = await generateMetadata({ params });

      expect(metadata.title).toBe("Airtime | RizPay");
    });

    it("should generate metadata for electricity", async () => {
      const params = Promise.resolve({ service: "electricity" });
      const metadata = await generateMetadata({ params });

      expect(metadata.title).toBe("Electricity | RizPay");
    });
  });

  describe("Component", () => {
    it("should display service name", async () => {
      const params = Promise.resolve({ service: "airtime" });
      const Component = await ServicePage({ params });
      render(Component);

      expect(screen.getByRole("heading", { name: /airtime/i })).toBeInTheDocument();
    });

    it("should display service features", async () => {
      const params = Promise.resolve({ service: "data" });
      const Component = await ServicePage({ params });
      render(Component);

      expect(screen.getByText(/all networks/i)).toBeInTheDocument();
    });

    it("should handle unknown service gracefully", async () => {
      const params = Promise.resolve({ service: "unknown" });
      const Component = await ServicePage({ params });
      render(Component);

      expect(screen.getByText(/service not found/i)).toBeInTheDocument();
    });
  });
});

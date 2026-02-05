import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { execSync } from "child_process";
import { existsSync, readFileSync } from "fs";

// Mock the modules
vi.mock("child_process", () => ({
  execSync: vi.fn(),
}));

vi.mock("fs", () => ({
  existsSync: vi.fn(),
  readFileSync: vi.fn(),
}));

// Import after mocking
import {
  checkNodeVersion,
  checkPnpm,
  checkNextProject,
  checkTypeScript,
  checkTailwind,
  checkFolderStructure,
  checkTypeDefinitions,
  checkUtilityFunctions,
  checkDependencies,
} from "../starter/setup-checklist";

describe("Setup Checklist Verification", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("checkNodeVersion", () => {
    it("should pass when Node.js 20 is installed", () => {
      vi.mocked(execSync).mockReturnValue("v20.10.0\n");

      const result = checkNodeVersion();

      expect(result.passed).toBe(true);
      expect(result.message).toContain("v20.10.0");
    });

    it("should fail when Node.js 18 is installed (EOL April 2025)", () => {
      vi.mocked(execSync).mockReturnValue("v18.18.0\n");

      const result = checkNodeVersion();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("20+ is required");
    });

    it("should fail when Node.js 16 is installed", () => {
      vi.mocked(execSync).mockReturnValue("v16.20.0\n");

      const result = checkNodeVersion();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("20+ is required");
    });

    it("should fail when Node.js is not installed", () => {
      vi.mocked(execSync).mockImplementation(() => {
        throw new Error("Command not found");
      });

      const result = checkNodeVersion();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("not installed");
    });
  });

  describe("checkPnpm", () => {
    it("should pass when pnpm is installed", () => {
      vi.mocked(execSync).mockReturnValue("8.15.0\n");

      const result = checkPnpm();

      expect(result.passed).toBe(true);
      expect(result.message).toContain("8.15.0");
    });

    it("should fail when pnpm is not installed", () => {
      vi.mocked(execSync).mockImplementation(() => {
        throw new Error("Command not found");
      });

      const result = checkPnpm();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("npm install -g pnpm");
    });
  });

  describe("checkNextProject", () => {
    it("should pass when package.json exists with next dependency", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          dependencies: {
            next: "^15.0.0",
            react: "^19.0.0",
          },
        })
      );

      const result = checkNextProject();

      expect(result.passed).toBe(true);
    });

    it("should fail when package.json does not exist", () => {
      vi.mocked(existsSync).mockReturnValue(false);

      const result = checkNextProject();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("package.json not found");
    });

    it("should fail when next is not in dependencies", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          dependencies: {
            react: "^19.0.0",
          },
        })
      );

      const result = checkNextProject();

      expect(result.passed).toBe(false);
    });
  });

  describe("checkTypeScript", () => {
    it("should pass when tsconfig.json exists", () => {
      vi.mocked(existsSync).mockReturnValue(true);

      const result = checkTypeScript();

      expect(result.passed).toBe(true);
    });

    it("should fail when tsconfig.json does not exist", () => {
      vi.mocked(existsSync).mockReturnValue(false);

      const result = checkTypeScript();

      expect(result.passed).toBe(false);
    });
  });

  describe("checkTailwind", () => {
    it("should pass when tailwind.config.ts exists (v3 style)", () => {
      vi.mocked(existsSync).mockImplementation((path) => {
        return path === "tailwind.config.ts";
      });

      const result = checkTailwind();

      expect(result.passed).toBe(true);
      expect(result.message).toContain("tailwind.config.ts");
    });

    it("should pass when tailwind.config.js exists (v3 style)", () => {
      vi.mocked(existsSync).mockImplementation((path) => {
        return path === "tailwind.config.js";
      });

      const result = checkTailwind();

      expect(result.passed).toBe(true);
    });

    it("should pass when globals.css has @import tailwindcss (v4 style)", () => {
      vi.mocked(existsSync).mockImplementation((path) => {
        return path === "src/app/globals.css";
      });
      vi.mocked(readFileSync).mockReturnValue(`
        @import "tailwindcss";

        @theme {
          --color-primary: #3b82f6;
        }
      `);

      const result = checkTailwind();

      expect(result.passed).toBe(true);
      expect(result.message).toContain("v4");
    });

    it("should pass when globals.css has @theme directive (v4 style)", () => {
      vi.mocked(existsSync).mockImplementation((path) => {
        return path === "src/app/globals.css";
      });
      vi.mocked(readFileSync).mockReturnValue(`
        @theme {
          --color-brand: #10b981;
        }
      `);

      const result = checkTailwind();

      expect(result.passed).toBe(true);
      expect(result.message).toContain("v4");
    });

    it("should pass when tailwindcss is in package.json dependencies", () => {
      vi.mocked(existsSync).mockImplementation((path) => {
        return path === "package.json";
      });
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          dependencies: {
            tailwindcss: "^4.0.0",
          },
        })
      );

      const result = checkTailwind();

      expect(result.passed).toBe(true);
    });

    it("should fail when no tailwind config exists", () => {
      vi.mocked(existsSync).mockReturnValue(false);
      vi.mocked(readFileSync).mockImplementation(() => {
        throw new Error("File not found");
      });

      const result = checkTailwind();

      expect(result.passed).toBe(false);
    });
  });

  describe("checkFolderStructure", () => {
    it("should pass when all directories exist", () => {
      vi.mocked(existsSync).mockReturnValue(true);

      const result = checkFolderStructure();

      expect(result.passed).toBe(true);
    });

    it("should fail when some directories are missing", () => {
      vi.mocked(existsSync).mockImplementation((path) => {
        return path !== "src/hooks";
      });

      const result = checkFolderStructure();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("src/hooks");
    });

    it("should list all missing directories", () => {
      vi.mocked(existsSync).mockReturnValue(false);

      const result = checkFolderStructure();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("src/components");
      expect(result.message).toContain("src/lib");
      expect(result.message).toContain("src/types");
      expect(result.message).toContain("src/hooks");
    });
  });

  describe("checkTypeDefinitions", () => {
    it("should pass when types file exists with required interfaces", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(`
        export interface User {
          id: string;
          name: string;
        }

        export interface Transaction {
          id: string;
          amount: number;
        }
      `);

      const result = checkTypeDefinitions();

      expect(result.passed).toBe(true);
    });

    it("should fail when types file does not exist", () => {
      vi.mocked(existsSync).mockReturnValue(false);

      const result = checkTypeDefinitions();

      expect(result.passed).toBe(false);
    });

    it("should fail when User interface is missing", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(`
        export interface Transaction {
          id: string;
        }
      `);

      const result = checkTypeDefinitions();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("User");
    });
  });

  describe("checkUtilityFunctions", () => {
    it("should pass when utils file exists with required functions", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(`
        export function cn(...inputs) {
          return twMerge(clsx(inputs));
        }

        export function formatCurrency(amount) {
          return new Intl.NumberFormat().format(amount);
        }
      `);

      const result = checkUtilityFunctions();

      expect(result.passed).toBe(true);
    });

    it("should pass with const arrow functions", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(`
        export const cn = (...inputs) => twMerge(clsx(inputs));
        export const formatCurrency = (amount) => amount;
      `);

      const result = checkUtilityFunctions();

      expect(result.passed).toBe(true);
    });

    it("should fail when utils file does not exist", () => {
      vi.mocked(existsSync).mockReturnValue(false);

      const result = checkUtilityFunctions();

      expect(result.passed).toBe(false);
    });

    it("should fail when cn function is missing", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(`
        export function formatCurrency(amount) {
          return amount;
        }
      `);

      const result = checkUtilityFunctions();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("cn");
    });
  });

  describe("checkDependencies", () => {
    it("should pass when all dependencies are installed", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          dependencies: {
            clsx: "^2.0.0",
            "tailwind-merge": "^2.0.0",
          },
        })
      );

      const result = checkDependencies();

      expect(result.passed).toBe(true);
    });

    it("should pass when dependencies are in devDependencies", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          devDependencies: {
            clsx: "^2.0.0",
            "tailwind-merge": "^2.0.0",
          },
        })
      );

      const result = checkDependencies();

      expect(result.passed).toBe(true);
    });

    it("should fail when clsx is missing", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          dependencies: {
            "tailwind-merge": "^2.0.0",
          },
        })
      );

      const result = checkDependencies();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("clsx");
    });

    it("should fail when tailwind-merge is missing", () => {
      vi.mocked(existsSync).mockReturnValue(true);
      vi.mocked(readFileSync).mockReturnValue(
        JSON.stringify({
          dependencies: {
            clsx: "^2.0.0",
          },
        })
      );

      const result = checkDependencies();

      expect(result.passed).toBe(false);
      expect(result.message).toContain("tailwind-merge");
    });
  });
});

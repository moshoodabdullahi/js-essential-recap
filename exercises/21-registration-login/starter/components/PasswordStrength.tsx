"use client";

/**
 * Password Strength Indicator - Starter Template
 *
 * TODO: Create a component that shows password strength
 * with a visual bar and checklist of requirements.
 */

import { useMemo } from "react";

interface PasswordStrengthProps {
  password: string;
}

/**
 * TODO: Define the strength checks interface
 */
interface StrengthChecks {
  length: boolean;
  uppercase: boolean;
  lowercase: boolean;
  number: boolean;
  special: boolean;
}

/**
 * TODO: Implement the PasswordStrength component
 *
 * Requirements:
 * 1. Calculate strength score based on:
 *    - length >= 8 characters
 *    - contains uppercase letter
 *    - contains lowercase letter
 *    - contains number
 *    - contains special character
 *
 * 2. Display:
 *    - 5-segment strength bar (colored based on score)
 *    - Strength label (Weak, Fair, Good, Strong)
 *    - Checklist of requirements with checkmarks
 *
 * 3. Color coding:
 *    - Score 1-2: Red (Weak)
 *    - Score 3: Yellow (Fair)
 *    - Score 4: Blue (Good)
 *    - Score 5: Green (Strong)
 */
export function PasswordStrength({ password }: PasswordStrengthProps) {
  /**
   * TODO: Calculate password strength using useMemo
   *
   * Return an object with:
   * - score: number (0-5)
   * - checks: StrengthChecks object
   */
  const strength = useMemo(() => {
    let score = 0;
    const checks: StrengthChecks = {
      length: false, // TODO: Check password.length >= 8
      uppercase: false, // TODO: Check /[A-Z]/.test(password)
      lowercase: false, // TODO: Check /[a-z]/.test(password)
      number: false, // TODO: Check /[0-9]/.test(password)
      special: false, // TODO: Check /[^A-Za-z0-9]/.test(password)
    };

    // TODO: Increment score for each passed check

    return { score, checks };
  }, [password]);

  // Don't render if no password
  if (!password) return null;

  /**
   * TODO: Implement getStrengthLabel function
   *
   * Returns { label: string, color: string } based on score:
   * - score <= 2: { label: 'Weak', color: 'text-red-600' }
   * - score <= 3: { label: 'Fair', color: 'text-yellow-600' }
   * - score <= 4: { label: 'Good', color: 'text-blue-600' }
   * - score === 5: { label: 'Strong', color: 'text-green-600' }
   */
  const getStrengthLabel = () => {
    // TODO: Implement logic
    return { label: "Weak", color: "text-red-600" };
  };

  const { label, color } = getStrengthLabel();

  /**
   * TODO: Implement getBarColor function
   *
   * Returns the appropriate color class based on score:
   * - score <= 2: 'bg-red-500'
   * - score <= 3: 'bg-yellow-500'
   * - score <= 4: 'bg-blue-500'
   * - score === 5: 'bg-green-500'
   */
  const getBarColor = (segmentIndex: number) => {
    if (segmentIndex > strength.score) return "bg-gray-200";
    // TODO: Return appropriate color based on score
    return "bg-gray-200";
  };

  return (
    <div className="mt-2 space-y-2">
      {/* TODO: Strength bar - 5 segments */}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors ${getBarColor(i)}`}
          />
        ))}
      </div>

      {/* TODO: Strength label */}
      <p className={`text-xs font-medium ${color}`}>
        Password strength: {label}
      </p>

      {/* TODO: Requirements checklist */}
      <ul className="text-xs space-y-1 text-gray-500">
        <li className={strength.checks.length ? "text-green-600" : ""}>
          {strength.checks.length ? "[check]" : "[ ]"} At least 8 characters
        </li>
        {/* TODO: Add remaining checklist items */}
        {/* - One uppercase letter */}
        {/* - One lowercase letter */}
        {/* - One number */}
        {/* - One special character */}
      </ul>
    </div>
  );
}

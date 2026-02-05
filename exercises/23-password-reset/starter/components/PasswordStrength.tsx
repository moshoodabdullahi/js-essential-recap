/**
 * Password Strength Indicator - Starter Template
 *
 * TODO: Implement a visual password strength indicator.
 * This component provides real-time feedback as users type their password.
 */

"use client";

interface PasswordStrengthProps {
  password: string;
}

/**
 * Password requirements that should be checked
 */
interface PasswordRequirement {
  label: string;
  met: boolean;
}

/**
 * TODO: Implement checkPasswordRequirements function
 *
 * This function checks the password against each requirement.
 *
 * Requirements to check:
 * 1. Length: At least 8 characters
 * 2. Uppercase: Contains at least one uppercase letter (A-Z)
 * 3. Lowercase: Contains at least one lowercase letter (a-z)
 * 4. Number: Contains at least one digit (0-9)
 *
 * @param password - The password to check
 * @returns Array of PasswordRequirement objects
 */
export function checkPasswordRequirements(
  password: string
): PasswordRequirement[] {
  // Your code here
  // Return an array of { label: string, met: boolean } objects
  return [
    { label: "At least 8 characters", met: false },
    { label: "One uppercase letter", met: false },
    { label: "One lowercase letter", met: false },
    { label: "One number", met: false },
  ];
}

/**
 * TODO: Implement calculateStrength function
 *
 * Calculate overall password strength as a percentage.
 *
 * @param requirements - Array of password requirements
 * @returns Number between 0 and 100 representing strength percentage
 */
export function calculateStrength(requirements: PasswordRequirement[]): number {
  // Your code here
  // Hint: Count met requirements and calculate percentage
  return 0;
}

/**
 * TODO: Implement getStrengthLabel function
 *
 * Get a human-readable label for the strength level.
 *
 * Levels:
 * - 0-25%: "Weak"
 * - 26-50%: "Fair"
 * - 51-75%: "Good"
 * - 76-100%: "Strong"
 *
 * @param strength - Strength percentage (0-100)
 * @returns String label for the strength level
 */
export function getStrengthLabel(strength: number): string {
  // Your code here
  return "Weak";
}

/**
 * TODO: Implement getStrengthColor function
 *
 * Get the color for the strength indicator.
 *
 * Colors (Tailwind classes):
 * - 0-25%: "bg-red-500"
 * - 26-50%: "bg-yellow-500"
 * - 51-75%: "bg-blue-500"
 * - 76-100%: "bg-green-500"
 *
 * @param strength - Strength percentage (0-100)
 * @returns Tailwind color class
 */
export function getStrengthColor(strength: number): string {
  // Your code here
  return "bg-red-500";
}

/**
 * TODO: Implement PasswordStrength component
 *
 * This component renders:
 * 1. A progress bar showing overall strength
 * 2. The strength label (Weak/Fair/Good/Strong)
 * 3. A list of requirements with check/cross icons
 *
 * Structure:
 * <div className="space-y-2">
 *   <div className="flex justify-between text-sm">
 *     <span className="text-gray-600">Password strength</span>
 *     <span className={...}>{label}</span>
 *   </div>
 *
 *   <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
 *     <div
 *       className={`h-full ${color} transition-all duration-300`}
 *       style={{ width: `${strength}%` }}
 *     />
 *   </div>
 *
 *   <ul className="text-sm space-y-1">
 *     {requirements.map(req => (
 *       <li key={req.label} className="flex items-center gap-2">
 *         {req.met ? <CheckIcon /> : <CrossIcon />}
 *         <span className={req.met ? "text-green-600" : "text-gray-500"}>
 *           {req.label}
 *         </span>
 *       </li>
 *     ))}
 *   </ul>
 * </div>
 */
export function PasswordStrength({ password }: PasswordStrengthProps) {
  // Your code here
  // 1. Get requirements using checkPasswordRequirements
  // 2. Calculate strength
  // 3. Get label and color
  // 4. Render the component

  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-500">
        TODO: Implement password strength indicator
      </p>
    </div>
  );
}

// Helper icon components
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-4 h-4 text-green-500"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

function CrossIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-4 h-4 text-gray-400"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

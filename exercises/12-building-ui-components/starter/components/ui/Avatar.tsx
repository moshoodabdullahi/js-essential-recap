/**
 * Avatar Component - Starter Template
 *
 * A component that displays a user's profile picture or their initials as a fallback.
 * Common use cases: user profiles, comment threads, team member lists.
 */

import { cn } from "@/lib/utils";

interface AvatarProps {
  /** Image source URL */
  src?: string;
  /** Alt text for the image */
  alt?: string;
  /** User's name (used to generate initials if no image) */
  name?: string;
  /** Size variant */
  size?: "sm" | "md" | "lg" | "xl";
  /** Additional CSS classes */
  className?: string;
}

/**
 * TODO: Implement the Avatar component
 *
 * Requirements:
 * 1. Display the image if `src` is provided and valid
 * 2. Show initials as fallback when no image (use getInitials helper)
 * 3. Support multiple sizes: sm (32px), md (40px), lg (48px), xl (64px)
 * 4. Apply rounded-full for circular shape
 * 5. Use appropriate background color for initials fallback
 *
 * Example usage:
 * <Avatar src="/avatar.jpg" name="John Doe" size="md" />
 * <Avatar name="Jane Smith" size="lg" /> // Shows "JS" initials
 */
export default function Avatar({
  src,
  alt,
  name,
  size = "md",
  className,
}: AvatarProps) {
  // TODO: Define size classes for each variant
  // Hint: { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", ... }
  const sizes = {
    sm: "",
    md: "",
    lg: "",
    xl: "",
  };

  // TODO: Implement getInitials function
  // Should return first letter of first and last name
  // "John Doe" -> "JD", "Jane" -> "J", "" -> "?"
  const getInitials = (name: string): string => {
    // Your code here
    return "?";
  };

  // TODO: Implement the component rendering
  // If src is provided, render an img element
  // Otherwise, render a div with initials

  return (
    <div className={cn("", className)}>
      {/* Your implementation here */}
    </div>
  );
}

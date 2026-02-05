/**
 * Avatar Component - Starter Template
 *
 * TODO: Create an Avatar component with image and fallback:
 *
 * Features:
 * - Display image if src is provided
 * - Show initials as fallback when no image or image fails to load
 * - Multiple sizes
 * - Circular shape
 *
 * Sizes:
 * - sm: 32px (w-8 h-8)
 * - md: 40px (w-10 h-10)
 * - lg: 48px (w-12 h-12)
 * - xl: 64px (w-16 h-16)
 *
 * Props:
 * - src: string (image URL, optional)
 * - alt: string (alt text for image)
 * - name: string (used to generate initials for fallback)
 * - size: 'sm' | 'md' | 'lg' | 'xl'
 * - className: string
 */

import React, { useState } from "react";

interface AvatarProps {
  src?: string;
  alt?: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

/**
 * TODO: Implement getInitials helper function
 * - Takes a full name and returns initials (max 2 characters)
 * - Example: "John Doe" => "JD"
 * - Example: "Jane" => "J"
 * - Example: "John Middle Doe" => "JD" (first and last)
 */
function getInitials(name: string): string {
  // Your code here
  return "";
}

export function Avatar({
  src,
  alt,
  name,
  size = "md",
  className = "",
}: AvatarProps) {
  // TODO: Track whether the image failed to load
  const [imageError, setImageError] = useState(false);

  // TODO: Define base styles for the avatar container
  // Hint: rounded-full, overflow-hidden, flex, items-center, justify-center, bg-gray-200
  const baseStyles = "";

  // TODO: Define size styles object
  const sizes = {
    sm: "", // w-8 h-8 text-xs
    md: "", // w-10 h-10 text-sm
    lg: "", // w-12 h-12 text-base
    xl: "", // w-16 h-16 text-lg
  };

  // Determine if we should show the image or fallback
  const showImage = src && !imageError;

  return (
    <div
      className={`
        ${baseStyles}
        ${sizes[size]}
        ${className}
      `}
    >
      {showImage ? (
        // TODO: Render image with proper styles and error handling
        <img
          src={src}
          alt={alt || name}
          className="" // w-full h-full object-cover
          onError={() => setImageError(true)}
        />
      ) : (
        // TODO: Render initials fallback
        <span className="">
          {/* font-medium text-gray-600 */}
          {getInitials(name)}
        </span>
      )}
    </div>
  );
}

export default Avatar;

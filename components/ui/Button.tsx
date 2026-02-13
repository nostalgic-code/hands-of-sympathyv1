"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "../animations";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  magnetic = true,
  icon,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[#7F1734] text-[#E8D8C5] hover:bg-[#5A1025]",
    secondary:
      "bg-transparent text-[#1A1A1A] border border-[rgba(0,0,0,0.1)] hover:bg-[#1A1A1A] hover:text-white hover:border-transparent",
    ghost:
      "bg-transparent text-[#1A1A1A] hover:text-[#7F1734]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const buttonContent = (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={`
        inline-flex items-center justify-center gap-3
        font-medium tracking-wider uppercase
        rounded-full transition-colors duration-300
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
      {icon && (
        <motion.span
          className="inline-block"
          initial={{ x: 0, rotate: 0 }}
          whileHover={{ x: 4, rotate: 45 }}
          transition={{ duration: 0.2 }}
        >
          {icon}
        </motion.span>
      )}
    </motion.button>
  );

  if (magnetic) {
    return <MagneticButton strength={0.2}>{buttonContent}</MagneticButton>;
  }

  return buttonContent;
}

// Arrow Icon Component
export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M3 13L13 3M13 3H5M13 3V11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

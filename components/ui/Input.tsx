"use client";

import { useState } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative">
      {label && (
        <label
          className={`
            absolute left-4 transition-all duration-300 pointer-events-none
            ${focused || props.value ? "top-2 text-xs text-[#7F1734]" : "top-4 text-[#6B6B6B]"}
          `}
        >
          {label}
        </label>
      )}
      <input
        {...props}
        onFocus={(e) => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        className={`
          w-full px-4 py-4 ${label ? "pt-6" : ""}
          bg-[#F8F8F8] border border-transparent rounded-xl
          text-[#1A1A1A] placeholder:text-[#9B9B9B]
          transition-all duration-300
          focus:outline-none focus:border-[#7F1734] focus:bg-white
          ${error ? "border-red-500" : ""}
          ${className}
        `}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = "", ...props }: TextareaProps) {
  return (
    <div className="relative">
      {label && (
        <label className="block mb-2 text-sm font-medium text-[#7F1734]">
          {label}
        </label>
      )}
      <textarea
        {...props}
        className={`
          w-full px-4 py-4
          bg-[#F8F8F8] border border-transparent rounded-xl
          text-[#1A1A1A] placeholder:text-[#9B9B9B]
          transition-all duration-300 resize-none
          focus:outline-none focus:border-[#7F1734] focus:bg-white
          ${error ? "border-red-500" : ""}
          ${className}
        `}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

import React from "react";
import type { LucideIcon } from "lucide-react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: LucideIcon;
  rightElement?: React.ReactNode;
}

export function Input({
  label,
  error,
  leftIcon: LeftIcon,
  rightElement,
  className = "",
  id,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-semibold text-white/90"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {LeftIcon && (
          <LeftIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 pointer-events-none" />
        )}

        <input
          id={id}
          className={[
            "w-full bg-white/10 backdrop-blur-sm border rounded-xl",
            "text-white placeholder-white/40",
            "focus:outline-none focus:ring-2 focus:ring-indigo-400/50",
            "transition-all duration-200",
            "disabled:opacity-60 disabled:cursor-not-allowed",
            LeftIcon ? "pl-11" : "px-4",
            rightElement ? "pr-12" : "pr-4",
            "py-3",
            error ? "border-red-400/60" : "border-white/20",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />

        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

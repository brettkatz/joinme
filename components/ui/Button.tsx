"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { classNames } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "success";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

const VARIANTS: Record<Variant, string> = {
  primary: "bg-coral text-white hover:bg-coral-light active:bg-coral disabled:bg-coral/40",
  secondary: "bg-white text-ink border border-border hover:bg-bg active:bg-border",
  ghost: "bg-transparent text-ink hover:bg-border/60 active:bg-border",
  danger: "bg-danger text-white hover:bg-danger/90 active:bg-danger",
  success: "bg-success-bg text-success border border-success/20",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-base",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", fullWidth, className, children, disabled, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled}
      className={classNames(
        "rounded-pill font-bold inline-flex items-center justify-center gap-2 transition-colors select-none",
        "disabled:opacity-60 disabled:cursor-not-allowed",
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? "w-full" : "",
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
});

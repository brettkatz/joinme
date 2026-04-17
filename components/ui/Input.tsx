"use client";

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";
import { classNames } from "@/lib/utils";

const BASE =
  "w-full rounded-2xl border border-border bg-white px-4 py-3 text-[15px] text-ink placeholder:text-muted focus:outline-none focus:border-coral transition-colors";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string | null;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, className, id, ...rest },
  ref
) {
  const inputId = id ?? rest.name;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-[13px] font-bold text-ink">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        className={classNames(BASE, error && "border-danger focus:border-danger", className)}
        {...rest}
      />
      {error ? (
        <p className="text-[12px] text-danger">{error}</p>
      ) : hint ? (
        <p className="text-[12px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
});

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string | null;
  showCount?: boolean;
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, className, showCount, maxLength, id, value, ...rest },
  ref
) {
  const inputId = id ?? rest.name;
  const length = typeof value === "string" ? value.length : 0;
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-[13px] font-bold text-ink">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        maxLength={maxLength}
        value={value}
        className={classNames(
          BASE,
          "min-h-[96px] resize-y",
          error && "border-danger focus:border-danger",
          className
        )}
        {...rest}
      />
      <div className="flex justify-between items-center">
        {error ? (
          <p className="text-[12px] text-danger">{error}</p>
        ) : hint ? (
          <p className="text-[12px] text-muted">{hint}</p>
        ) : (
          <span />
        )}
        {showCount && maxLength ? (
          <span className="text-[12px] text-muted">
            {length}/{maxLength}
          </span>
        ) : null}
      </div>
    </div>
  );
});

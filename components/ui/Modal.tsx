"use client";

import { ReactNode, useEffect } from "react";
import { Button } from "./Button";

interface Props {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm?: () => void;
  onClose: () => void;
  children?: ReactNode;
}

export function Modal({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  destructive,
  onConfirm,
  onClose,
  children,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 bg-black/40" onClick={onClose}>
      <div
        className="bg-white w-full max-w-app rounded-card p-6 shadow-cardHover"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold text-ink mb-1">{title}</h2>
        {description && <p className="text-[15px] text-muted mb-4">{description}</p>}
        {children}
        {(confirmLabel || cancelLabel) && (
          <div className="flex gap-3 mt-6">
            {cancelLabel && (
              <Button variant="secondary" fullWidth onClick={onClose}>
                {cancelLabel}
              </Button>
            )}
            {confirmLabel && (
              <Button
                variant={destructive ? "danger" : "primary"}
                fullWidth
                onClick={() => {
                  onConfirm?.();
                  onClose();
                }}
              >
                {confirmLabel}
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

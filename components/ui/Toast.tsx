"use client";

import { createContext, ReactNode, useCallback, useContext, useState } from "react";

interface ToastItem {
  id: number;
  message: string;
  tone: "info" | "success" | "danger";
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastCtx {
  toast: (
    message: string,
    opts?: { tone?: "info" | "success" | "danger"; actionLabel?: string; onAction?: () => void }
  ) => void;
}

const Ctx = createContext<ToastCtx | null>(null);

export function useToast(): ToastCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useToast must be inside ToastProvider");
  return c;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback<ToastCtx["toast"]>((message, opts) => {
    const id = Date.now() + Math.random();
    const item: ToastItem = {
      id,
      message,
      tone: opts?.tone ?? "info",
      actionLabel: opts?.actionLabel,
      onAction: opts?.onAction,
    };
    setItems((xs) => [...xs, item]);
    setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), 3000);
  }, []);

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 pointer-events-none w-full max-w-app px-4">
        {items.map((i) => (
          <div
            key={i.id}
            className={[
              "pointer-events-auto px-4 py-3 rounded-card shadow-cardHover text-sm font-bold flex items-center justify-between gap-4",
              i.tone === "success"
                ? "bg-success text-white"
                : i.tone === "danger"
                ? "bg-danger text-white"
                : "bg-ink text-white",
            ].join(" ")}
          >
            <span>{i.message}</span>
            {i.actionLabel && (
              <button
                className="underline"
                onClick={() => {
                  i.onAction?.();
                  setItems((xs) => xs.filter((x) => x.id !== i.id));
                }}
              >
                {i.actionLabel}
              </button>
            )}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

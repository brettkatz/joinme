"use client";

import { classNames } from "@/lib/utils";

interface Props<T extends string> {
  value: T;
  onChange: (v: T) => void;
  tabs: Array<{ id: T; label: string; badge?: number }>;
  fill?: boolean;
}

export function Tabs<T extends string>({ value, onChange, tabs, fill }: Props<T>) {
  return (
    <div
      className={classNames(
        "flex gap-2 overflow-x-auto no-scrollbar",
        fill && "grid grid-cols-3"
      )}
    >
      {tabs.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={classNames(
              "px-4 h-9 rounded-pill text-sm font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-colors",
              active ? "bg-ink text-white" : "bg-white text-ink border border-border hover:bg-border/40"
            )}
          >
            {t.label}
            {typeof t.badge === "number" && t.badge > 0 && (
              <span
                className={classNames(
                  "min-w-[18px] h-[18px] px-1 rounded-pill text-[11px] font-bold inline-flex items-center justify-center",
                  active ? "bg-white text-ink" : "bg-coral text-white"
                )}
              >
                {t.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

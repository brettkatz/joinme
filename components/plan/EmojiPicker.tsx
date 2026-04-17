"use client";

import { classNames } from "@/lib/utils";

const EMOJIS = [
  "🎤", "🌇", "🏃", "🧖", "🎶", "🍕", "🎨", "🏀", "🎬", "🍻",
  "✈️", "📚", "🎮", "🧘", "🎉", "☕", "🎪", "🏄", "🍽️", "🎸",
];

export function EmojiPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="grid grid-cols-10 gap-1">
      {EMOJIS.map((e) => (
        <button
          key={e}
          type="button"
          onClick={() => onChange(e)}
          className={classNames(
            "aspect-square rounded-lg text-xl flex items-center justify-center transition-all",
            value === e
              ? "bg-coral/10 ring-2 ring-coral scale-105"
              : "bg-white border border-border hover:bg-border/40"
          )}
        >
          {e}
        </button>
      ))}
    </div>
  );
}

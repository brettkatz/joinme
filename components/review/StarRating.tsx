"use client";

import { StarIcon } from "@/components/ui/Icon";
import { classNames } from "@/lib/utils";

interface Props {
  value: number; // 0-5
  onChange?: (v: number) => void;
  size?: number;
  readOnly?: boolean;
}

export function StarRating({ value, onChange, size = 28, readOnly }: Props) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => {
        const filled = s <= value;
        return (
          <button
            key={s}
            type="button"
            disabled={readOnly}
            onClick={() => onChange?.(s)}
            className={classNames(
              "transition-colors",
              filled ? "text-coral" : "text-border",
              !readOnly && "hover:text-coral-light"
            )}
            aria-label={`${s} star${s > 1 ? "s" : ""}`}
          >
            <StarIcon size={size} filled={filled} />
          </button>
        );
      })}
    </div>
  );
}

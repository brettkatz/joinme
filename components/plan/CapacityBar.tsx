import { classNames } from "@/lib/utils";

export function CapacityBar({ filled, capacity, compact }: { filled: number; capacity: number; compact?: boolean }) {
  const pct = Math.min(100, Math.round((filled / capacity) * 100));
  const full = filled >= capacity;
  return (
    <div className="flex items-center gap-2 w-full">
      <div
        className={classNames(
          "flex-1 h-1.5 bg-border rounded-pill overflow-hidden",
          compact && "h-1"
        )}
      >
        <div
          className={classNames("h-full rounded-pill", full ? "bg-muted" : "bg-coral")}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className={classNames("text-[12px] font-bold", full ? "text-muted" : "text-ink")}>
        {filled}/{capacity}
      </span>
    </div>
  );
}

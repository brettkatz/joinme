import { classNames } from "@/lib/utils";
import { ReactNode } from "react";

type Tone = "neutral" | "coral" | "purple" | "success" | "muted";

const TONES: Record<Tone, string> = {
  neutral: "bg-border text-ink",
  coral: "bg-coral/10 text-coral",
  purple: "bg-fof/10 text-fof",
  success: "bg-success-bg text-success",
  muted: "bg-border/60 text-muted",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-pill text-[12px] font-bold",
        TONES[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

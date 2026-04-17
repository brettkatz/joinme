import { classNames } from "@/lib/utils";

export function FoFLabel({ viaName, className }: { viaName: string; className?: string }) {
  return (
    <span
      className={classNames(
        "inline-flex items-center gap-1 text-[12px] font-bold text-fof bg-fof/10 px-2 py-1 rounded-pill",
        className
      )}
    >
      via {viaName}
    </span>
  );
}

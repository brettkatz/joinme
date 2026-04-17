import { classNames } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={classNames("animate-pulse bg-border/80 rounded-lg", className)} />;
}

export function PlanCardSkeleton() {
  return (
    <div className="bg-white rounded-card p-5 border border-border flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <Skeleton className="w-10 h-10 rounded-xl" />
        <div className="flex-1 flex flex-col gap-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
        <Skeleton className="h-10 w-20 rounded-pill" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
    </div>
  );
}

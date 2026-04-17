"use client";

import { BottomNav } from "@/components/layout/BottomNav";
import { useStore } from "@/lib/store";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { getPendingRequests } = useStore();
  const pending = getPendingRequests().length;
  return (
    <div className="min-h-screen pb-20">
      {children}
      <BottomNav pendingRequests={pending} />
    </div>
  );
}

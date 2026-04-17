"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { FilterTabs, type FeedFilter } from "@/components/layout/FilterTabs";
import { PlanCard } from "@/components/plan/PlanCard";
import { PlusIcon } from "@/components/ui/Icon";
import { useStore } from "@/lib/store";
import { isThisWeekend, isToday } from "@/lib/utils";

export default function FeedPage() {
  const { currentUser, getFeedPlans, getUnreadCount } = useStore();
  const plans = getFeedPlans();
  const unread = getUnreadCount();

  const [filter, setFilter] = useState<FeedFilter>("all");

  const filtered = useMemo(() => {
    switch (filter) {
      case "tonight":
        return plans.filter((p) => isToday(p.date_time));
      case "weekend":
        return plans.filter((p) => isThisWeekend(p.date_time));
      case "mine":
        return plans.filter((p) => p.creator_id === currentUser.id);
      default:
        return plans;
    }
  }, [filter, plans, currentUser.id]);

  return (
    <>
      <Header showLogo unreadCount={unread} />
      <FilterTabs value={filter} onChange={setFilter} />
      <main className="px-5 pb-4 flex flex-col gap-3">
        {filtered.length === 0 ? (
          <EmptyState filter={filter} />
        ) : (
          filtered.map((p) => (
            <PlanCard key={p.id} plan={p} currentUserId={currentUser.id} />
          ))
        )}
      </main>
      <Link
        href="/create"
        aria-label="Create plan"
        className="fixed bottom-24 right-[max(1rem,calc(50%-240px+1rem))] w-14 h-14 rounded-full bg-coral hover:bg-coral-light text-white flex items-center justify-center shadow-cardHover z-30"
      >
        <PlusIcon size={28} strokeWidth={2.5} />
      </Link>
    </>
  );
}

function EmptyState({ filter }: { filter: FeedFilter }) {
  const messages: Record<FeedFilter, { title: string; body: string }> = {
    all: {
      title: "No plans from friends yet",
      body: "Post one and get things started!",
    },
    tonight: {
      title: "Nothing planned for tonight",
      body: "Post a plan — you might start the night.",
    },
    weekend: {
      title: "Quiet weekend so far",
      body: "Rally your friends. Post something.",
    },
    mine: {
      title: "You haven't posted any plans",
      body: "Tap the + to create your first.",
    },
  };
  const m = messages[filter];
  return (
    <div className="bg-white border border-border rounded-card p-8 text-center flex flex-col items-center gap-3 mt-4">
      <div className="text-4xl">📭</div>
      <h2 className="text-[17px] font-bold text-ink">{m.title}</h2>
      <p className="text-muted text-sm">{m.body}</p>
      <Link
        href="/create"
        className="mt-2 bg-coral text-white font-bold rounded-pill h-11 px-6 inline-flex items-center"
      >
        Post a plan
      </Link>
    </div>
  );
}

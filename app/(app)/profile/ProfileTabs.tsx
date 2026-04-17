"use client";

import Link from "next/link";
import { useState } from "react";
import { Tabs } from "@/components/ui/Tabs";
import { AttendeeStack } from "@/components/plan/AttendeeStack";
import { StarRating } from "@/components/review/StarRating";
import { formatRelativeTime, classNames } from "@/lib/utils";
import type { PlanWithDetails, ReviewWithDetails, Plan } from "@/lib/types";
import { useStore } from "@/lib/store";

type TabId = "upcoming" | "past" | "reviews";

export function ProfileTabs({
  upcoming,
  past,
  reviews,
  currentUserId,
}: {
  upcoming: PlanWithDetails[];
  past: PlanWithDetails[];
  reviews: Array<ReviewWithDetails & { plan: Plan | null }>;
  currentUserId: string;
}) {
  const [tab, setTab] = useState<TabId>("upcoming");
  const { hasUserReviewedPlan } = useStore();

  return (
    <div className="flex flex-col gap-3">
      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "upcoming", label: "Upcoming" },
          { id: "past", label: "Past" },
          { id: "reviews", label: "Reviews" },
        ]}
      />
      {tab === "upcoming" && (
        <div className="flex flex-col gap-2">
          {upcoming.length === 0 ? (
            <Empty label="No upcoming plans." />
          ) : (
            upcoming.map((p) => (
              <CompactCard key={p.id} plan={p} currentUserId={currentUserId} />
            ))
          )}
        </div>
      )}
      {tab === "past" && (
        <div className="flex flex-col gap-2">
          {past.length === 0 ? (
            <Empty label="No past plans yet." />
          ) : (
            past.map((p) => (
              <PastPlanRow
                key={p.id}
                plan={p}
                reviewed={hasUserReviewedPlan(currentUserId, p.id)}
              />
            ))
          )}
        </div>
      )}
      {tab === "reviews" && (
        <div className="flex flex-col gap-2">
          {reviews.length === 0 ? (
            <Empty label="No reviews written yet." />
          ) : (
            reviews.map((r) => (
              <Link
                key={r.id}
                href={r.plan ? `/plan/${r.plan.id}` : "#"}
                className="bg-white border border-border rounded-card p-4 flex flex-col gap-2"
              >
                <div className="flex items-center gap-2">
                  {r.plan && <span className="text-xl">{r.plan.emoji}</span>}
                  <span className="font-bold text-sm text-ink truncate">
                    {r.plan?.title ?? "Plan"}
                  </span>
                  <span className="text-[12px] text-muted ml-auto">
                    {new Date(r.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                {r.rating && <StarRating value={r.rating} readOnly size={16} />}
                {r.content && <p className="text-[14px] text-ink">{r.content}</p>}
                {r.photos.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {r.photos.map((p) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={p.id}
                        src={p.photo_url}
                        alt=""
                        className="w-16 h-16 rounded-xl object-cover"
                      />
                    ))}
                  </div>
                )}
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function Empty({ label }: { label: string }) {
  return (
    <div className="bg-white border border-border rounded-card p-6 text-center">
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

function CompactCard({
  plan,
  currentUserId,
}: {
  plan: PlanWithDetails;
  currentUserId: string;
}) {
  return (
    <Link
      href={`/plan/${plan.id}`}
      className="bg-white border border-border rounded-card p-4 flex items-center gap-3"
    >
      <div className="text-2xl">{plan.emoji}</div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm text-ink truncate">{plan.title}</p>
        <p className="text-[12px] text-muted truncate">
          {formatRelativeTime(plan.date_time)}
          {plan.location && ` · ${plan.location}`}
        </p>
      </div>
      <span
        className={classNames(
          "text-[12px] font-bold",
          plan.creator_id === currentUserId ? "text-coral" : "text-muted"
        )}
      >
        {plan.attendee_count} going
      </span>
    </Link>
  );
}

function PastPlanRow({ plan, reviewed }: { plan: PlanWithDetails; reviewed: boolean }) {
  return (
    <Link
      href={`/plan/${plan.id}`}
      className="bg-white border border-border rounded-card p-4 flex flex-col gap-3 opacity-90"
    >
      <div className="flex items-center gap-3">
        <div className="text-2xl">{plan.emoji}</div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm text-ink truncate">{plan.title}</p>
          <p className="text-[12px] text-muted truncate">
            {new Date(plan.date_time).toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
            {plan.location && ` · ${plan.location}`}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <AttendeeStack profiles={plan.attendees.map((a) => a.profile)} size={24} />
        {!reviewed && plan.joined && (
          <span className="text-[12px] font-bold text-coral">Add review →</span>
        )}
      </div>
    </Link>
  );
}

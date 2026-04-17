"use client";

import { notFound, useParams } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { PlanDetail } from "@/components/plan/PlanDetail";
import { ReviewForm } from "@/components/review/ReviewForm";
import { ReviewCard } from "@/components/review/ReviewCard";
import { useStore } from "@/lib/store";
import { isPast } from "@/lib/utils";

export default function PlanPage() {
  const params = useParams<{ id: string }>();
  const { currentUser, getPlanWithDetails, getReviewsForPlan, hasUserReviewedPlan } =
    useStore();
  const plan = getPlanWithDetails(params.id);
  if (!plan) {
    notFound();
  }

  const past = isPast(plan.date_time);
  const reviews = past ? getReviewsForPlan(plan.id) : [];
  const userReviewed = past ? hasUserReviewedPlan(currentUser.id, plan.id) : false;
  const isAttendee = plan.joined;

  return (
    <>
      <Header title="Plan" back />
      <main className="px-5 py-4">
        <PlanDetail plan={plan} currentUserId={currentUser.id} />

        {past && (
          <section className="mt-6 flex flex-col gap-4">
            {isAttendee && !userReviewed && (
              <ReviewForm planId={plan.id} userId={currentUser.id} />
            )}
            <div className="flex flex-col gap-3">
              <h2 className="text-[17px] font-bold text-ink">
                Reviews · {reviews.length}
              </h2>
              {reviews.length === 0 ? (
                <p className="text-sm text-muted">No reviews yet.</p>
              ) : (
                reviews.map((r) => <ReviewCard key={r.id} review={r} />)
              )}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

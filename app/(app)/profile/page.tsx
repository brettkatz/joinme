"use client";

import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Avatar } from "@/components/ui/Avatar";
import { ProfileTabs } from "./ProfileTabs";
import { useStore } from "@/lib/store";

export default function ProfilePage() {
  const {
    currentUser,
    getFriendIds,
    getUpcomingPlansForUser,
    getPastPlansForUser,
    getReviewsByUser,
  } = useStore();

  const friendIds = getFriendIds(currentUser.id);
  const upcoming = getUpcomingPlansForUser(currentUser.id);
  const past = getPastPlansForUser(currentUser.id);
  const reviews = getReviewsByUser(currentUser.id);

  const plansCount = upcoming.length + past.length;
  const ratedReviews = reviews.filter((r) => typeof r.rating === "number");
  const avgRating =
    ratedReviews.length > 0
      ? (
          ratedReviews.reduce((s, r) => s + (r.rating ?? 0), 0) /
          ratedReviews.length
        ).toFixed(1)
      : null;

  return (
    <>
      <Header
        title="Profile"
        right={
          <Link
            href="/settings"
            className="text-sm font-bold text-ink px-3 h-9 rounded-pill hover:bg-border/40 inline-flex items-center"
          >
            Edit
          </Link>
        }
      />
      <main className="px-5 py-4 flex flex-col gap-5">
        <div className="flex flex-col items-center gap-3 pt-2">
          <Avatar
            name={currentUser.display_name}
            username={currentUser.username}
            src={currentUser.avatar_url}
            size={72}
          />
          <div className="text-center">
            <h1 className="text-[22px] font-bold text-ink">{currentUser.display_name}</h1>
            <p className="text-muted text-[14px]">@{currentUser.username}</p>
            {currentUser.bio && (
              <p className="text-[14px] text-ink mt-2 max-w-sm">{currentUser.bio}</p>
            )}
          </div>
          <div className="flex gap-4 text-[13px]">
            <span className="font-bold text-ink">
              {plansCount} <span className="text-muted font-normal">plans</span>
            </span>
            <span className="text-border">·</span>
            <span className="font-bold text-ink">
              {friendIds.length}{" "}
              <span className="text-muted font-normal">friends</span>
            </span>
            {avgRating && (
              <>
                <span className="text-border">·</span>
                <span className="font-bold text-ink">
                  {avgRating}★{" "}
                  <span className="text-muted font-normal">avg</span>
                </span>
              </>
            )}
          </div>
        </div>

        <ProfileTabs
          upcoming={upcoming}
          past={past}
          reviews={reviews}
          currentUserId={currentUser.id}
        />
      </main>
    </>
  );
}

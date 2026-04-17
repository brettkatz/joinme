"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { CapacityBar } from "./CapacityBar";
import { JoinButton } from "./JoinButton";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { PinIcon, ClockIcon, ShareIcon, TrashIcon } from "@/components/ui/Icon";
import { formatFullDateTime, isHappeningNow, isPast } from "@/lib/utils";
import type { PlanWithDetails } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";
import { useStore } from "@/lib/store";

export function PlanDetail({
  plan,
  currentUserId,
}: {
  plan: PlanWithDetails;
  currentUserId: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const { cancelPlan } = useStore();
  const [confirmCancel, setConfirmCancel] = useState(false);

  const isCreator = plan.creator_id === currentUserId;
  const past = isPast(plan.date_time);
  const happening = isHappeningNow(plan.date_time);
  const capacityFull =
    typeof plan.capacity === "number" && plan.attendee_count >= plan.capacity;

  async function share() {
    const url = `${window.location.origin}/plan/${plan.id}`;
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copied!", { tone: "success" });
    } catch {
      toast("Could not copy link", { tone: "danger" });
    }
  }

  function handleCancel() {
    cancelPlan(plan.id);
    toast("Plan cancelled", { tone: "info" });
    router.push("/feed");
  }

  return (
    <div className="flex flex-col gap-5 pb-6">
      <div className="bg-white rounded-card border border-border p-6 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="text-[52px] leading-none">{plan.emoji}</div>
          <div className="flex items-center gap-1">
            <button
              onClick={share}
              aria-label="Share"
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-border/40"
            >
              <ShareIcon size={20} />
            </button>
            {isCreator && !past && (
              <button
                onClick={() => setConfirmCancel(true)}
                aria-label="Cancel plan"
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-border/40 text-danger"
              >
                <TrashIcon size={20} />
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {happening && <Badge tone="coral">Happening now</Badge>}
          {past && <Badge tone="muted">This plan has ended</Badge>}
          <Badge tone="neutral">
            {plan.visibility === "friends" ? "Friends only" : "Friends of friends"}
          </Badge>
        </div>

        <h1 className="text-[28px] font-bold text-ink leading-tight">{plan.title}</h1>

        <Link
          href={`/profile/${plan.creator.username}`}
          className="flex items-center gap-2 text-sm"
        >
          <Avatar
            name={plan.creator.display_name}
            username={plan.creator.username}
            src={plan.creator.avatar_url}
            size={32}
          />
          <span className="font-bold text-ink">{plan.creator.display_name}</span>
          <span className="text-muted">@{plan.creator.username}</span>
        </Link>

        <div className="flex flex-col gap-2 text-[15px] pt-1">
          <div className="flex items-center gap-2">
            <ClockIcon size={18} className="text-muted" />
            <span className="font-bold text-ink">{formatFullDateTime(plan.date_time)}</span>
          </div>
          {plan.location && (
            <div className="flex items-center gap-2">
              <PinIcon size={18} className="text-muted" />
              <span className="text-ink">{plan.location}</span>
            </div>
          )}
        </div>

        <p className="text-[15px] text-ink/90 whitespace-pre-wrap">{plan.description}</p>

        {typeof plan.capacity === "number" && (
          <div className="pt-1">
            <CapacityBar filled={plan.attendee_count} capacity={plan.capacity} />
          </div>
        )}

        {!past && (
          <JoinButton
            planId={plan.id}
            userId={currentUserId}
            creatorId={plan.creator_id}
            initialJoined={plan.joined}
            full={capacityFull}
            size="lg"
            fullWidth
          />
        )}
      </div>

      <div className="bg-white rounded-card border border-border p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-ink">
            Going · {plan.attendee_count}
          </h2>
        </div>
        {plan.attendees.length === 0 ? (
          <p className="text-sm text-muted">No one has joined yet.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-border">
            {plan.attendees.map((a) => (
              <li key={a.user_id} className="py-2.5">
                <Link
                  href={`/profile/${a.profile.username}`}
                  className="flex items-center gap-3"
                >
                  <Avatar
                    name={a.profile.display_name}
                    username={a.profile.username}
                    src={a.profile.avatar_url}
                    size={36}
                  />
                  <div className="flex flex-col">
                    <span className="font-bold text-ink text-sm">
                      {a.profile.display_name}
                      {a.user_id === plan.creator_id && (
                        <span className="ml-1.5 text-[11px] text-coral font-bold">HOST</span>
                      )}
                    </span>
                    <span className="text-[12px] text-muted">@{a.profile.username}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Modal
        open={confirmCancel}
        title="Cancel this plan?"
        description="This will permanently remove the plan and remove it from everyone's feeds."
        confirmLabel="Cancel plan"
        cancelLabel="Keep it"
        destructive
        onConfirm={handleCancel}
        onClose={() => setConfirmCancel(false)}
      />
    </div>
  );
}

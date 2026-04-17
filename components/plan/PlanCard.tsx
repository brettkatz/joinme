import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { AttendeeStack } from "./AttendeeStack";
import { CapacityBar } from "./CapacityBar";
import { FoFLabel } from "@/components/social/FoFLabel";
import { JoinButton } from "./JoinButton";
import { PinIcon, ClockIcon } from "@/components/ui/Icon";
import { formatRelativeTime, isHappeningNow, classNames } from "@/lib/utils";
import type { PlanWithDetails } from "@/lib/types";

interface Props {
  plan: PlanWithDetails;
  currentUserId: string;
}

export function PlanCard({ plan, currentUserId }: Props) {
  const happening = isHappeningNow(plan.date_time);
  const capacityFull =
    typeof plan.capacity === "number" && plan.attendee_count >= plan.capacity;

  return (
    <div className="flex flex-col gap-2">
      {plan.is_fof && plan.via_friend && <FoFLabel viaName={plan.via_friend.display_name} />}
      <Link
        href={`/plan/${plan.id}`}
        className={classNames(
          "bg-white rounded-card border border-border p-5 flex flex-col gap-4 transition-all",
          "hover:shadow-cardHover active:scale-[0.998]",
          happening && "ring-2 ring-coral/50 shadow-cardHover"
        )}
      >
        <div className="flex items-start gap-3">
          <div className="text-[28px] leading-none mt-0.5">{plan.emoji}</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              {happening && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-coral uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 bg-coral rounded-full animate-pulse" />
                  Happening now
                </span>
              )}
            </div>
            <h3 className="text-[17px] font-bold text-ink leading-tight truncate">
              {plan.title}
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-[13px] text-muted">
              <Avatar
                name={plan.creator.display_name}
                username={plan.creator.username}
                src={plan.creator.avatar_url}
                size={18}
              />
              <span className="truncate">{plan.creator.display_name}</span>
            </div>
          </div>
          <div className="shrink-0" onClick={(e) => e.preventDefault()}>
            <JoinButton
              planId={plan.id}
              userId={currentUserId}
              creatorId={plan.creator_id}
              initialJoined={plan.joined}
              full={capacityFull}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 text-[13px]">
          <div className="flex items-center gap-1.5 text-ink font-bold">
            <ClockIcon size={14} className="text-muted" />
            <span>{formatRelativeTime(plan.date_time)}</span>
          </div>
          {plan.location && (
            <div className="flex items-center gap-1.5 text-muted">
              <PinIcon size={14} />
              <span className="truncate">{plan.location}</span>
            </div>
          )}
        </div>

        <p className="text-[14px] text-ink/80 line-clamp-2">{plan.description}</p>

        <div className="flex items-center justify-between gap-3 pt-1">
          <AttendeeStack profiles={plan.attendees.map((a) => a.profile)} />
          {typeof plan.capacity === "number" ? (
            <div className="flex-1 max-w-[140px]">
              <CapacityBar filled={plan.attendee_count} capacity={plan.capacity} compact />
            </div>
          ) : (
            <span className="text-[12px] text-muted font-bold">
              {plan.attendee_count} going
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}

"use client";

import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { useStore } from "@/lib/store";

interface Props {
  planId: string;
  userId: string;
  creatorId: string;
  initialJoined: boolean;
  full?: boolean;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export function JoinButton({
  planId,
  userId,
  creatorId,
  initialJoined,
  full,
  size = "sm",
  fullWidth,
}: Props) {
  const { joinPlan, leavePlan } = useStore();
  const { toast } = useToast();

  const isCreator = userId === creatorId;
  const joined = initialJoined;

  function handleToggle(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (isCreator) return;

    if (joined) {
      leavePlan(planId);
      toast("Left plan", {
        tone: "info",
        actionLabel: "Undo",
        onAction: () => joinPlan(planId),
      });
    } else {
      joinPlan(planId);
      toast("Joined!", { tone: "success" });
    }
  }

  if (isCreator) {
    return (
      <Button variant="success" size={size} fullWidth={fullWidth} disabled>
        Host
      </Button>
    );
  }

  if (!joined && full) {
    return (
      <Button variant="secondary" size={size} fullWidth={fullWidth} disabled>
        Full
      </Button>
    );
  }

  if (joined) {
    return (
      <Button variant="success" size={size} fullWidth={fullWidth} onClick={handleToggle}>
        <CheckIcon size={16} /> Joined
      </Button>
    );
  }

  return (
    <Button variant="primary" size={size} fullWidth={fullWidth} onClick={handleToggle}>
      Join
    </Button>
  );
}

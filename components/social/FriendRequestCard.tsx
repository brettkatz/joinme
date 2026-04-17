"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@/lib/types";
import { useStore } from "@/lib/store";
import Link from "next/link";

export function FriendRequestCard({ requester }: { requester: Profile }) {
  const { respondToFriendRequest } = useStore();

  return (
    <div className="bg-white border border-border rounded-card p-4 flex items-center gap-3">
      <Link href={`/profile/${requester.username}`}>
        <Avatar
          name={requester.display_name}
          username={requester.username}
          src={requester.avatar_url}
          size={44}
        />
      </Link>
      <Link href={`/profile/${requester.username}`} className="flex-1 min-w-0">
        <p className="font-bold text-ink truncate text-sm">{requester.display_name}</p>
        <p className="text-[12px] text-muted truncate">@{requester.username}</p>
      </Link>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => respondToFriendRequest(requester.id, false)}
        >
          Decline
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => respondToFriendRequest(requester.id, true)}
        >
          Accept
        </Button>
      </div>
    </div>
  );
}

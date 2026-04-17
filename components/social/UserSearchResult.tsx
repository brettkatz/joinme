"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import type { Profile } from "@/lib/types";
import { useStore, type RelationshipStatus } from "@/lib/store";

export function UserSearchResult({
  user,
  status,
}: {
  user: Profile;
  status: RelationshipStatus;
}) {
  const { sendFriendRequest } = useStore();

  return (
    <div className="flex items-center gap-3 bg-white border border-border rounded-card p-3">
      <Link href={`/profile/${user.username}`} className="flex items-center gap-3 flex-1 min-w-0">
        <Avatar
          name={user.display_name}
          username={user.username}
          src={user.avatar_url}
          size={40}
        />
        <div className="flex-1 min-w-0">
          <p className="font-bold text-ink truncate text-sm">{user.display_name}</p>
          <p className="text-[12px] text-muted truncate">@{user.username}</p>
        </div>
      </Link>
      {status === "friends" && <Badge tone="success">Friends ✓</Badge>}
      {status === "pending_outgoing" && <Badge tone="muted">Pending...</Badge>}
      {status === "pending_incoming" && <Badge tone="coral">Respond above</Badge>}
      {status === "none" && (
        <Button size="sm" variant="primary" onClick={() => sendFriendRequest(user.id)}>
          Add Friend
        </Button>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Modal } from "@/components/ui/Modal";
import { TrashIcon } from "@/components/ui/Icon";
import { useState } from "react";
import { useStore } from "@/lib/store";
import type { Profile } from "@/lib/types";

export function FriendCard({ friend }: { friend: Profile }) {
  const [confirm, setConfirm] = useState(false);
  const { removeFriend } = useStore();

  return (
    <>
      <div className="flex items-center gap-3 bg-white border border-border rounded-card p-3">
        <Link href={`/profile/${friend.username}`} className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar
            name={friend.display_name}
            username={friend.username}
            src={friend.avatar_url}
            size={40}
          />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-ink truncate text-sm">{friend.display_name}</p>
            <p className="text-[12px] text-muted truncate">@{friend.username}</p>
          </div>
        </Link>
        <button
          onClick={() => setConfirm(true)}
          aria-label="Remove friend"
          className="text-muted hover:text-danger w-10 h-10 flex items-center justify-center rounded-full hover:bg-border/40"
        >
          <TrashIcon size={18} />
        </button>
      </div>
      <Modal
        open={confirm}
        title={`Remove ${friend.display_name}?`}
        description="You'll no longer see each other's plans."
        confirmLabel="Remove"
        cancelLabel="Cancel"
        destructive
        onConfirm={() => removeFriend(friend.id)}
        onClose={() => setConfirm(false)}
      />
    </>
  );
}

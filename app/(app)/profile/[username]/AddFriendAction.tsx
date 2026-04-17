"use client";

import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";

export function AddFriendAction({ targetUserId }: { targetUserId: string }) {
  const { sendFriendRequest } = useStore();
  const { toast } = useToast();

  return (
    <Button
      fullWidth
      onClick={() => {
        sendFriendRequest(targetUserId);
        toast("Friend request sent!", { tone: "success" });
      }}
    >
      Add Friend
    </Button>
  );
}

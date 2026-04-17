"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";

export default function InvitePage() {
  const params = useParams<{ username: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const {
    currentUser,
    getProfileByUsername,
    getRelationship,
    sendFriendRequest,
  } = useStore();

  const inviter = getProfileByUsername(params.username);

  if (!inviter) {
    return (
      <main className="px-6 py-10 text-center">
        <h1 className="text-[22px] font-bold">Invite not found</h1>
        <p className="text-muted mt-2 text-sm">
          The user @{params.username} doesn't exist.
        </p>
        <Link
          href="/feed"
          className="mt-6 inline-flex bg-coral text-white rounded-pill h-11 px-6 font-bold items-center"
        >
          Go to feed
        </Link>
      </main>
    );
  }

  function handleAccept() {
    if (!inviter) return;
    if (inviter.id === currentUser.id) {
      router.push("/feed");
      return;
    }
    const rel = getRelationship(inviter.id);
    if (rel === "friends") {
      toast("You're already friends!", { tone: "info" });
    } else if (rel === "pending_outgoing") {
      toast("Request already sent", { tone: "info" });
    } else if (rel === "pending_incoming") {
      toast(`${inviter.display_name} already sent you a request!`, { tone: "info" });
      router.push("/friends");
      return;
    } else {
      sendFriendRequest(inviter.id);
      toast("Friend request sent!", { tone: "success" });
    }
    router.push("/feed");
  }

  return (
    <main className="min-h-screen flex flex-col px-6 py-10">
      <Link href="/feed" className="text-[22px] font-bold tracking-tight">
        Join<span className="text-coral">Me</span>
      </Link>

      <div className="flex-1 flex flex-col items-center justify-center gap-5 text-center">
        <Avatar
          name={inviter.display_name}
          username={inviter.username}
          src={inviter.avatar_url}
          size={96}
        />
        <div>
          <h1 className="text-[26px] font-bold text-ink">
            {inviter.display_name} invited you to JoinMe
          </h1>
          <p className="text-muted text-[15px] mt-2">
            Spontaneous plans with real friends.
          </p>
        </div>
        <div className="w-full max-w-[320px]">
          <Button size="lg" fullWidth onClick={handleAccept}>
            Send friend request
          </Button>
        </div>
      </div>
    </main>
  );
}

"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AddFriendAction } from "./AddFriendAction";
import { useStore } from "@/lib/store";

export default function OtherProfilePage() {
  const params = useParams<{ username: string }>();
  const {
    currentUser,
    getProfileByUsername,
    getMutualFriendCount,
    getRelationship,
  } = useStore();

  const profile = getProfileByUsername(params.username);
  if (!profile) {
    notFound();
  }

  if (profile.id === currentUser.id) {
    return (
      <>
        <Header title="Profile" back />
        <main className="p-5">
          <p className="text-sm text-muted">
            That's you!{" "}
            <Link href="/profile" className="text-coral font-bold">
              Go to your profile
            </Link>
          </p>
        </main>
      </>
    );
  }

  const relationship = getRelationship(profile.id);
  const isFriend = relationship === "friends";
  const mutualCount = getMutualFriendCount(profile.id);

  return (
    <>
      <Header title={profile.display_name} back />
      <main className="px-5 py-4 flex flex-col gap-5">
        <div className="flex flex-col items-center gap-3 pt-2">
          <Avatar
            name={profile.display_name}
            username={profile.username}
            src={profile.avatar_url}
            size={72}
          />
          <div className="text-center">
            <h1 className="text-[22px] font-bold text-ink">{profile.display_name}</h1>
            <p className="text-muted text-[14px]">@{profile.username}</p>
            {profile.bio && isFriend && (
              <p className="text-[14px] text-ink mt-2 max-w-sm">{profile.bio}</p>
            )}
          </div>
          {!isFriend && mutualCount > 0 && (
            <Badge tone="purple">
              {mutualCount} mutual friend{mutualCount === 1 ? "" : "s"}
            </Badge>
          )}
          <div className="w-full max-w-[320px]">
            {relationship === "friends" ? (
              <Button variant="success" fullWidth disabled>
                Friends ✓
              </Button>
            ) : relationship === "pending_outgoing" ? (
              <Button variant="secondary" fullWidth disabled>
                Request Sent
              </Button>
            ) : relationship === "pending_incoming" ? (
              <Link
                href="/friends"
                className="bg-coral text-white rounded-pill h-11 font-bold flex items-center justify-center w-full"
              >
                Respond on Friends →
              </Link>
            ) : (
              <AddFriendAction targetUserId={profile.id} />
            )}
          </div>
        </div>

        {!isFriend && (
          <div className="bg-white border border-border rounded-card p-6 text-center">
            <p className="text-sm text-muted">
              Add {profile.display_name} as a friend to see their upcoming plans.
            </p>
          </div>
        )}
      </main>
    </>
  );
}

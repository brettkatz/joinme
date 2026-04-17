"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { SearchIcon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { FriendCard } from "@/components/social/FriendCard";
import { FriendRequestCard } from "@/components/social/FriendRequestCard";
import { UserSearchResult } from "@/components/social/UserSearchResult";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";

export default function FriendsPage() {
  const {
    currentUser,
    getPendingRequests,
    getFriends,
    searchProfiles,
    getRelationship,
  } = useStore();

  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const requests = getPendingRequests();
  const friends = useMemo(
    () =>
      getFriends(currentUser.id)
        .slice()
        .sort((a, b) => a.display_name.localeCompare(b.display_name)),
    [getFriends, currentUser.id]
  );

  const results = useMemo(() => {
    if (search.trim().length < 1) return [];
    return searchProfiles(search).map((u) => ({
      user: u,
      status: getRelationship(u.id),
    }));
  }, [search, searchProfiles, getRelationship]);

  async function copyInvite() {
    const url = `${window.location.origin}/invite/${currentUser.username}`;
    await navigator.clipboard.writeText(url);
    toast("Invite link copied!", { tone: "success" });
  }

  return (
    <>
      <Header title="Friends" />
      <main className="px-5 py-4 flex flex-col gap-5">
        <div className="relative">
          <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
            placeholder="Search by username or name..."
            className="w-full rounded-pill border border-border bg-white pl-10 pr-4 h-11 text-[15px] placeholder:text-muted focus:outline-none focus:border-coral"
          />
        </div>

        {search.trim().length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="text-[13px] font-bold text-muted uppercase tracking-wide">
              Results
            </h2>
            {results.length === 0 ? (
              <p className="text-sm text-muted">No users found.</p>
            ) : (
              results.map((r) => (
                <UserSearchResult key={r.user.id} user={r.user} status={r.status} />
              ))
            )}
          </section>
        )}

        {requests.length > 0 && (
          <section className="flex flex-col gap-2">
            <h2 className="text-[13px] font-bold text-muted uppercase tracking-wide">
              Friend Requests · {requests.length}
            </h2>
            {requests.map((r) => (
              <FriendRequestCard key={r.id} requester={r} />
            ))}
          </section>
        )}

        <section className="flex flex-col gap-2">
          <h2 className="text-[13px] font-bold text-muted uppercase tracking-wide">
            Your Friends · {friends.length}
          </h2>
          {friends.length === 0 ? (
            <div className="bg-white border border-border rounded-card p-6 text-center">
              <p className="text-sm text-muted">No friends yet. Share your invite link!</p>
            </div>
          ) : (
            friends.map((f) => <FriendCard key={f.id} friend={f} />)
          )}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-[13px] font-bold text-muted uppercase tracking-wide">
            Find Friends
          </h2>
          <Button variant="secondary" fullWidth onClick={copyInvite}>
            Share your invite link
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => toast("Coming soon", { tone: "info" })}
          >
            Import Contacts
          </Button>
          <Button
            variant="secondary"
            fullWidth
            onClick={() => toast("Coming soon", { tone: "info" })}
          >
            Connect Instagram
          </Button>
        </section>
      </main>
    </>
  );
}

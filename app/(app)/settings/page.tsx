"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/Toast";
import { validUsername } from "@/lib/utils";

export default function SettingsPage() {
  const { currentUser, updateProfile, setCurrentUser, getFriends } = useStore();
  const { toast } = useToast();

  const [displayName, setDisplayName] = useState(currentUser.display_name);
  const [username, setUsername] = useState(currentUser.username);
  const [bio, setBio] = useState(currentUser.bio ?? "");
  const [saving, setSaving] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({
    friend_request: true,
    plan_joined: true,
    friend_new_plan: true,
    review_prompt: true,
  });

  // For demo: list of profiles to switch into
  const switchable = [
    currentUser,
    ...getFriends(currentUser.id),
  ].slice(0, 4);

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!validUsername(username)) {
      toast("Username must be 3-20 chars, lowercase", { tone: "danger" });
      return;
    }
    setSaving(true);
    const result = updateProfile({
      display_name: displayName.trim(),
      username,
      bio: bio.trim() || null,
    });
    setSaving(false);
    if (!result.ok) {
      toast(result.error, { tone: "danger" });
      return;
    }
    toast("Profile saved", { tone: "success" });
  }

  return (
    <>
      <Header title="Settings" back />
      <main className="px-5 py-4 flex flex-col gap-8">
        <form onSubmit={saveProfile} className="flex flex-col gap-4">
          <h2 className="text-[17px] font-bold text-ink">Edit Profile</h2>
          <Input
            label="Display name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
          <Input
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            required
          />
          <Textarea
            label="Bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            maxLength={160}
            showCount
            placeholder="A sentence or two about you"
          />
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save"}
          </Button>
        </form>

        <section className="flex flex-col gap-3">
          <h2 className="text-[17px] font-bold text-ink">Demo</h2>
          <p className="text-[13px] text-muted">
            This is an in-memory demo — try switching into another user's perspective
            to see the app from their side.
          </p>
          <div className="flex flex-col gap-2">
            {switchable.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setCurrentUser(p.id);
                  toast(`Switched to ${p.display_name}`, { tone: "success" });
                }}
                className={
                  "bg-white border border-border rounded-card p-3 flex items-center gap-3 text-left hover:bg-border/20 transition-colors " +
                  (p.id === currentUser.id ? "ring-2 ring-coral" : "")
                }
              >
                <Avatar
                  name={p.display_name}
                  username={p.username}
                  src={p.avatar_url}
                  size={40}
                />
                <div className="flex-1">
                  <p className="font-bold text-sm text-ink">{p.display_name}</p>
                  <p className="text-[12px] text-muted">@{p.username}</p>
                </div>
                {p.id === currentUser.id && (
                  <span className="text-[11px] font-bold text-coral">CURRENT</span>
                )}
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-[17px] font-bold text-ink">Notifications</h2>
          {(
            [
              ["friend_request", "Friend requests"],
              ["plan_joined", "Someone joins your plan"],
              ["friend_new_plan", "Friends post new plans"],
              ["review_prompt", "Review prompts"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between bg-white border border-border rounded-card px-4 h-14"
            >
              <span className="text-sm text-ink font-bold">{label}</span>
              <Toggle
                checked={notifPrefs[key]}
                onChange={(v) => setNotifPrefs((p) => ({ ...p, [key]: v }))}
              />
            </label>
          ))}
        </section>
      </main>
    </>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={
        "w-11 h-6 rounded-full transition-colors " +
        (checked ? "bg-coral" : "bg-border")
      }
    >
      <span
        className={
          "block w-5 h-5 bg-white rounded-full shadow transition-transform " +
          (checked ? "translate-x-5" : "translate-x-0.5")
        }
      />
    </button>
  );
}

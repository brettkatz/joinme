"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { EmojiPicker } from "./EmojiPicker";
import { classNames, defaultPlanDateTime } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";
import { PinIcon } from "@/components/ui/Icon";
import { useStore } from "@/lib/store";

export function CreatePlanForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { createPlan } = useStore();

  const [emoji, setEmoji] = useState("🎉");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [when, setWhen] = useState(defaultPlanDateTime());
  const [capacity, setCapacity] = useState<string>("");
  const [visibility, setVisibility] = useState<"friends" | "friends_of_friends">("friends");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!title.trim()) return setError("Give your plan a title");
    if (!description.trim()) return setError("Add a description");
    if (!when) return setError("Pick a time");

    const capNum = capacity.trim() ? parseInt(capacity, 10) : null;
    if (capNum !== null && (isNaN(capNum) || capNum < 2)) {
      return setError("Capacity must be 2 or more");
    }

    setSubmitting(true);
    try {
      createPlan({
        title: title.trim(),
        description: description.trim(),
        emoji,
        location: location.trim() || null,
        date_time: new Date(when).toISOString(),
        capacity: capNum,
        visibility,
      });
      toast("Plan posted 🎉", { tone: "success" });
      router.push("/feed");
    } catch (err) {
      setError("Could not create plan");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      <div>
        <label className="text-[13px] font-bold text-ink mb-1.5 block">Pick a vibe</label>
        <EmojiPicker value={emoji} onChange={setEmoji} />
      </div>

      <Input
        label="Title"
        placeholder="Comedy show, pickup basketball..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={80}
      />

      <Textarea
        label="What's the plan?"
        placeholder="Give people a reason to show up..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={280}
        showCount
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="location" className="text-[13px] font-bold text-ink">
          Location <span className="text-muted font-normal">(optional)</span>
        </label>
        <div className="relative">
          <PinIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Comedy Cellar, 117 MacDougal St"
            className="w-full rounded-2xl border border-border bg-white pl-10 pr-4 py-3 text-[15px] placeholder:text-muted focus:outline-none focus:border-coral"
          />
        </div>
      </div>

      <Input
        label="When"
        type="datetime-local"
        value={when}
        onChange={(e) => setWhen(e.target.value)}
      />

      <Input
        label="Max spots"
        hint="Leave blank for unlimited"
        type="number"
        min={2}
        placeholder="Unlimited"
        value={capacity}
        onChange={(e) => setCapacity(e.target.value)}
      />

      <div>
        <label className="text-[13px] font-bold text-ink mb-1.5 block">Who can see this?</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: "friends" as const, label: "Friends only" },
            { id: "friends_of_friends" as const, label: "Friends of friends" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setVisibility(opt.id)}
              className={classNames(
                "h-12 rounded-pill font-bold text-sm border transition-colors",
                visibility === opt.id
                  ? "bg-ink text-white border-ink"
                  : "bg-white text-ink border-border hover:bg-border/40"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="text-sm text-danger">{error}</p>}

      <Button type="submit" fullWidth disabled={submitting} size="lg">
        {submitting ? "Posting..." : "Post Plan"}
      </Button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Input";
import { StarRating } from "./StarRating";
import { PhotoUpload, LocalPhoto } from "./PhotoUpload";
import { useToast } from "@/components/ui/Toast";
import { useStore } from "@/lib/store";

export function ReviewForm({ planId }: { planId: string; userId?: string }) {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState("");
  const [photos, setPhotos] = useState<LocalPhoto[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const { createReview } = useStore();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0 && !content.trim() && photos.length === 0) {
      toast("Add a rating, text, or photo", { tone: "info" });
      return;
    }
    setSubmitting(true);
    createReview(planId, {
      rating: rating || null,
      content: content.trim() || null,
      photoUrls: photos.map((p) => p.preview),
    });
    toast("Review posted", { tone: "success" });
    setSubmitting(false);
    setRating(0);
    setContent("");
    setPhotos([]);
  }

  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-4 bg-white border border-border rounded-card p-5"
    >
      <h3 className="text-[17px] font-bold text-ink">How was it?</h3>
      <StarRating value={rating} onChange={setRating} />
      <Textarea
        placeholder="Share a recap for everyone who went..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        maxLength={500}
        showCount
      />
      <div>
        <p className="text-[13px] font-bold text-ink mb-2">Photos (up to 5)</p>
        <PhotoUpload photos={photos} onChange={setPhotos} />
      </div>
      <Button type="submit" fullWidth disabled={submitting}>
        {submitting ? "Posting..." : "Post Review"}
      </Button>
    </form>
  );
}

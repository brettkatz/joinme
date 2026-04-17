import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { StarRating } from "./StarRating";
import type { ReviewWithDetails } from "@/lib/types";

export function ReviewCard({ review }: { review: ReviewWithDetails }) {
  return (
    <div className="bg-white border border-border rounded-card p-4 flex flex-col gap-3">
      <Link href={`/profile/${review.user.username}`} className="flex items-center gap-2">
        <Avatar
          name={review.user.display_name}
          username={review.user.username}
          src={review.user.avatar_url}
          size={36}
        />
        <div className="flex flex-col">
          <span className="font-bold text-ink text-sm">{review.user.display_name}</span>
          <span className="text-[12px] text-muted">@{review.user.username}</span>
        </div>
      </Link>
      {review.rating && <StarRating value={review.rating} readOnly size={18} />}
      {review.content && <p className="text-[14px] text-ink whitespace-pre-wrap">{review.content}</p>}
      {review.photos.length > 0 && (
        <div className="flex gap-2 overflow-x-auto">
          {review.photos.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <a key={p.id} href={p.photo_url} target="_blank" rel="noreferrer">
              <img
                src={p.photo_url}
                alt={p.caption ?? "photo"}
                className="w-24 h-24 rounded-xl object-cover"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

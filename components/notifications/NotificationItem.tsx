"use client";

import Link from "next/link";
import type { Notification } from "@/lib/types";
import { classNames } from "@/lib/utils";
import { useStore } from "@/lib/store";

function iconFor(type: Notification["type"]): string {
  switch (type) {
    case "friend_request":
      return "👋";
    case "friend_accepted":
      return "🤝";
    case "plan_joined":
      return "🎉";
    case "friend_new_plan":
      return "✨";
    case "plan_reminder":
      return "⏰";
    case "review_prompt":
      return "⭐";
  }
}

function hrefFor(n: Notification, usernameMap: Map<string, string>): string {
  switch (n.type) {
    case "friend_request":
      return "/friends";
    case "friend_accepted":
      return n.reference_id && usernameMap.get(n.reference_id)
        ? `/profile/${usernameMap.get(n.reference_id)}`
        : "/friends";
    case "plan_joined":
    case "friend_new_plan":
    case "plan_reminder":
    case "review_prompt":
      return n.reference_id ? `/plan/${n.reference_id}` : "/feed";
  }
}

export function NotificationItem({
  notification,
  usernameMap,
}: {
  notification: Notification;
  usernameMap: Map<string, string>;
}) {
  const { markNotificationRead } = useStore();

  const href = hrefFor(notification, usernameMap);
  const ago = relativeAgo(notification.created_at);

  return (
    <Link
      href={href}
      onClick={() => markNotificationRead(notification.id)}
      className={classNames(
        "flex gap-3 items-start p-4 border-b border-border",
        !notification.read && "bg-white"
      )}
    >
      <div className="text-2xl">{iconFor(notification.type)}</div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-ink text-sm">{notification.title}</p>
        {notification.body && (
          <p className="text-[13px] text-muted truncate">{notification.body}</p>
        )}
        <p className="text-[11px] text-muted mt-1">{ago}</p>
      </div>
      {!notification.read && (
        <span className="w-2 h-2 bg-coral rounded-full mt-2 shrink-0" />
      )}
    </Link>
  );
}

function relativeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

"use client";

import { useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { useStore } from "@/lib/store";

export default function NotificationsPage() {
  const { getNotifications, getProfile, markAllNotificationsRead } = useStore();
  const notifications = getNotifications();

  const usernameMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const n of notifications) {
      if (
        n.reference_id &&
        (n.type === "friend_request" || n.type === "friend_accepted")
      ) {
        const p = getProfile(n.reference_id);
        if (p) m.set(n.reference_id, p.username);
      }
    }
    return m;
  }, [notifications, getProfile]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <>
      <Header title="Notifications" back />
      <main className="flex flex-col">
        {unreadCount > 0 && (
          <div className="px-5 py-3 flex justify-end">
            <button
              onClick={markAllNotificationsRead}
              className="text-sm font-bold text-coral hover:underline"
            >
              Mark all as read
            </button>
          </div>
        )}
        {notifications.length === 0 ? (
          <div className="p-10 text-center text-muted text-sm">
            No notifications yet.
          </div>
        ) : (
          notifications.map((n) => (
            <NotificationItem
              key={n.id}
              notification={n}
              usernameMap={usernameMap}
            />
          ))
        )}
      </main>
    </>
  );
}

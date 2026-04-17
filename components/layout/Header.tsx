"use client";

import Link from "next/link";
import { BellIcon, ArrowLeftIcon } from "@/components/ui/Icon";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface Props {
  title?: string;
  showLogo?: boolean;
  unreadCount?: number;
  back?: boolean;
  right?: ReactNode;
}

export function Header({ title, showLogo, unreadCount = 0, back, right }: Props) {
  const router = useRouter();
  return (
    <header className="sticky top-0 z-30 bg-bg/90 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-app px-5 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {back && (
            <button
              onClick={() => router.back()}
              aria-label="Back"
              className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full hover:bg-border/40"
            >
              <ArrowLeftIcon size={22} />
            </button>
          )}
          {showLogo ? (
            <Link href="/feed" className="text-[22px] font-bold tracking-tight text-ink">
              Join<span className="text-coral">Me</span>
            </Link>
          ) : (
            <h1 className="text-[17px] font-bold text-ink">{title}</h1>
          )}
        </div>
        <div className="flex items-center gap-1">
          {right}
          {showLogo && (
            <Link
              href="/notifications"
              aria-label="Notifications"
              className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-border/40"
            >
              <BellIcon size={22} />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-coral rounded-full ring-2 ring-bg" />
              )}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, UsersIcon, UserIcon, PlusIcon } from "@/components/ui/Icon";
import { classNames } from "@/lib/utils";

interface Props {
  pendingRequests?: number;
}

export function BottomNav({ pendingRequests = 0 }: Props) {
  const pathname = usePathname();
  const isActive = (prefix: string) => pathname.startsWith(prefix);
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="mx-auto max-w-app px-6 h-16 flex items-center justify-between relative">
        <NavItem href="/feed" active={isActive("/feed")} label="Feed">
          <HomeIcon size={24} strokeWidth={isActive("/feed") ? 2.5 : 2} />
        </NavItem>
        <NavItem href="/friends" active={isActive("/friends")} label="Friends" badge={pendingRequests}>
          <UsersIcon size={24} strokeWidth={isActive("/friends") ? 2.5 : 2} />
        </NavItem>
        <Link
          href="/create"
          aria-label="Create plan"
          className="absolute left-1/2 -translate-x-1/2 -top-5 bg-coral hover:bg-coral-light text-white rounded-full w-14 h-14 flex items-center justify-center shadow-cardHover transition-colors"
        >
          <PlusIcon size={28} strokeWidth={2.5} />
        </Link>
        <span className="w-14" />
        <NavItem href="/profile" active={isActive("/profile")} label="Profile">
          <UserIcon size={24} strokeWidth={isActive("/profile") ? 2.5 : 2} />
        </NavItem>
      </div>
    </nav>
  );
}

function NavItem({
  href,
  active,
  label,
  children,
  badge,
}: {
  href: string;
  active: boolean;
  label: string;
  children: React.ReactNode;
  badge?: number;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={classNames(
        "flex flex-col items-center justify-center gap-0.5 w-14 relative",
        active ? "text-coral" : "text-muted hover:text-ink"
      )}
    >
      {children}
      <span className="text-[10px] font-bold">{label}</span>
      {badge && badge > 0 ? (
        <span className="absolute top-0 right-2 min-w-[16px] h-[16px] bg-coral text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
          {badge > 9 ? "9+" : badge}
        </span>
      ) : null}
    </Link>
  );
}

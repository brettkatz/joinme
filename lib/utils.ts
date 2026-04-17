// Deterministic color from a string, for avatars.
const AVATAR_PALETTE = [
  "#F4845F",
  "#E8503A",
  "#8B5CF6",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EC4899",
  "#14B8A6",
  "#6366F1",
  "#EF4444",
];

export function avatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const idx = Math.abs(hash) % AVATAR_PALETTE.length;
  return AVATAR_PALETTE[idx];
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function formatRelativeTime(iso: string): string {
  const date = new Date(iso);
  const now = new Date();

  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);

  const hour = date.getHours();
  const minute = date.getMinutes();
  const timeStr = formatTime(hour, minute);

  if (sameDay(date, now)) return `Tonight at ${timeStr}`;
  if (sameDay(date, tomorrow)) return `Tomorrow at ${timeStr}`;

  const diffDays = Math.floor((date.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 7 && diffDays > 0) {
    const weekday = date.toLocaleDateString("en-US", { weekday: "short" });
    return `${weekday}, ${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} · ${timeStr}`;
  }

  return `${date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} · ${timeStr}`;
}

export function formatTime(hour: number, minute: number): string {
  const period = hour >= 12 ? "pm" : "am";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return minute === 0 ? `${h12}${period}` : `${h12}:${minute.toString().padStart(2, "0")}${period}`;
}

export function formatFullDateTime(iso: string): string {
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
  const time = formatTime(d.getHours(), d.getMinutes());
  return `${date} at ${time}`;
}

// Time-based helpers for feed filtering & lifecycle.
export function isToday(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  return sameDay(d, now);
}

export function isThisWeekend(iso: string): boolean {
  const d = new Date(iso);
  const now = new Date();
  // This weekend: Friday 5pm -> Sunday 23:59
  const day = now.getDay(); // 0 Sun … 6 Sat
  const friday = new Date(now);
  const daysUntilFriday = (5 - day + 7) % 7;
  friday.setDate(now.getDate() + daysUntilFriday);
  friday.setHours(17, 0, 0, 0);
  const sundayEnd = new Date(friday);
  sundayEnd.setDate(friday.getDate() + 2);
  sundayEnd.setHours(23, 59, 59, 999);
  return d >= friday && d <= sundayEnd;
}

export function isHappeningNow(iso: string): boolean {
  const d = new Date(iso).getTime();
  const now = Date.now();
  return Math.abs(d - now) <= 60 * 60 * 1000; // within 1 hour
}

export function isPast(iso: string): boolean {
  const d = new Date(iso).getTime();
  const now = Date.now();
  // Past if start was more than 3 hours ago
  return now - d > 3 * 60 * 60 * 1000;
}

export function formatCountdown(iso: string): string {
  const diff = new Date(iso).getTime() - Date.now();
  if (diff < 0) return "started";
  const mins = Math.floor(diff / (1000 * 60));
  if (mins < 60) return `in ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `in ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `in ${days}d`;
}

export function validUsername(u: string): boolean {
  return /^[a-z0-9_]{3,20}$/.test(u);
}

// Round time up to nearest 30 minutes, then +2 hours
export function defaultPlanDateTime(): string {
  const d = new Date();
  d.setHours(d.getHours() + 2);
  const min = d.getMinutes();
  const next = min < 30 ? 30 : 60;
  d.setMinutes(next === 60 ? 0 : 30, 0, 0);
  if (next === 60) d.setHours(d.getHours() + 1);
  // To input local datetime format
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function pairKey(a: string, b: string): [string, string] {
  return a < b ? [a, b] : [b, a];
}

export function classNames(...xs: (string | false | null | undefined)[]): string {
  return xs.filter(Boolean).join(" ");
}

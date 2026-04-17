import { avatarColor, classNames, getInitials } from "@/lib/utils";

interface Props {
  name: string;
  username?: string;
  src?: string | null;
  size?: number;
  className?: string;
  ring?: boolean;
}

export function Avatar({ name, username, src, size = 40, className, ring }: Props) {
  const seed = username ?? name;
  const bg = avatarColor(seed);
  const fontSize = Math.max(10, Math.round(size * 0.4));
  return (
    <div
      className={classNames(
        "inline-flex items-center justify-center rounded-full text-white font-bold overflow-hidden shrink-0",
        ring && "ring-2 ring-white",
        className
      )}
      style={{ width: size, height: size, backgroundColor: bg, fontSize }}
      aria-label={name}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
}

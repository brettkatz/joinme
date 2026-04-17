import { Avatar } from "@/components/ui/Avatar";
import type { Profile } from "@/lib/types";

interface Props {
  profiles: Profile[];
  max?: number;
  size?: number;
}

export function AttendeeStack({ profiles, max = 4, size = 28 }: Props) {
  const shown = profiles.slice(0, max);
  const remainder = profiles.length - shown.length;
  return (
    <div className="flex items-center">
      <div className="flex -space-x-2">
        {shown.map((p) => (
          <Avatar
            key={p.id}
            name={p.display_name}
            username={p.username}
            src={p.avatar_url}
            size={size}
            ring
          />
        ))}
      </div>
      {remainder > 0 && (
        <span className="ml-2 text-[12px] font-bold text-muted">+{remainder}</span>
      )}
    </div>
  );
}

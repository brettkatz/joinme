"use client";

import { Tabs } from "@/components/ui/Tabs";

export type FeedFilter = "all" | "tonight" | "weekend" | "mine";

export function FilterTabs({
  value,
  onChange,
}: {
  value: FeedFilter;
  onChange: (v: FeedFilter) => void;
}) {
  return (
    <div className="px-5 py-3 bg-bg sticky top-14 z-20">
      <Tabs
        value={value}
        onChange={onChange}
        tabs={[
          { id: "all", label: "All" },
          { id: "tonight", label: "Tonight" },
          { id: "weekend", label: "This Weekend" },
          { id: "mine", label: "My Plans" },
        ]}
      />
    </div>
  );
}

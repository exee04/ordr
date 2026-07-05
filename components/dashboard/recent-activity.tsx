import { History } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";
import type { ActivityItem, UrgencyTone } from "@/lib/types";

interface RecentActivityProps {
  items: ActivityItem[];
  title?: string;
}

const DOT_TONE: Record<UrgencyTone, string> = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  neutral: "bg-muted-foreground",
};

export function RecentActivity({
  items,
  title = "Recent Activity",
}: RecentActivityProps) {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-5 py-3.5">
        <h2 className="text-[13.5px] font-semibold text-foreground">{title}</h2>
      </div>

      {items.length > 0 ? (
        <ul className="px-5 py-4">
          {items.map((item, index) => (
            <li key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
              {index !== items.length - 1 && (
                <span className="absolute left-[3px] top-3 h-full w-px bg-border" />
              )}
              <span
                className={cn(
                  "relative mt-1.5 h-[7px] w-[7px] shrink-0 rounded-full",
                  DOT_TONE[item.tone],
                )}
              />
              <div className="min-w-0 flex-1">
                <p className="text-[13px] leading-snug text-foreground">
                  <span className="font-data text-muted">
                    {item.orderNumber}
                  </span>{" "}
                  {item.description}
                </p>
                <p className="mt-0.5 font-data text-[11.5px] text-muted-foreground">
                  {item.timestamp}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={History}
          title="No activity yet"
          description="Updates to this order will show up here."
        />
      )}
    </div>
  );
}

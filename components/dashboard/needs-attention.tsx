import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import { cn } from "@/lib/utils";
import type { AttentionItem, UrgencyTone } from "@/lib/types";

interface NeedsAttentionProps {
  items: AttentionItem[];
}

const WAIT_TONE: Record<UrgencyTone, string> = {
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-info",
  neutral: "text-muted",
};

export function NeedsAttention({ items }: NeedsAttentionProps) {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <h2 className="text-[13.5px] font-semibold text-foreground">
          Needs Attention
        </h2>
        <span className="font-data text-[12px] text-muted">
          {items.length} {items.length === 1 ? "order" : "orders"}
        </span>
      </div>
      <ul className="divide-y divide-border">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-background/60",
              item.blocked && "bg-danger-bg/30 border-l-2 border-l-danger",
            )}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-data text-[12.5px] text-muted">
                  {item.orderNumber}
                </span>
                <span className="truncate text-[13.5px] font-medium text-foreground">
                  {item.customer}
                </span>
                {item.blocked && (
                  <span className="flex items-center gap-1 text-[11.5px] font-medium text-danger">
                    <AlertTriangle className="h-3 w-3" strokeWidth={2} />
                    Blocked
                  </span>
                )}
              </div>
              <div className="mt-1 flex items-center gap-2">
                <StatusBadge label={item.stage} tone="neutral" />
                <span
                  className={cn(
                    "font-data text-[11.5px]",
                    WAIT_TONE[item.tone],
                  )}
                >
                  waiting {item.waitingSince}
                </span>
              </div>
            </div>
            <Link
              href={`/orders/${item.id}`}
              className={cn(
                "shrink-0 rounded-md px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors",
                item.blocked
                  ? "bg-danger hover:bg-danger/90"
                  : "bg-accent hover:bg-accent/90",
              )}
            >
              {item.blocked ? "Resolve Issue" : item.action}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

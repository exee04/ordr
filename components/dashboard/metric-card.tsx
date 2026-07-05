import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { UrgencyTone } from "@/lib/types";

interface MetricCardProps {
  label: string;
  value: number;
  tone?: UrgencyTone;
  href?: string;
}

const VALUE_TONE: Record<UrgencyTone, string> = {
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-info",
  neutral: "text-foreground",
};

export function MetricCard({
  label,
  value,
  tone = "neutral",
  href,
}: MetricCardProps) {
  const content = (
    <>
      <div className="flex items-center justify-between">
        <p className="text-[12.5px] text-muted">{label}</p>
        {href && (
          <ChevronRight
            className="h-3.5 w-3.5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-accent"
            strokeWidth={1.75}
          />
        )}
      </div>
      <p
        className={cn(
          "mt-1.5 font-data text-[26px] font-medium leading-none",
          VALUE_TONE[tone],
        )}
      >
        {value}
      </p>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          "group block rounded-lg border border-border bg-surface px-5 py-4",
          "shadow-[0_1px_2px_rgba(44,57,71,0.04)] transition-all duration-150",
          "hover:-translate-y-0.5 hover:border-accent/40 hover:bg-background/60 hover:shadow-md",
          "active:translate-y-0 active:shadow-sm",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        )}
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-surface px-5 py-4">
      {content}
    </div>
  );
}

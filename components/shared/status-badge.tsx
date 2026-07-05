import { cn } from "@/lib/utils";
import type { UrgencyTone } from "@/lib/types";

interface StatusBadgeProps {
  label: string;
  tone?: UrgencyTone;
}

const TONE_STYLES: Record<UrgencyTone, string> = {
  success: "bg-success-bg text-success",
  warning: "bg-warning-bg text-warning",
  danger: "bg-danger-bg text-danger",
  info: "bg-info-bg text-info",
  neutral: "bg-background text-muted",
};

export function StatusBadge({ label, tone = "neutral" }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-medium",
        TONE_STYLES[tone],
      )}
    >
      {label}
    </span>
  );
}

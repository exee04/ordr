import { CheckCircle2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { WORKFLOW_STAGES, STAGE_INFO, type WorkflowStage } from "@/lib/types";

interface TimelineProps {
  currentStage: WorkflowStage;
  blocked?: boolean;
  onAdvance?: () => void;
  onResolve?: () => void;
}

export function Timeline({
  currentStage,
  blocked,
  onAdvance,
  onResolve,
}: TimelineProps) {
  const currentIndex = WORKFLOW_STAGES.indexOf(currentStage);

  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border px-5 py-3.5">
        <h2 className="text-[13.5px] font-semibold text-foreground">
          Workflow
        </h2>
      </div>

      <ol className="px-5 py-2">
        {WORKFLOW_STAGES.map((stage, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isLast = index === WORKFLOW_STAGES.length - 1;
          const info = STAGE_INFO[stage];

          return (
            <li key={stage} className="relative flex gap-3.5">
              {!isLast && (
                <span
                  className={cn(
                    "absolute left-[9px] top-6 w-px",
                    isCurrent ? "h-[calc(100%-8px)]" : "h-[calc(100%-24px)]",
                    isCompleted ? "bg-success/40" : "bg-border",
                  )}
                />
              )}

              <span className="relative mt-3.5 shrink-0">
                {isCompleted ? (
                  <CheckCircle2
                    className="h-[18px] w-[18px] text-success"
                    strokeWidth={1.75}
                  />
                ) : isCurrent && blocked ? (
                  <AlertTriangle
                    className="h-[18px] w-[18px] text-danger"
                    strokeWidth={1.75}
                  />
                ) : (
                  <span
                    className={cn(
                      "flex h-[18px] w-[18px] items-center justify-center rounded-full border-2",
                      isCurrent ? "border-accent" : "border-border-strong",
                    )}
                  >
                    {isCurrent && (
                      <span className="h-[6px] w-[6px] rounded-full bg-accent" />
                    )}
                  </span>
                )}
              </span>

              {isCurrent ? (
                <div
                  className={cn(
                    "mb-4 mt-2 flex-1 rounded-lg border p-4",
                    blocked
                      ? "border-danger-bg bg-danger-bg/40"
                      : "border-info-bg bg-info-bg/50",
                  )}
                >
                  <p className="text-[13.5px] font-semibold text-foreground">
                    {stage}
                  </p>
                  <p className="mt-1 text-[12.5px] text-muted">
                    {blocked
                      ? "This stage is blocked and needs attention before it can continue."
                      : isLast
                        ? "This order has reached the final stage."
                        : info.description}
                  </p>
                  {blocked ? (
                    <button
                      type="button"
                      onClick={onResolve}
                      disabled={!onResolve}
                      className="mt-3 rounded-md bg-danger px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-danger/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Resolve Issue
                    </button>
                  ) : (
                    !isLast && (
                      <button
                        type="button"
                        onClick={onAdvance}
                        disabled={!onAdvance}
                        className="mt-3 rounded-md bg-accent px-3 py-1.5 text-[12.5px] font-medium text-white transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {info.action}
                      </button>
                    )
                  )}
                </div>
              ) : (
                <p
                  className={cn(
                    "flex-1 py-3.5 text-[13px]",
                    isCompleted ? "text-foreground" : "text-muted",
                  )}
                >
                  {stage}
                  {isCompleted && (
                    <span className="ml-2 text-[11.5px] text-muted-foreground">
                      Completed
                    </span>
                  )}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

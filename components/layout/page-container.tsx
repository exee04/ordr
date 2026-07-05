import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className={cn("mx-auto max-w-6xl px-8 py-8", className)}>
        {children}
      </div>
    </div>
  );
}

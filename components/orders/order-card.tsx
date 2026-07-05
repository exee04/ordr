import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Order } from "@/lib/types";

interface OrderCardProps {
  order: Order;
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function OrderCard({ order }: OrderCardProps) {
  return (
    <Link
      href={`/orders/${order.id}`}
      className="group flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-background/60"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-data text-[12.5px] text-muted">
            {order.orderNumber}
          </span>
          <span className="truncate text-[13.5px] font-medium text-foreground">
            {order.customer}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <StatusBadge label={order.stage} tone="neutral" />
          <span className="font-data text-[11.5px] text-muted-foreground">
            {order.itemCount} items · {order.updatedAt}
          </span>
        </div>
      </div>

      <span className="shrink-0 font-data text-[13px] text-foreground">
        {currencyFormatter.format(order.total)}
      </span>

      <ChevronRight
        className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </Link>
  );
}

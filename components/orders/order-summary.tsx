import { StatusBadge } from "@/components/shared/status-badge";
import type { OrderDetail } from "@/lib/types";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

interface OrderSummaryProps {
  order: OrderDetail;
}

export function OrderSummary({ order }: OrderSummaryProps) {
  return (
    <div className="rounded-lg border border-border bg-surface px-5 py-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[15px] font-semibold text-foreground">
              {order.customer}
            </h2>
            <span className="font-data text-[12.5px] text-muted">
              {order.orderNumber}
            </span>
          </div>
          <p className="mt-0.5 text-[12.5px] text-muted">
            {order.email} · {order.phone}
          </p>
        </div>
        <StatusBadge
          label={order.blocked ? "Blocked" : order.stage}
          tone={order.blocked ? "danger" : "neutral"}
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-4">
        <div>
          <p className="text-[11.5px] text-muted">Order Date</p>
          <p className="mt-0.5 font-data text-[13px] text-foreground">
            {order.orderDate}
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-muted">Items</p>
          <p className="mt-0.5 font-data text-[13px] text-foreground">
            {order.itemCount}
          </p>
        </div>
        <div>
          <p className="text-[11.5px] text-muted">Total</p>
          <p className="mt-0.5 font-data text-[13px] text-foreground">
            {currencyFormatter.format(order.total)}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { History as HistoryIcon, Search } from "lucide-react";
import { CheckCircle2, AlertTriangle, Info, Circle } from "lucide-react";
import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/layout/page-container";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";
import { useActivityItems, useOrders } from "@/lib/hooks";
import type { UrgencyTone } from "@/lib/types";

const TONE_ICON: Record<UrgencyTone, typeof CheckCircle2> = {
  success: CheckCircle2,
  danger: AlertTriangle,
  info: Info,
  warning: AlertTriangle,
  neutral: Circle,
};

const TONE_COLOR: Record<UrgencyTone, string> = {
  success: "text-success",
  danger: "text-danger",
  info: "text-info",
  warning: "text-warning",
  neutral: "text-muted-foreground",
};

const FILTERS: { key: UrgencyTone | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "success", label: "Completed" },
  { key: "info", label: "Updates" },
  { key: "danger", label: "Issues" },
];

export default function HistoryPage() {
  const activity = useActivityItems();
  const orders = useOrders();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");

  const orderById = useMemo(
    () => new Map(orders.map((o) => [o.orderNumber, o])),
    [orders],
  );

  const filtered = useMemo(() => {
    return activity.filter((item) => {
      const matchesFilter = filter === "all" || item.tone === filter;
      const matchesQuery =
        query.trim() === "" ||
        item.orderNumber.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        orderById
          .get(item.orderNumber)
          ?.customer.toLowerCase()
          .includes(query.toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [activity, query, filter, orderById]);

  return (
    <>
      <Header
        title="History"
        description="A complete log of activity across every order."
      />
      <PageContainer>
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search order, customer, or event..."
              className="w-full rounded-md border border-border bg-surface py-1.5 pl-8 pr-3 text-[13px] text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-[12.5px] font-medium transition-colors",
                  filter === f.key
                    ? "bg-primary text-white"
                    : "text-muted hover:bg-background hover:text-foreground",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-border bg-surface">
          {filtered.length > 0 ? (
            <ul className="divide-y divide-border">
              {filtered.map((item) => {
                const Icon = TONE_ICON[item.tone];
                const order = orderById.get(item.orderNumber);
                return (
                  <li
                    key={item.id}
                    className="flex items-center gap-3.5 px-5 py-3.5"
                  >
                    <Icon
                      className={cn("h-4 w-4 shrink-0", TONE_COLOR[item.tone])}
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        {order ? (
                          <Link
                            href={`/orders/${order.id}`}
                            className="font-data text-[12.5px] text-muted hover:text-accent hover:underline"
                          >
                            {item.orderNumber}
                          </Link>
                        ) : (
                          <span className="font-data text-[12.5px] text-muted">
                            {item.orderNumber}
                          </span>
                        )}
                        {order && (
                          <span className="truncate text-[13px] text-foreground">
                            {order.customer}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[13px] text-muted">
                        {item.description}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                        by {item.actor ?? "Operations Manager"}
                      </p>
                    </div>
                    <span className="shrink-0 font-data text-[11.5px] text-muted-foreground">
                      {item.timestamp}
                    </span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState
              icon={HistoryIcon}
              title="No activity yet"
              description={
                activity.length === 0
                  ? "Actions taken on orders will be recorded here."
                  : "No events match your search or filter."
              }
            />
          )}
        </div>
      </PageContainer>
    </>
  );
}

"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { PackageSearch } from "lucide-react";
import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/layout/page-container";
import { OrderCard } from "@/components/orders/order-card";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";
import { useOrders } from "@/lib/hooks";
import { STAGE_TO_BUCKET, type OrderBucket } from "@/lib/types";

const TABS: { key: OrderBucket; label: string }[] = [
  { key: "incoming", label: "Incoming" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

const BUCKET_COPY: Record<OrderBucket, { title: string; description: string }> =
  {
    incoming: {
      title: "Incoming Orders",
      description: "New orders awaiting intake confirmation.",
    },
    active: {
      title: "Active Orders",
      description:
        "Orders currently moving through payment, inventory, preparation, or delivery.",
    },
    completed: {
      title: "Completed Orders",
      description: "Orders that have reached Order Completion.",
    },
  };

function isValidBucket(value: string | null): value is OrderBucket {
  return value === "incoming" || value === "active" || value === "completed";
}

function OrdersContent() {
  const ORDERS = useOrders();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState<OrderBucket>(
    isValidBucket(tabParam) ? tabParam : "active",
  );

  // Keep in sync if the person arrives via a dashboard link while already on this page
  useEffect(() => {
    if (isValidBucket(tabParam) && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabParam]);

  const counts = useMemo(() => {
    return ORDERS.reduce(
      (acc, order) => {
        acc[STAGE_TO_BUCKET[order.stage]] += 1;
        return acc;
      },
      { incoming: 0, active: 0, completed: 0 } as Record<OrderBucket, number>,
    );
  }, [ORDERS]);

  const visibleOrders = useMemo(
    () => ORDERS.filter((order) => STAGE_TO_BUCKET[order.stage] === activeTab),
    [ORDERS, activeTab],
  );

  const bucketCopy = BUCKET_COPY[activeTab];

  return (
    <>
      <Header title="Orders" description="Every order, at its current stage." />
      <PageContainer>
        <div className="flex items-center gap-1 border-b border-border">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "relative flex items-center gap-1.5 px-3.5 py-2.5 text-[13px] font-medium transition-colors",
                activeTab === tab.key
                  ? "text-foreground"
                  : "text-muted hover:text-foreground",
              )}
            >
              {tab.label}
              <span className="font-data text-[11.5px] text-muted-foreground">
                {counts[tab.key]}
              </span>
              <span
                className={cn(
                  "absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-accent transition-opacity",
                  activeTab === tab.key ? "opacity-100" : "opacity-0",
                )}
              />
            </button>
          ))}
        </div>

        <div className="mt-4 mb-2">
          <h2 className="text-[13.5px] font-semibold text-foreground">
            {bucketCopy.title}
          </h2>
          <p className="mt-0.5 text-[12.5px] text-muted">
            {bucketCopy.description}
          </p>
        </div>

        <div className="rounded-lg border border-border bg-surface">
          {visibleOrders.length > 0 ? (
            <div className="divide-y divide-border">
              {visibleOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={PackageSearch}
              title="No orders here"
              description={`There are no orders in ${bucketCopy.title.toLowerCase()} right now.`}
            />
          )}
        </div>
      </PageContainer>
    </>
  );
}

export default function OrdersPage() {
  return (
    <Suspense fallback={null}>
      <OrdersContent />
    </Suspense>
  );
}

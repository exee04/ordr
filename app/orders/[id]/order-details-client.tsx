"use client";

import { notFound, useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/layout/page-container";
import { OrderSummary } from "@/components/orders/order-summary";
import { Timeline } from "@/components/orders/timeline";
import { Attachments } from "@/components/orders/attachments";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { getOrderDetail } from "@/lib/mock-data";
import { STAGE_INFO } from "@/lib/types";
import { orderStore } from "@/lib/store";
import {
  useOrder,
  useOrders,
  useActivityItems,
  useAttachments,
} from "@/lib/hooks";

export function OrderDetailsClient({ id }: { id: string }) {
  const router = useRouter();
  const liveOrder = useOrder(id);
  const allOrders = useOrders();
  const activityItems = useActivityItems();
  const staticDetail = getOrderDetail(id);

  if (!liveOrder || !staticDetail) notFound();

  const isBlocked = orderStore.isBlocked(id);
  const canAdvance = orderStore.canAdvance(id);
  const actionLabel = canAdvance
    ? STAGE_INFO[liveOrder.stage].action
    : "Completed";

  const currentIndex = allOrders.findIndex((o) => o.id === id);
  const prevOrder = currentIndex > 0 ? allOrders[currentIndex - 1] : null;
  const nextOrder =
    currentIndex < allOrders.length - 1 ? allOrders[currentIndex + 1] : null;

  const liveAttachments = useAttachments(id);

  const order = {
    ...staticDetail,
    stage: liveOrder.stage,
    updatedAt: liveOrder.updatedAt,
    blocked: isBlocked,
    attachments: liveAttachments,
  };
  const activity = activityItems.filter(
    (a) => a.orderNumber === order.orderNumber,
  );

  return (
    <>
      <Header title={order.orderNumber} description={order.customer} />
      <PageContainer>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => router.push("/orders")}
                className="flex items-center gap-1.5 text-[13px] font-medium text-muted hover:text-foreground transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Orders
              </button>

              <span className="h-4 w-px bg-border" />

              <button
                type="button"
                disabled={!prevOrder}
                onClick={() =>
                  prevOrder && router.push(`/orders/${prevOrder.id}`)
                }
                className="flex items-center gap-1 text-[13px] font-medium text-muted hover:text-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-muted"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous Item
              </button>
              <button
                type="button"
                disabled={!nextOrder}
                onClick={() =>
                  nextOrder && router.push(`/orders/${nextOrder.id}`)
                }
                className="flex items-center gap-1 text-[13px] font-medium text-muted hover:text-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-muted"
              >
                Next Item
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              disabled={!canAdvance || isBlocked}
              onClick={() => orderStore.advance(id)}
              className="flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-[13px] font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40 hover:opacity-90"
            >
              {actionLabel}
              {canAdvance && !isBlocked && (
                <ArrowRight className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <OrderSummary order={order} />
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <Timeline
                currentStage={order.stage}
                blocked={isBlocked}
                onAdvance={() => orderStore.advance(id)}
                onResolve={() => orderStore.resolve(id)}
              />
            </div>
            <div className="col-span-1 flex flex-col gap-4">
              <Attachments attachments={order.attachments} />
              <RecentActivity items={activity} title="Activity Feed" />
            </div>
          </div>
        </div>
      </PageContainer>
    </>
  );
}

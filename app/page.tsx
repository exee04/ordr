"use client";

import { Header } from "@/components/layout/header";
import { PageContainer } from "@/components/layout/page-container";
import { MetricCard } from "@/components/dashboard/metric-card";
import { NeedsAttention } from "@/components/dashboard/needs-attention";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { useAttentionItems, useActivityItems, useMetrics } from "@/lib/hooks";

export default function DashboardPage() {
  const attentionItems = useAttentionItems();
  const activityItems = useActivityItems();
  const metrics = useMetrics();

  return (
    <>
      <Header
        title="Dashboard"
        description="What needs your attention right now."
      />
      <PageContainer>
        <div className="grid grid-cols-2 gap-4">
          <MetricCard
            label="Incoming"
            value={metrics.incoming}
            tone="neutral"
            href="/orders?tab=incoming"
          />
          <MetricCard
            label="Active"
            value={metrics.inProgress}
            tone="info"
            href="/orders?tab=active"
          />
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4">
          <MetricCard
            label="Awaiting Action"
            value={metrics.awaitingAction}
            tone="warning"
          />
          <MetricCard
            label="Completed Today"
            value={metrics.completedToday}
            tone="success"
          />
          <MetricCard label="Blocked" value={metrics.blocked} tone="danger" />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <div className="col-span-2">
            <NeedsAttention items={attentionItems} />
          </div>
          <div className="col-span-1">
            <RecentActivity items={activityItems} />
          </div>
        </div>
      </PageContainer>
    </>
  );
}

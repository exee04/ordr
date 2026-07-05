"use client";

import {
  ORDERS as INITIAL_ORDERS,
  ATTACHMENTS_BY_ORDER,
  getBlockedSeed,
} from "./mock-data";
import {
  WORKFLOW_STAGES,
  STAGE_INFO,
  STAGE_TO_BUCKET,
  type Order,
  type WorkflowStage,
  type ActivityItem,
  type AttentionItem,
  type Attachment,
  type UrgencyTone,
} from "./types";

function toneFromAge(updatedAt: string): UrgencyTone {
  if (/\d+d/.test(updatedAt)) return "danger";
  if (/\d+h/.test(updatedAt)) return "warning";
  return "neutral";
}

function nextStage(stage: WorkflowStage): WorkflowStage | null {
  const i = WORKFLOW_STAGES.indexOf(stage);
  return i === -1 || i === WORKFLOW_STAGES.length - 1
    ? null
    : WORKFLOW_STAGES[i + 1];
}

// New attachment generated automatically when an order reaches this stage
const STAGE_ATTACHMENT: Partial<Record<WorkflowStage, Omit<Attachment, "id">>> =
  {
    "Payment Verification": { name: "Invoice.pdf", size: "92 KB" },
    Delivery: { name: "Packing Slip.pdf", size: "74 KB" },
    "Order Completion": { name: "Delivery Receipt.pdf", size: "60 KB" },
  };

function seedAttachments(): Record<string, Attachment[]> {
  return Object.fromEntries(
    INITIAL_ORDERS.map((o) => [o.id, [...(ATTACHMENTS_BY_ORDER[o.id] ?? [])]]),
  );
}

function seedBlockedIds(): Set<string> {
  return new Set(getBlockedSeed().map((b) => b.id));
}

function seedBlockedActivity(): ActivityItem[] {
  return getBlockedSeed().map(({ id, reason }) => {
    const order = INITIAL_ORDERS.find((o) => o.id === id);
    return {
      id: `seed-blocked-${id}`,
      orderNumber: order?.orderNumber ?? id,
      description: reason,
      timestamp: "9:57 AM",
      tone: "danger",
    };
  });
}

let orders: Order[] = INITIAL_ORDERS.map((o) => ({ ...o }));
let attachments: Record<string, Attachment[]> = seedAttachments();
let blockedIds: Set<string> = seedBlockedIds();
let activity: ActivityItem[] = seedBlockedActivity();
let idCounter = 1000;

function computeAttention(): AttentionItem[] {
  return orders
    .filter((o) => o.stage !== "Order Completion")
    .map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      customer: o.customer,
      stage: o.stage,
      action: STAGE_INFO[o.stage].action,
      waitingSince: o.updatedAt,
      tone: blockedIds.has(o.id) ? "danger" : toneFromAge(o.updatedAt),
      blocked: blockedIds.has(o.id),
    }));
}

function computeMetrics() {
  return {
    awaitingAction: orders.filter((o) => o.stage !== "Order Completion").length,
    incoming: orders.filter((o) => STAGE_TO_BUCKET[o.stage] === "incoming")
      .length,
    inProgress: orders.filter((o) => STAGE_TO_BUCKET[o.stage] === "active")
      .length,
    completedToday: orders.filter((o) => o.stage === "Order Completion").length,
    blocked: orders.filter((o) => blockedIds.has(o.id)).length,
  };
}

let attentionCache = computeAttention();
let metricsCache = computeMetrics();

const listeners = new Set<() => void>();
function emit() {
  attentionCache = computeAttention();
  metricsCache = computeMetrics();
  listeners.forEach((l) => l());
}

export const orderStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getOrders: () => orders,
  getOrder: (id: string) => orders.find((o) => o.id === id),
  getAttachments: (id: string) => attachments[id] ?? [],
  canAdvance: (id: string) => {
    const order = orders.find((o) => o.id === id);
    return !!order && nextStage(order.stage) !== null;
  },
  isBlocked: (id: string) => blockedIds.has(id),
  advance(id: string) {
    const order = orders.find((o) => o.id === id);
    if (!order) return;
    const upcoming = nextStage(order.stage);
    if (!upcoming) return;

    const timestamp = new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });
    activity = [
      {
        id: String(idCounter++),
        orderNumber: order.orderNumber,
        description: `moved to ${upcoming}`,
        timestamp,
        tone: upcoming === "Order Completion" ? "success" : "info",
      },
      ...activity,
    ];

    const newFile = STAGE_ATTACHMENT[upcoming];
    if (newFile) {
      const existing = attachments[id] ?? [];
      const alreadyHasIt = existing.some((a) => a.name === newFile.name);
      if (!alreadyHasIt) {
        attachments = {
          ...attachments,
          [id]: [...existing, { id: `${id}-${newFile.name}`, ...newFile }],
        };
      }
    }

    orders = orders.map((o) =>
      o.id === id ? { ...o, stage: upcoming, updatedAt: "just now" } : o,
    );
    emit();
  },
  resolve(id: string) {
    if (!blockedIds.has(id)) return;
    blockedIds.delete(id);
    const order = orders.find((o) => o.id === id);
    if (order) {
      activity = [
        {
          id: String(idCounter++),
          orderNumber: order.orderNumber,
          description: "issue resolved",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
          }),
          tone: "success",
        },
        ...activity,
      ];
    }
    emit();
  },
  reset() {
    orders = INITIAL_ORDERS.map((o) => ({ ...o }));
    attachments = seedAttachments();
    blockedIds = seedBlockedIds();
    activity = seedBlockedActivity();
    emit();
  },
  getAttentionItems: () => attentionCache,
  getActivityItems: () => activity,
  getMetrics: () => metricsCache,
};

"use client";

import { useSyncExternalStore } from "react";
import { orderStore } from "./store";

export const useOrders = () =>
  useSyncExternalStore(
    orderStore.subscribe,
    orderStore.getOrders,
    orderStore.getOrders,
  );

export const useOrder = (id: string) => useOrders().find((o) => o.id === id);

export const useAttentionItems = () =>
  useSyncExternalStore(
    orderStore.subscribe,
    orderStore.getAttentionItems,
    orderStore.getAttentionItems,
  );

export const useActivityItems = () =>
  useSyncExternalStore(
    orderStore.subscribe,
    orderStore.getActivityItems,
    orderStore.getActivityItems,
  );

export const useMetrics = () =>
  useSyncExternalStore(
    orderStore.subscribe,
    orderStore.getMetrics,
    orderStore.getMetrics,
  );
export const useAttachments = (id: string) =>
  useSyncExternalStore(
    orderStore.subscribe,
    () => orderStore.getAttachments(id),
    () => orderStore.getAttachments(id),
  );

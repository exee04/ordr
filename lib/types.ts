export const WORKFLOW_STAGES = [
  "Order Intake",
  "Payment Verification",
  "Inventory Checking",
  "Order Preparation",
  "Delivery",
  "Order Completion",
] as const;

export type WorkflowStage = (typeof WORKFLOW_STAGES)[number];

export type UrgencyTone = "success" | "warning" | "danger" | "info" | "neutral";

export interface AttentionItem {
  id: string;
  orderNumber: string;
  customer: string;
  stage: WorkflowStage;
  action: string;
  waitingSince: string;
  tone: UrgencyTone;
  blocked?: boolean;
}

export interface ActivityItem {
  id: string;
  orderNumber: string;
  description: string;
  timestamp: string; // e.g. "10:42 AM"
  tone: UrgencyTone;
  actor?: string; // who performed the action, e.g. "Operations Manager"
}
// Content shown per stage in the Order Details timeline
export const STAGE_INFO: Record<
  WorkflowStage,
  { description: string; action: string }
> = {
  "Order Intake": {
    description: "Confirm the order details before work begins.",
    action: "Confirm Order Details",
  },
  "Payment Verification": {
    description: "Verify that payment has been received and cleared.",
    action: "Verify Payment",
  },
  "Inventory Checking": {
    description: "Confirm stock availability and reserve inventory.",
    action: "Reserve Inventory",
  },
  "Order Preparation": {
    description: "Pick, pack, and prepare the order for delivery.",
    action: "Begin Preparation",
  },
  Delivery: {
    description: "Assign a driver and dispatch the order.",
    action: "Assign Delivery",
  },
  "Order Completion": {
    description: "Confirm delivery and close out the order.",
    action: "Complete Order",
  },
};

export interface Attachment {
  id: string;
  name: string;
  size: string;
}

export interface OrderDetail extends Order {
  email: string;
  phone: string;
  orderDate: string;
  blocked?: boolean;
  attachments: Attachment[];
}
export type OrderBucket = "incoming" | "active" | "completed";

export interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  stage: WorkflowStage;
  itemCount: number;
  total: number; // in dollars
  updatedAt: string; // e.g. "2h ago"
}

// Operational stages collapse into three buckets for the Orders list —
// mirrors "Departments are stages, not modules" from the design philosophy.
export const STAGE_TO_BUCKET: Record<WorkflowStage, OrderBucket> = {
  "Order Intake": "incoming",
  "Payment Verification": "active",
  "Inventory Checking": "active",
  "Order Preparation": "active",
  Delivery: "active",
  "Order Completion": "completed",
};

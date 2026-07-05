import type {
  AttentionItem,
  ActivityItem,
  Order,
  OrderDetail,
  Attachment,
} from "@/lib/types";
export const ATTENTION_ITEMS: AttentionItem[] = [
  {
    id: "1",
    orderNumber: "ORD-1042",
    customer: "Bramble & Co.",
    stage: "Payment Verification",
    action: "Verify Payment",
    waitingSince: "2h 15m",
    tone: "warning",
  },
  {
    id: "2",
    orderNumber: "ORD-1039",
    customer: "Aldergate Supply",
    stage: "Inventory Checking",
    action: "Reserve Inventory",
    waitingSince: "5h 02m",
    tone: "danger",
  },
  {
    id: "3",
    orderNumber: "ORD-1046",
    customer: "Northfield Retail",
    stage: "Order Intake",
    action: "Confirm Order Details",
    waitingSince: "18m",
    tone: "neutral",
  },
  {
    id: "4",
    orderNumber: "ORD-1031",
    customer: "Ferrow Logistics",
    stage: "Delivery",
    action: "Assign Delivery",
    waitingSince: "1d 3h",
    tone: "danger",
  },
  {
    id: "5",
    orderNumber: "ORD-1044",
    customer: "Vale Manufacturing",
    stage: "Order Preparation",
    action: "Begin Preparation",
    waitingSince: "44m",
    tone: "neutral",
  },
];

export const ACTIVITY_ITEMS: ActivityItem[] = [
  {
    id: "1",
    orderNumber: "ORD-1038",
    description: "moved to Order Completion",
    timestamp: "10:42 AM",
    tone: "success",
  },
  {
    id: "2",
    orderNumber: "ORD-1041",
    description: "payment verified",
    timestamp: "10:18 AM",
    tone: "success",
  },
  {
    id: "3",
    orderNumber: "ORD-1039",
    description: "flagged — inventory shortfall",
    timestamp: "9:57 AM",
    tone: "danger",
  },
  {
    id: "4",
    orderNumber: "ORD-1035",
    description: "delivery assigned to R. Cho",
    timestamp: "9:30 AM",
    tone: "info",
  },
  {
    id: "5",
    orderNumber: "ORD-1046",
    description: "new order received",
    timestamp: "9:12 AM",
    tone: "neutral",
  },
];

export const METRICS = {
  awaitingAction: 5,
  inProgress: 12,
  completedToday: 8,
  blocked: 2,
};

export const ORDERS: Order[] = [
  {
    id: "1046",
    orderNumber: "ORD-1046",
    customer: "Northfield Retail",
    stage: "Order Intake",
    itemCount: 4,
    total: 1280,
    updatedAt: "18m ago",
  },
  {
    id: "1047",
    orderNumber: "ORD-1047",
    customer: "Silvermere Foods",
    stage: "Order Intake",
    itemCount: 12,
    total: 3420,
    updatedAt: "6m ago",
  },
  {
    id: "1042",
    orderNumber: "ORD-1042",
    customer: "Bramble & Co.",
    stage: "Payment Verification",
    itemCount: 6,
    total: 2150,
    updatedAt: "2h ago",
  },
  {
    id: "1039",
    orderNumber: "ORD-1039",
    customer: "Aldergate Supply",
    stage: "Inventory Checking",
    itemCount: 20,
    total: 8760,
    updatedAt: "5h ago",
  },
  {
    id: "1044",
    orderNumber: "ORD-1044",
    customer: "Vale Manufacturing",
    stage: "Order Preparation",
    itemCount: 9,
    total: 4310,
    updatedAt: "44m ago",
  },
  {
    id: "1031",
    orderNumber: "ORD-1031",
    customer: "Ferrow Logistics",
    stage: "Delivery",
    itemCount: 3,
    total: 960,
    updatedAt: "1d ago",
  },
  {
    id: "1038",
    orderNumber: "ORD-1038",
    customer: "Hearthstone Goods",
    stage: "Order Completion",
    itemCount: 7,
    total: 1875,
    updatedAt: "3h ago",
  },
  {
    id: "1033",
    orderNumber: "ORD-1033",
    customer: "Rowancroft Ltd.",
    stage: "Order Completion",
    itemCount: 15,
    total: 6120,
    updatedAt: "1d ago",
  },
];

interface OrderContact {
  email: string;
  phone: string;
  orderDate: string;
  blocked?: boolean;
  blockedReason?: string;
}

const CONTACTS: Record<string, OrderContact> = {
  "1046": {
    email: "ops@northfieldretail.com",
    phone: "(555) 201-4471",
    orderDate: "Jul 5, 2026",
  },
  "1047": {
    email: "purchasing@silvermerefoods.com",
    phone: "(555) 330-8820",
    orderDate: "Jul 5, 2026",
  },
  "1042": {
    email: "accounts@brambleco.com",
    phone: "(555) 118-9042",
    orderDate: "Jul 3, 2026",
  },
  "1039": {
    email: "supply@aldergate.com",
    phone: "(555) 664-2291",
    orderDate: "Jul 3, 2026",
    blocked: true,
    blockedReason: "flagged — inventory shortfall",
  },
  "1044": {
    email: "orders@valemfg.com",
    phone: "(555) 872-1156",
    orderDate: "Jul 4, 2026",
  },
  "1031": {
    email: "dispatch@ferrowlogistics.com",
    phone: "(555) 409-7783",
    orderDate: "Jul 2, 2026",
  },
  "1038": {
    email: "hello@hearthstonegoods.com",
    phone: "(555) 552-3067",
    orderDate: "Jul 2, 2026",
  },
  "1033": {
    email: "billing@rowancroft.com",
    phone: "(555) 990-6634",
    orderDate: "Jul 1, 2026",
  },
};
export const ATTACHMENTS_BY_ORDER: Record<string, Attachment[]> = {
  "1046": [{ id: "a1", name: "Purchase Order.pdf", size: "212 KB" }],
  "1047": [{ id: "a1", name: "Purchase Order.pdf", size: "184 KB" }],
  "1042": [
    { id: "a1", name: "Purchase Order.pdf", size: "198 KB" },
    { id: "a2", name: "Invoice.pdf", size: "94 KB" },
  ],
  "1039": [
    { id: "a1", name: "Purchase Order.pdf", size: "231 KB" },
    { id: "a2", name: "Invoice.pdf", size: "88 KB" },
  ],
  "1044": [
    { id: "a1", name: "Purchase Order.pdf", size: "205 KB" },
    { id: "a2", name: "Invoice.pdf", size: "91 KB" },
    { id: "a3", name: "Packing Slip.pdf", size: "76 KB" },
  ],
  "1031": [
    { id: "a1", name: "Purchase Order.pdf", size: "176 KB" },
    { id: "a2", name: "Invoice.pdf", size: "80 KB" },
    { id: "a3", name: "Packing Slip.pdf", size: "68 KB" },
  ],
  "1038": [
    { id: "a1", name: "Purchase Order.pdf", size: "220 KB" },
    { id: "a2", name: "Invoice.pdf", size: "97 KB" },
    { id: "a3", name: "Packing Slip.pdf", size: "71 KB" },
    { id: "a4", name: "Delivery Receipt.pdf", size: "58 KB" },
  ],
  "1033": [
    { id: "a1", name: "Purchase Order.pdf", size: "244 KB" },
    { id: "a2", name: "Invoice.pdf", size: "103 KB" },
    { id: "a3", name: "Packing Slip.pdf", size: "82 KB" },
    { id: "a4", name: "Delivery Receipt.pdf", size: "61 KB" },
  ],
};
export function getBlockedSeed(): { id: string; reason: string }[] {
  return Object.entries(CONTACTS)
    .filter(([, c]) => c.blocked)
    .map(([id, c]) => ({
      id,
      reason: c.blockedReason ?? "flagged for review",
    }));
}
export function getOrderDetail(id: string): OrderDetail | undefined {
  const order = ORDERS.find((o) => o.id === id);
  const contact = CONTACTS[id];
  if (!order || !contact) return undefined;

  return {
    ...order,
    email: contact.email,
    phone: contact.phone,
    orderDate: contact.orderDate,
    blocked: contact.blocked,
    attachments: ATTACHMENTS_BY_ORDER[id] ?? [],
  };
}

export function getOrderActivity(orderNumber: string): ActivityItem[] {
  return ACTIVITY_ITEMS.filter((item) => item.orderNumber === orderNumber);
}

// ─── THEME COLORS ──────────────────────────────────────────────────────────────
export const COLORS = {
  primary:      "#1B4F72",
  primaryLight: "#2E86C1",
  accent:       "#C0392B",
  accentLight:  "#E74C3C",
  gold:         "#D4A017",
  success:      "#1E8449",
  warning:      "#D68910",
  danger:       "#C0392B",
  bg:           "#F4F6F9",
  card:         "#FFFFFF",
  border:       "#DDE1E7",
  text:         "#1A202C",
  muted:        "#6B7280",
  sidebar:      "#0F2D48",
};

// ─── ORDER STATUS LIFECYCLE (§3.1.4) ──────────────────────────────────────────
export const STATUSES = [
  "Pending Order",
  "Payment Confirmed",
  "Ordered from Supplier",
  "In Warehouse China",
  "QC Result Recorded",
  "Consolidated",
  "In Transit",
  "Arrived Tanzania",
  "Clearing",
  "In Local Warehouse",
  "Ready for Delivery",
  "Completed",
];

export const STATUS_COLORS = {
  "Pending Order":          "#F59E0B",
  "Payment Confirmed":      "#3B82F6",
  "Ordered from Supplier":  "#8B5CF6",
  "In Warehouse China":     "#06B6D4",
  "QC Result Recorded":     "#10B981",
  "Consolidated":           "#F97316",
  "In Transit":             "#6366F1",
  "Arrived Tanzania":       "#84CC16",
  "Clearing":               "#EAB308",
  "In Local Warehouse":     "#22C55E",
  "Ready for Delivery":     "#F43F5E",
  "Completed":              "#1E8449",
};

// ─── SIDEBAR NAVIGATION ────────────────────────────────────────────────────────
export const NAV = [
  { id: "dashboard", label: "Dashboard",  icon: "📊", group: "Frontend" },
  { id: "store",     label: "MGL Store",  icon: "🛒", group: "Frontend" },
  { id: "reports",   label: "Reports",    icon: "📈", group: "Frontend" },
  { id: "orders",    label: "Orders",     icon: "📦", group: "Database" },
  { id: "sourcing",  label: "Sourcing",   icon: "🏭", group: "Database" },
  { id: "warehouse", label: "Warehouse",  icon: "🏪", group: "Database" },
  { id: "finance",   label: "Finance",    icon: "💰", group: "Backend" },
  { id: "crm",       label: "CRM",        icon: "👥", group: "Backend" },
  { id: "hr",        label: "HR",         icon: "🧑‍💼", group: "Backend" },
  { id: "logistics", label: "Logistics",  icon: "🚢", group: "Backend" },
];

// ─── CUSTOMER SEGMENTS ─────────────────────────────────────────────────────────
export const SEGMENT_COLORS = {
  Lead:      "#8B5CF6",
  Regular:   "#2E86C1",
  VIP:       "#D4A017",
  Corporate: "#1B4F72",
};

// ─── PAYMENT METHODS (Tanzania-native per §3.1.3) ──────────────────────────────
export const PAYMENT_METHODS = [
  "M-Pesa", "Airtel Money", "Tigo Pesa", "Halopesa",
  "Bank Transfer", "Cash", "Online Gateway",
];

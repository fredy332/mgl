import { COLORS } from "./constants.js";
import { formatTZS, formatMillions } from "./helpers.js";
import { Card, StatCard, Btn, SectionHeader } from "./ui.jsx";

// ── The 9 report types defined in SRS §3.7 ─────────────────────────────────
const REPORT_TYPES = [
  {
    id:    "revenue",
    name:  "Revenue Report",
    desc:  "Daily, weekly, monthly, annual revenue — filterable by order type, client, branch",
    icon:  "💰",
    metrics: ["Total revenue by period","Revenue by order source (Office vs WebApp)","Revenue by freight method"],
  },
  {
    id:    "shipment",
    name:  "Shipment Report",
    desc:  "Active shipments, ETAs, shipment cost vs revenue, freight forwarder performance",
    icon:  "🚢",
    metrics: ["Active shipments count","Average freight cost per order","On-time delivery rate"],
  },
  {
    id:    "client",
    name:  "Client Activity Report",
    desc:  "Top clients by order value and frequency, payment behaviour, overdue analysis",
    icon:  "👥",
    metrics: ["Top 10 clients by LTV","Average order value per segment","Overdue payment count"],
  },
  {
    id:    "supplier",
    name:  "Supplier Performance",
    desc:  "Delivery accuracy, QC pass rate, cost trends per supplier",
    icon:  "🏭",
    metrics: ["QC pass rate per supplier","Delivery accuracy %","Average cost trend by quarter"],
  },
  {
    id:    "forex",
    name:  "Forex Exposure Report",
    desc:  "Open payables in USD and CNY with current TZS equivalent; exchange rate risk",
    icon:  "💱",
    metrics: ["Total open USD payables","Total open CNY payables","Rate variance impact on P&L"],
  },
  {
    id:    "clearance",
    name:  "Clearance Cost Report",
    desc:  "Total customs costs per shipment batch; clearance cost as % of order value",
    icon:  "🛃",
    metrics: ["Import duty totals","VAT on importation","Clearance cost % of order value"],
  },
  {
    id:    "stock",
    name:  "Stock Valuation",
    desc:  "Current inventory value by product and category; low-stock summary",
    icon:  "📦",
    metrics: ["Total stock value (cost)","Total stock value (retail)","Items below minimum threshold"],
  },
  {
    id:    "profit",
    name:  "Profit per Order",
    desc:  "Gross and net profit for each completed order; top and bottom performing products",
    icon:  "📊",
    metrics: ["Gross profit per order","Net profit after all costs","Top 5 most profitable products"],
  },
  {
    id:    "hr",
    name:  "HR Summary",
    desc:  "Attendance rates, payroll summary, leave utilisation by department",
    icon:  "🧑‍💼",
    metrics: ["Monthly payroll total","Average attendance rate","Leave utilisation by department"],
  },
];

export function Reports({ orders }) {
  const totalRevenue = orders.reduce((s, o) => s + o.value, 0);
  const completed    = orders.filter(o => o.status === "Completed");
  const avgOrder     = Math.round(totalRevenue / orders.length);

  return (
    <div>
      <SectionHeader
        title="Reports & Analytics"
        subtitle="All 9 report types · Export to PDF & Excel · Schedule automated email delivery"
      />

      {/* Summary KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: "1.5rem" }}>
        <StatCard label="Total Revenue"    value={formatMillions(totalRevenue)} color={COLORS.success}      icon="💰" />
        <StatCard label="Active Orders"    value={orders.filter(o => o.status !== "Completed").length}      color={COLORS.warning}  icon="🔄" />
        <StatCard label="Completed Orders" value={completed.length}             color={COLORS.primaryLight} icon="✅" />
        <StatCard label="Avg Order Value"  value={formatTZS(avgOrder)}          color={COLORS.gold}         icon="📊" />
      </div>

      {/* Schedule email delivery */}
      <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 10, padding: "12px 16px", marginBottom: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 600, color: "#1E40AF", fontSize: 14 }}>📧 Scheduled Report Delivery</div>
          <div style={{ fontSize: 13, color: "#3B82F6" }}>Automatically email reports to designated recipients on a daily, weekly, or monthly schedule.</div>
        </div>
        <Btn small>Configure Schedule</Btn>
      </div>

      {/* Report cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {REPORT_TYPES.map(r => (
          <div key={r.id} style={{
            background: COLORS.card,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 12, padding: "1rem",
            display: "flex", flexDirection: "column",
          }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{r.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.primary, marginBottom: 4 }}>{r.name}</div>
            <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 10, lineHeight: 1.5 }}>{r.desc}</div>

            {/* Key metrics */}
            <div style={{ flex: 1, marginBottom: 12 }}>
              {r.metrics.map(m => (
                <div key={m} style={{ fontSize: 12, color: COLORS.text, padding: "3px 0", borderBottom: `1px solid ${COLORS.bg}`, display: "flex", gap: 6 }}>
                  <span style={{ color: COLORS.primaryLight, flexShrink: 0 }}>·</span>
                  <span>{m}</span>
                </div>
              ))}
            </div>

            {/* Filter row */}
            <div style={{ marginBottom: 10 }}>
              <select style={{
                width: "100%", padding: "5px 8px",
                border: `1px solid ${COLORS.border}`, borderRadius: 6,
                fontSize: 12, color: COLORS.muted, background: COLORS.bg,
              }}>
                <option>This Month</option>
                <option>Last Month</option>
                <option>This Quarter</option>
                <option>This Year</option>
                <option>Custom Range</option>
              </select>
            </div>

            {/* Export buttons */}
            <div style={{ display: "flex", gap: 6 }}>
              <Btn small outline color={COLORS.danger}>PDF ↓</Btn>
              <Btn small outline color={COLORS.success}>Excel ↓</Btn>
              <Btn small outline>Schedule</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

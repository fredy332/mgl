import { COLORS, STATUSES, STATUS_COLORS } from "./constants.js";
import { formatTZS } from "./helpers.js";
import { Card, StatCard, Table, Badge } from "./ui.jsx";

export function Dashboard({ orders }) {
  const active    = orders.filter(o => o.status !== "Completed");
  const completed = orders.filter(o => o.status === "Completed");
  const revenue   = orders.reduce((s, o) => s + o.value, 0);

  const statusCounts = Object.fromEntries(STATUSES.map(s => [s, orders.filter(o => o.status === s).length]));

  return (
    <div>
      {/* KPI row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: "1.5rem" }}>
        <StatCard label="Total Orders"   value={orders.length}                            sub="All time"    color={COLORS.primaryLight} icon="📦" />
        <StatCard label="Active Orders"  value={active.length}                            sub="In progress" color={COLORS.warning}      icon="🔄" />
        <StatCard label="Completed"      value={completed.length}                         sub="This month"  color={COLORS.success}      icon="✅" />
        <StatCard label="Total Revenue"  value={`${(revenue / 1_000_000).toFixed(1)}M TZS`} sub="All orders" color={COLORS.gold}       icon="💰" />
      </div>

      {/* Orders + pipeline */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: "1.5rem" }}>
        <Card>
          <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Recent Orders</h4>
          <Table
            cols={[
              { key: "id",       label: "Order ID" },
              { key: "customer", label: "Customer" },
              { key: "product",  label: "Product",  render: v => <span style={{ maxWidth: 180, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v}</span> },
              { key: "status",   label: "Status",   render: v => <Badge text={v} /> },
              { key: "value",    label: "Value",    render: v => <span style={{ fontWeight: 600 }}>{formatTZS(v)}</span> },
            ]}
            rows={orders.slice(0, 5)}
          />
        </Card>

        <Card>
          <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Order Pipeline</h4>
          {STATUSES.slice(0, 8).map(s => (
            <div key={s} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 11, color: COLORS.muted }}>{s}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: STATUS_COLORS[s] }}>{statusCounts[s]}</span>
              </div>
              <div style={{ background: COLORS.bg, borderRadius: 4, height: 6 }}>
                <div style={{ background: STATUS_COLORS[s], borderRadius: 4, height: 6, width: `${Math.min(100, statusCounts[s] * 40)}%`, transition: "width 0.5s" }} />
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Alerts + shipments + forex */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        <Card>
          <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>🚢 Active Shipments</h4>
          {orders.filter(o => ["In Transit","Arrived Tanzania","Clearing"].includes(o.status)).map(o => (
            <div key={o.id} style={{ padding: "8px 0", borderBottom: `1px solid ${COLORS.border}`, fontSize: 13 }}>
              <div style={{ fontWeight: 600 }}>{o.id}</div>
              <div style={{ color: COLORS.muted }}>{o.customer} · {o.freight}</div>
              <Badge text={o.status} />
            </div>
          ))}
        </Card>

        <Card>
          <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>⚠️ Alerts</h4>
          <div style={{ background: "#FFF3CD", border: "1px solid #FBBF24", borderRadius: 8, padding: "10px 12px", marginBottom: 8, fontSize: 13 }}>
            <div style={{ fontWeight: 600, color: "#92400E" }}>Low Stock Alert</div>
            <div style={{ color: "#78350F" }}>Phone Case SKU: PH-CASE-001 (8 units)</div>
          </div>
          <div style={{ background: "#FEE2E2", border: "1px solid #FCA5A5", borderRadius: 8, padding: "10px 12px", marginBottom: 8, fontSize: 13 }}>
            <div style={{ fontWeight: 600, color: "#991B1B" }}>Overdue Payment</div>
            <div style={{ color: "#7F1D1D" }}>MGL-2026-00003 — Day 14 overdue</div>
          </div>
          <div style={{ background: "#DCFCE7", border: "1px solid #86EFAC", borderRadius: 8, padding: "10px 12px", fontSize: 13 }}>
            <div style={{ fontWeight: 600, color: "#166534" }}>Ready for Delivery</div>
            <div style={{ color: "#14532D" }}>MGL-2026-00006 — Hassan Juma</div>
          </div>
        </Card>

        <Card>
          <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>💱 Forex Rates</h4>
          {[["USD / TZS", "2,565.00"],["CNY / TZS", "353.20"]].map(([pair, rate]) => (
            <div key={pair} style={{ marginBottom: 12, padding: "10px", background: COLORS.bg, borderRadius: 8 }}>
              <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600 }}>{pair}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.primary }}>{rate}</div>
              <div style={{ fontSize: 11, color: COLORS.muted }}>Bank of Tanzania · 8 June 2026</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

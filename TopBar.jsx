import { COLORS, NAV } from "./constants.js";
import { Badge } from "./ui.jsx";

export function TopBar({ active, sidebarOpen, onToggleSidebar, lowStockCount }) {
  const currentNav = NAV.find(n => n.id === active);
  const breadcrumb = currentNav ? `${currentNav.group} · ${currentNav.label}` : "Dashboard";

  return (
    <div style={{
      background: COLORS.card,
      borderBottom: `1px solid ${COLORS.border}`,
      padding: "0 1.5rem",
      height: 56,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexShrink: 0,
    }}>
      {/* Left: hamburger + breadcrumb */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          onClick={onToggleSidebar}
          style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: COLORS.muted, padding: 4 }}
          title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >☰</button>
        <span style={{ color: COLORS.muted, fontSize: 13 }}>
          {currentNav?.icon} {breadcrumb}
        </span>
      </div>

      {/* Right: alerts + version + TIN */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {lowStockCount > 0 && (
          <span style={{
            background: COLORS.danger + "22", color: COLORS.danger,
            border: `1px solid ${COLORS.danger}44`,
            padding: "4px 10px", borderRadius: 20,
            fontSize: 12, fontWeight: 600,
          }}>
            ⚠️ {lowStockCount} low stock
          </span>
        )}
        <Badge text="v2.0 APPROVED" color={COLORS.success} />
        <span style={{ fontSize: 12, color: COLORS.muted }}>TIN: 173-120-974</span>
      </div>
    </div>
  );
}

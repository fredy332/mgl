import { COLORS, NAV } from "./constants.js";

export function Sidebar({ active, onChange, sidebarOpen, lowStockCount }) {
  const groupedNav = NAV.reduce((acc, item) => {
    let group = acc.find(g => g.label === item.group);
    if (!group) {
      group = { label: item.group, items: [] };
      acc.push(group);
    }
    group.items.push(item);
    return acc;
  }, []);

  return (
    <div style={{
      width: sidebarOpen ? 220 : 60,
      transition: "width 0.25s",
      background: COLORS.sidebar,
      display: "flex", flexDirection: "column",
      flexShrink: 0, overflow: "hidden",
    }}>
      {/* Logo */}
      <div style={{ padding: "1.25rem", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 8, background: COLORS.gold,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 14, color: COLORS.sidebar, flexShrink: 0,
        }}>MGL</div>
        {sidebarOpen && (
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}>MASHA GLOBAL LINK</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, whiteSpace: "nowrap" }}>Dar es Salaam HQ</div>
          </div>
        )}
      </div>

      {/* Grouped nav items */}
      <nav style={{ flex: 1, padding: "0.75rem 0", overflowY: "auto" }}>
        {groupedNav.map(group => (
          <div key={group.label} style={{ marginBottom: 12 }}>
            {sidebarOpen && (
              <div style={{ padding: "0 16px", margin: "0 0 8px", color: "rgba(255,255,255,0.55)", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                {group.label}
              </div>
            )}
            {group.items.map(item => {
              const badge = item.id === "store" && lowStockCount > 0 ? lowStockCount : null;
              const isActive = active === item.id;
              return (
                <button key={item.id} onClick={() => onChange(item.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    width: "100%", padding: "10px 16px",
                    background: isActive ? "rgba(255,255,255,0.12)" : "transparent",
                    border: "none", cursor: "pointer",
                    color: isActive ? "#fff" : "rgba(255,255,255,0.65)",
                    fontSize: 13, fontWeight: isActive ? 700 : 400,
                    borderLeft: `3px solid ${isActive ? COLORS.gold : "transparent"}`,
                    transition: "all 0.15s", textAlign: "left",
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
                  {sidebarOpen && <span style={{ whiteSpace: "nowrap", flex: 1 }}>{item.label}</span>}
                  {sidebarOpen && badge && (
                    <span style={{ background: COLORS.danger, color: "#fff", borderRadius: 10, padding: "1px 6px", fontSize: 11, fontWeight: 700 }}>
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Logged-in user */}
      <div style={{ padding: "1rem", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: "50%", background: COLORS.gold,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 700, fontSize: 12, color: COLORS.sidebar, flexShrink: 0,
        }}>SA</div>
        {sidebarOpen && (
          <div style={{ overflow: "hidden" }}>
            <div style={{ color: "#fff", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>System Admin</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 10 }}>Full Access</div>
          </div>
        )}
      </div>
    </div>
  );
}

import { COLORS, STATUS_COLORS } from "./constants.js";

// ─── BADGE ─────────────────────────────────────────────────────────────────────
export function Badge({ text, color }) {
  const bg = color || STATUS_COLORS[text] || COLORS.muted;
  return (
    <span style={{
      background: bg + "22", color: bg,
      border: `1px solid ${bg}44`,
      padding: "2px 10px", borderRadius: 20,
      fontSize: 11, fontWeight: 600, whiteSpace: "nowrap",
    }}>{text}</span>
  );
}

// ─── CARD ──────────────────────────────────────────────────────────────────────
export function Card({ children, style = {} }) {
  return (
    <div style={{
      background: COLORS.card,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 12,
      padding: "1.25rem",
      ...style,
    }}>{children}</div>
  );
}

// ─── STAT CARD ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, color, icon }) {
  return (
    <div style={{
      background: COLORS.card,
      border: `1px solid ${COLORS.border}`,
      borderRadius: 12,
      padding: "1rem 1.25rem",
      borderLeft: `4px solid ${color || COLORS.primaryLight}`,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 6, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: COLORS.text }}>{value}</div>
          {sub && <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>{sub}</div>}
        </div>
        {icon && <span style={{ fontSize: 28, opacity: 0.7 }}>{icon}</span>}
      </div>
    </div>
  );
}

// ─── TABLE ─────────────────────────────────────────────────────────────────────
/**
 * cols: [{ key, label, render? }]
 * rows: array of objects
 * onRowClick: optional (row) => void
 */
export function Table({ cols, rows, onRowClick }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ background: COLORS.bg }}>
            {cols.map(c => (
              <th key={c.key} style={{
                padding: "10px 12px", textAlign: "left",
                fontWeight: 600, color: COLORS.muted,
                borderBottom: `1px solid ${COLORS.border}`,
                whiteSpace: "nowrap",
              }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id ?? i}
              onClick={() => onRowClick?.(row)}
              style={{ borderBottom: `1px solid ${COLORS.border}`, cursor: onRowClick ? "pointer" : "default", transition: "background 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.background = COLORS.bg}
              onMouseLeave={e => e.currentTarget.style.background = ""}
            >
              {cols.map(c => (
                <td key={c.key} style={{ padding: "10px 12px", color: COLORS.text }}>
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── MODAL ─────────────────────────────────────────────────────────────────────
export function Modal({ title, onClose, children, maxWidth = 600 }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    }}>
      <div style={{
        background: COLORS.card, borderRadius: 16, padding: "1.5rem",
        width: "90%", maxWidth, maxHeight: "85vh", overflowY: "auto",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
          <h3 style={{ margin: 0, color: COLORS.primary, fontSize: 18 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.muted }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── FORM FIELD ────────────────────────────────────────────────────────────────
export function FormField({ label, type = "text", value, onChange, options, required, placeholder }) {
  const base = {
    width: "100%", padding: "8px 12px",
    border: `1px solid ${COLORS.border}`, borderRadius: 8,
    fontSize: 13, color: COLORS.text, background: COLORS.card,
    boxSizing: "border-box",
  };
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {label}{required && " *"}
      </label>
      {type === "select"
        ? <select value={value} onChange={e => onChange(e.target.value)} style={base}>
            {options.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
        : type === "textarea"
          ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={{ ...base, minHeight: 80, resize: "vertical" }} />
          : <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={base} />
      }
    </div>
  );
}

// ─── BUTTON ────────────────────────────────────────────────────────────────────
export function Btn({ children, onClick, color, outline, small, disabled }) {
  const bg = outline ? "transparent" : (color || COLORS.primaryLight);
  const tc = outline ? (color || COLORS.primaryLight) : "#fff";
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        background: bg, color: tc,
        border: `1.5px solid ${color || COLORS.primaryLight}`,
        padding: small ? "5px 12px" : "8px 18px",
        borderRadius: 8, fontSize: small ? 12 : 13,
        fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1, transition: "all 0.15s",
      }}
    >{children}</button>
  );
}

// ─── TAB BAR ───────────────────────────────────────────────────────────────────
export function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: "1.5rem", flexWrap: "wrap" }}>
      {tabs.map(([id, label]) => (
        <button key={id} onClick={() => onChange(id)}
          style={{
            padding: "7px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer",
            background: active === id ? COLORS.primary : COLORS.bg,
            color:      active === id ? "#fff"         : COLORS.muted,
            border:    `1px solid ${active === id ? COLORS.primary : COLORS.border}`,
          }}>{label}</button>
      ))}
    </div>
  );
}

// ─── INFO BOX ──────────────────────────────────────────────────────────────────
export function InfoBox({ children, variant = "info" }) {
  const map = {
    info:    { bg: "#EFF6FF", border: "#BFDBFE", color: "#1E40AF" },
    warning: { bg: "#FFF7ED", border: "#FED7AA", color: "#92400E" },
    danger:  { bg: "#FEE2E2", border: "#FCA5A5", color: "#991B1B" },
    success: { bg: "#DCFCE7", border: "#86EFAC", color: "#166534" },
  };
  const s = map[variant];
  return (
    <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 8, padding: "10px 12px", marginBottom: 12, fontSize: 13, color: s.color }}>
      {children}
    </div>
  );
}

// ─── SECTION HEADER ────────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
      <div>
        <h2 style={{ margin: 0, color: COLORS.primary, fontSize: 22 }}>{title}</h2>
        {subtitle && <p style={{ margin: "4px 0 0", color: COLORS.muted, fontSize: 14 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

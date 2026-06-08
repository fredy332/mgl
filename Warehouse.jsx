import { useState } from "react";
import { COLORS } from "./constants.js";
import { Badge, Card, StatCard, Btn, TabBar, SectionHeader } from "./ui.jsx";

const CHINA_ITEMS = [
  { order: "MGL-2026-00004", product: "Kitchen Appliances Set", expected: 20, received: 20, qc: "Passed",  date: "2026-06-05" },
  { order: "MGL-2026-00007", product: "Gym Equipment Set",      expected: 5,  received: 5,  qc: "Pending", date: "2026-06-07" },
];

const TZ_ITEMS = [
  { order: "MGL-2026-00002", customer: "John Mwanga",  product: "Phone Cases Assorted", qty: 500, condition: "Good",   sorted: true  },
  { order: "MGL-2026-00006", customer: "Hassan Juma",  product: "Stationery Bulk Pack", qty: 1,   condition: "Good",   sorted: true  },
];

const DELIVERIES = [
  { order: "MGL-2026-00006", customer: "Hassan Juma", method: "Customer Pickup", address: "MGL Warehouse, Tabata Kimanga", status: "Notified" },
];

const QC_STATUS_COLOR = { Passed: COLORS.success, Failed: COLORS.danger, Pending: COLORS.warning, Partial: COLORS.gold };

export function Warehouse({ orders }) {
  const [tab,      setTab]     = useState("china");
  const [chinaItems, setChinaItems] = useState(CHINA_ITEMS);

  const recordQC = (orderNum, result) => {
    setChinaItems(prev => prev.map(i => i.order === orderNum ? { ...i, qc: result } : i));
  };

  return (
    <div>
      <SectionHeader
        title="Warehouse Operations"
        subtitle="China receiving & QC · Tanzania godown management"
      />

      <TabBar
        tabs={[["china","🇨🇳 China Warehouse"],["tanzania","🇹🇿 Tanzania Godown"],["delivery","🚚 Delivery"]]}
        active={tab} onChange={setTab}
      />

      {/* ── China Warehouse ───────────────────────────────────────────────────── */}
      {tab === "china" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: "1.5rem" }}>
            <StatCard label="Awaiting Receipt" value={chinaItems.filter(i => i.qc === "Pending").length} color={COLORS.warning} icon="📥" />
            <StatCard label="QC Passed"         value={chinaItems.filter(i => i.qc === "Passed").length}  color={COLORS.success} icon="✅" />
            <StatCard label="QC Failed"         value={chinaItems.filter(i => i.qc === "Failed").length}  color={COLORS.danger}  icon="❌" />
          </div>

          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Goods Receipt & QC Inspection</h4>
            {chinaItems.map((item) => (
              <div key={item.order} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "1rem", marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontWeight: 700, color: COLORS.primary }}>{item.order}</div>
                    <div style={{ color: COLORS.muted, fontSize: 13 }}>{item.product}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>
                      Expected: <strong>{item.expected}</strong> · Received: <strong>{item.received}</strong>
                      {item.received !== item.expected && <span style={{ color: COLORS.danger }}> ⚠ Variance!</span>}
                      {" "}· {item.date}
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexDirection: "column", alignItems: "flex-end" }}>
                    <Badge text={`QC: ${item.qc}`} color={QC_STATUS_COLOR[item.qc]} />
                    {item.qc === "Pending" && (
                      <div style={{ display: "flex", gap: 6 }}>
                        <Btn small color={COLORS.success} onClick={() => recordQC(item.order, "Passed")}>✓ Pass</Btn>
                        <Btn small color={COLORS.danger}  onClick={() => recordQC(item.order, "Failed")}>✗ Fail</Btn>
                      </div>
                    )}
                    {item.qc === "Failed" && (
                      <div style={{ background: "#FEE2E2", border: "1px solid #FCA5A5", borderRadius: 6, padding: "6px 10px", fontSize: 12, color: "#991B1B" }}>
                        Client notified with photo evidence. Awaiting resolution.
                      </div>
                    )}
                  </div>
                </div>
                {item.qc === "Passed" && (
                  <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                    <Btn small outline>Assign to Batch</Btn>
                    <Btn small outline>Upload QC Photos</Btn>
                  </div>
                )}
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* ── Tanzania Godown ──────────────────────────────────────────────────── */}
      {tab === "tanzania" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: "1.5rem" }}>
            <StatCard label="In Godown"        value={TZ_ITEMS.length}                           color={COLORS.primaryLight} icon="📦" />
            <StatCard label="Sorted & Ready"   value={TZ_ITEMS.filter(i => i.sorted).length}     color={COLORS.success}      icon="✅" />
            <StatCard label="Condition Issues" value={TZ_ITEMS.filter(i => i.condition !== "Good").length} color={COLORS.danger} icon="⚠️" />
          </div>

          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Cleared Goods — Tanzania Godown</h4>
            {TZ_ITEMS.map((item) => (
              <div key={item.order} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "1rem", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{item.order} — {item.customer}</div>
                  <div style={{ fontSize: 13, color: COLORS.muted }}>{item.product} · Qty: {item.qty}</div>
                  <div style={{ marginTop: 6, display: "flex", gap: 6 }}>
                    <Badge text={item.condition === "Good" ? "Good Condition" : item.condition} color={item.condition === "Good" ? COLORS.success : COLORS.danger} />
                    {item.sorted && <Badge text="Sorted & Labelled" color={COLORS.primaryLight} />}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {!item.sorted && <Btn small>Mark Sorted</Btn>}
                  <Btn small outline>Generate Delivery Note</Btn>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* ── Delivery ─────────────────────────────────────────────────────────── */}
      {tab === "delivery" && (
        <div>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
            <Btn>+ Arrange Delivery</Btn>
          </div>
          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Active Deliveries</h4>
            {DELIVERIES.map((d) => (
              <div key={d.order} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "1rem", marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{d.order} — {d.customer}</div>
                    <div style={{ fontSize: 13, color: COLORS.muted, margin: "2px 0" }}>{d.method}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted }}>{d.address}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexDirection: "column", alignItems: "flex-end" }}>
                    <Badge text={d.status} color={COLORS.success} />
                    <Btn small color={COLORS.success}>✓ Confirm Delivery</Btn>
                    <Btn small outline>Print Delivery Note</Btn>
                  </div>
                </div>
              </div>
            ))}
          </Card>

          {/* Delivery methods reference */}
          <Card style={{ marginTop: 16 }}>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Delivery Methods</h4>
            <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: COLORS.bg }}>
                  {["Method","Coverage","Provider","Notes"].map(h => (
                    <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600, color: COLORS.muted }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Customer Pickup", "Dar es Salaam", "MGL Warehouse", "Client collects from Tabata Kimanga"],
                  ["MGL Delivery",    "Dar es Salaam", "MGL Own",       "Same-day or next-day within DSM"],
                  ["DHL Courier",     "Upcountry TZ",  "DHL Tanzania",  "2–4 business days"],
                  ["G4S Courier",     "Upcountry TZ",  "G4S Tanzania",  "3–5 business days"],
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                    {row.map((v, j) => <td key={j} style={{ padding: "9px 10px" }}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}
    </div>
  );
}

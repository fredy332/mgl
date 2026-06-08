import { useState } from "react";
import { COLORS } from "./constants.js";
import { Badge, Card, StatCard, Table, Modal, FormField, Btn, TabBar, SectionHeader } from "./ui.jsx";
import { SAMPLE_SHIPMENTS } from "./seedData.js";

const CLEARANCE_SAMPLE = {
  batch:      "MGL-AIR-2026-018",
  duty:       1240000,
  vat:        887000,
  port:       250000,
  agent:      380000,
  storage:    0,
};

export function Logistics({ orders }) {
  const [tab,       setTab]      = useState("shipments");
  const [shipments, setShipments]= useState(SAMPLE_SHIPMENTS);
  const [showNew,   setShowNew]  = useState(false);

  const totalClearance = CLEARANCE_SAMPLE.duty + CLEARANCE_SAMPLE.vat + CLEARANCE_SAMPLE.port + CLEARANCE_SAMPLE.agent + CLEARANCE_SAMPLE.storage;

  return (
    <div>
      <SectionHeader
        title="Freight & Shipping"
        subtitle="Manage shipment batches China → Tanzania"
        action={<Btn onClick={() => setShowNew(true)}>+ New Shipment Batch</Btn>}
      />

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: "1.5rem" }}>
        <StatCard label="Active Shipments"    value={shipments.length}                                              color={COLORS.primaryLight} icon="🚢" />
        <StatCard label="Orders In Transit"   value={orders.filter(o => o.status === "In Transit").length}          color={COLORS.warning}      icon="📍" />
        <StatCard label="Awaiting Clearance"  value={orders.filter(o => o.status === "Clearing").length}            color={COLORS.danger}       icon="🛃" />
      </div>

      <TabBar
        tabs={[["shipments","🚢 Shipment Batches"],["clearance","🛃 Clearance"],["rates","📋 Freight Rates"]]}
        active={tab} onChange={setTab}
      />

      {/* ── Shipment batches ─────────────────────────────────────────────────── */}
      {tab === "shipments" && (
        <Card style={{ padding: 0 }}>
          <Table
            cols={[
              { key: "id",          label: "Batch ID",          render: v => <span style={{ fontWeight: 700, color: COLORS.primaryLight }}>{v}</span> },
              { key: "method",      label: "Method",            render: v => <Badge text={v} color={v === "Air" ? COLORS.accentLight : COLORS.primary} /> },
              { key: "forwarder",   label: "Freight Forwarder" },
              { key: "tracking",    label: "BL / AWB" },
              { key: "orders",      label: "Orders",            render: v => <span style={{ fontWeight: 700 }}>{v}</span> },
              { key: "weight",      label: "Weight / Vol" },
              { key: "cost",        label: "Freight Cost" },
              { key: "etd",         label: "ETD" },
              { key: "eta",         label: "ETA" },
              { key: "status",      label: "Status",            render: v => <Badge text={v} /> },
            ]}
            rows={shipments}
          />
        </Card>
      )}

      {/* ── Clearance ────────────────────────────────────────────────────────── */}
      {tab === "clearance" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Active Clearance — {CLEARANCE_SAMPLE.batch}</h4>
            <div style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 8, padding: 12 }}>
              {[
                ["Import Duty",        CLEARANCE_SAMPLE.duty],
                ["VAT on Import (18%)",CLEARANCE_SAMPLE.vat],
                ["Port Handling",      CLEARANCE_SAMPLE.port],
                ["Agent Fee",          CLEARANCE_SAMPLE.agent],
                ["Storage / Demurrage",CLEARANCE_SAMPLE.storage],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: "1px solid #FED7AA" }}>
                  <span style={{ color: "#92400E" }}>{k}</span>
                  <span style={{ fontWeight: 700 }}>TZS {v.toLocaleString()}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, fontWeight: 700, marginTop: 8, paddingTop: 8, borderTop: "2px solid #F97316" }}>
                <span>TOTAL CLEARANCE</span>
                <span style={{ color: COLORS.danger }}>TZS {totalClearance.toLocaleString()}</span>
              </div>
            </div>
            <div style={{ marginTop: 12 }}>
              <Btn small>Record Clearance Costs</Btn>
            </div>
          </Card>

          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Clearance History</h4>
            <div style={{ color: COLORS.muted, fontSize: 13 }}>Select a shipment batch to view or record clearance cost allocation.</div>
            <div style={{ marginTop: 12 }}>
              <FormField label="Select Batch" type="select" value="MGL-AIR-2026-018" onChange={() => {}}
                options={SAMPLE_SHIPMENTS.map(s => s.id)} />
              <FormField label="Clearing Agent Name" value="" onChange={() => {}} />
              <FormField label="TRA Clearance Reference" value="" onChange={() => {}} />
              <FormField label="Clearance Completed Date" type="date" value="" onChange={() => {}} />
              <Btn>Save Clearance Record</Btn>
            </div>
          </Card>
        </div>
      )}

      {/* ── Freight rates table ───────────────────────────────────────────────── */}
      {tab === "rates" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h4 style={{ margin: 0, color: COLORS.primary }}>Freight Rate Table</h4>
            <Btn small>Update Rates</Btn>
          </div>
          <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: COLORS.bg }}>
                {["Route","Method","Rate","Currency","Forwarder"].map(h => (
                  <th key={h} style={{ padding: "8px 10px", textAlign: "left", fontWeight: 600, color: COLORS.muted }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["China → Tanzania","Air", "$6.50 / KG", "USD","Speedaf / DHL"],
                ["China → Tanzania","Sea", "$85.00 / CBM","USD","COSCO / China Post"],
                ["DHL Express",     "Air", "$9.00 / KG", "USD","DHL"],
                ["G4S Upcountry",   "Road","TZS 8,000 / KG","TZS","G4S Tanzania"],
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                  {row.map((v, j) => <td key={j} style={{ padding: "9px 10px" }}>{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* ── New shipment batch modal ─────────────────────────────────────────── */}
      {showNew && (
        <Modal title="New Shipment Batch" onClose={() => setShowNew(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Shipping Method" type="select" value="Sea" onChange={() => {}} options={["Sea","Air"]} />
            <FormField label="Freight Forwarder" value="" onChange={() => {}} />
            <FormField label="BL / AWB Number" value="" onChange={() => {}} />
            <FormField label="ETD (Departure)" type="date" value="" onChange={() => {}} />
            <FormField label="ETA (Arrival)" type="date" value="" onChange={() => {}} />
            <FormField label="Total Weight (KG)" type="number" value="" onChange={() => {}} />
            <FormField label="Total CBM (Sea only)" type="number" value="" onChange={() => {}} />
            <FormField label="Freight Cost (USD)" type="number" value="" onChange={() => {}} />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setShowNew(false)}>Cancel</Btn>
            <Btn onClick={() => setShowNew(false)}>Create Batch</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

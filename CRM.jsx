import { useState } from "react";
import { COLORS, SEGMENT_COLORS } from "./constants.js";
import { formatTZS } from "./helpers.js";
import { Badge, Card, StatCard, Table, Modal, FormField, Btn, SectionHeader } from "./ui.jsx";

const BLANK_FORM = { name: "", phone: "", email: "", address: "", segment: "Regular", rep: "Salim Omar" };

export function CRM({ customers, setCustomers }) {
  const [showNew,  setShowNew]  = useState(false);
  const [selected, setSelected] = useState(null);
  const [filter,   setFilter]   = useState("All");
  const [form,     setForm]     = useState(BLANK_FORM);

  const filtered = filter === "All" ? customers : customers.filter(c => c.segment === filter);

  const addCustomer = () => {
    setCustomers(prev => [...prev, {
      id:     `C${String(prev.length + 1).padStart(3, "0")}`,
      ...form,
      ltv:    0,
      orders: 0,
    }]);
    setShowNew(false);
    setForm(BLANK_FORM);
  };

  return (
    <div>
      <SectionHeader
        title="Customer Relationship Management"
        subtitle={`${customers.length} clients · Sales pipeline`}
        action={<Btn onClick={() => setShowNew(true)}>+ Add Client</Btn>}
      />

      {/* Segment KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: "1.5rem" }}>
        {["Lead","Regular","VIP","Corporate"].map(seg => (
          <StatCard key={seg}
            label={seg}
            value={customers.filter(c => c.segment === seg).length}
            color={SEGMENT_COLORS[seg]}
          />
        ))}
      </div>

      {/* Filter chips */}
      <div style={{ display: "flex", gap: 8, marginBottom: "1rem", flexWrap: "wrap" }}>
        {["All","Lead","Regular","VIP","Corporate"].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{
              padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              background: filter === s ? COLORS.primary : COLORS.bg,
              color:      filter === s ? "#fff"         : COLORS.muted,
              border:    `1px solid ${filter === s ? COLORS.primary : COLORS.border}`,
            }}>{s}</button>
        ))}
      </div>

      {/* Clients table */}
      <Card style={{ padding: 0 }}>
        <Table
          cols={[
            { key: "id",      label: "ID" },
            { key: "name",    label: "Name",           render: v => <span style={{ fontWeight: 700 }}>{v}</span> },
            { key: "phone",   label: "Phone" },
            { key: "email",   label: "Email" },
            { key: "segment", label: "Segment",        render: v => <Badge text={v} color={SEGMENT_COLORS[v]} /> },
            { key: "orders",  label: "Orders" },
            { key: "ltv",     label: "Lifetime Value", render: v => <span style={{ fontWeight: 700, color: COLORS.success }}>{v > 0 ? formatTZS(v) : "—"}</span> },
            { key: "rep",     label: "Sales Rep" },
          ]}
          rows={filtered}
          onRowClick={setSelected}
        />
      </Card>

      {/* ── Add client modal ─────────────────────────────────────────────────── */}
      {showNew && (
        <Modal title="New Client" onClose={() => setShowNew(false)}>
          <FormField label="Full Name / Company" value={form.name}    onChange={v => setForm(f => ({ ...f, name: v }))}    required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Phone (Primary)" value={form.phone}   onChange={v => setForm(f => ({ ...f, phone: v }))}   required />
            <FormField label="Email"           value={form.email}   onChange={v => setForm(f => ({ ...f, email: v }))} />
            <FormField label="Segment" type="select" value={form.segment} onChange={v => setForm(f => ({ ...f, segment: v }))} options={["Lead","Regular","VIP","Corporate"]} />
            <FormField label="Assigned Rep" type="select" value={form.rep} onChange={v => setForm(f => ({ ...f, rep: v }))} options={["Salim Omar","Grace Kimaru"]} />
          </div>
          <FormField label="Delivery Address" type="textarea" value={form.address} onChange={v => setForm(f => ({ ...f, address: v }))} placeholder="Physical address for delivery orders" />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setShowNew(false)}>Cancel</Btn>
            <Btn onClick={addCustomer} disabled={!form.name || !form.phone}>Save Client</Btn>
          </div>
        </Modal>
      )}

      {/* ── Client detail modal ──────────────────────────────────────────────── */}
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
            {[
              ["Phone",          selected.phone],
              ["Email",          selected.email || "—"],
              ["Segment",        selected.segment],
              ["Sales Rep",      selected.rep],
              ["Total Orders",   selected.orders],
              ["Lifetime Value", selected.ltv > 0 ? formatTZS(selected.ltv) : "—"],
            ].map(([k, v]) => (
              <div key={k} style={{ background: COLORS.bg, padding: "8px 12px", borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600, marginBottom: 2 }}>{k}</div>
                <div style={{ fontWeight: 600 }}>{k === "Segment" ? <Badge text={v} color={SEGMENT_COLORS[v]} /> : v}</div>
              </div>
            ))}
          </div>

          {/* Notification channels note */}
          <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "10px 12px", marginBottom: 14, fontSize: 13 }}>
            📱 Notifications via <strong>SMS</strong> (AfricasTalking/Beem) · <strong>WhatsApp</strong> (Twilio/360dialog) · <strong>Email</strong>
          </div>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Btn small>Create Order</Btn>
            <Btn small outline>Schedule Follow-up</Btn>
            <Btn small outline>View Order History</Btn>
            <Btn small outline>View Quotations</Btn>
            <Btn small outline color={SEGMENT_COLORS[selected.segment]}>
              Upgrade to {selected.segment === "Lead" ? "Regular" : selected.segment === "Regular" ? "VIP" : "Corporate"}
            </Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

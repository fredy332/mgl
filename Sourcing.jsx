import { useState } from "react";
import { COLORS } from "./constants.js";
import { Badge, Card, StatCard, Modal, FormField, Btn, SectionHeader } from "./ui.jsx";
import { SAMPLE_SUPPLIERS } from "./seedData.js";

export function Sourcing({ orders }) {
  const [suppliers, setSuppliers] = useState(SAMPLE_SUPPLIERS);
  const [showNew,   setShowNew]   = useState(false);
  const [selected,  setSelected]  = useState(null);
  const [form,      setForm]      = useState({
    name: "", contact: "", wechat: "", whatsapp: "",
    platform_link: "", country: "China", payment_terms: "", categories: "",
  });

  const addSupplier = () => {
    setSuppliers(prev => [...prev, {
      id:         `S${String(prev.length + 1).padStart(3, "0")}`,
      ...form,
      categories: form.categories.split(",").map(c => c.trim()).filter(Boolean),
      rating:     null,
      orders:     0,
    }]);
    setShowNew(false);
    setForm({ name: "", contact: "", wechat: "", whatsapp: "", platform_link: "", country: "China", payment_terms: "", categories: "" });
  };

  const openPOs = orders.filter(o => ["Ordered from Supplier","In Warehouse China"].includes(o.status));

  return (
    <div>
      <SectionHeader
        title="Supplier Management"
        subtitle="Verified China supplier database · Purchase orders"
        action={<Btn onClick={() => setShowNew(true)}>+ Add Supplier</Btn>}
      />

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: "1.5rem" }}>
        <StatCard label="Active Suppliers"      value={suppliers.length}  color={COLORS.primaryLight} icon="🏭" />
        <StatCard label="Open Purchase Orders"  value={openPOs.length}    color={COLORS.warning}      icon="📋" />
        <StatCard label="Avg Supplier Rating"   value="4.5 / 5.0"         color={COLORS.gold}         icon="⭐" />
      </div>

      {/* Supplier cards */}
      <Card style={{ padding: "1rem" }}>
        <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Supplier Database</h4>
        {suppliers.map(s => (
          <div key={s.id}
            style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: "1rem", marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.primary }}>{s.name}</div>
              <div style={{ fontSize: 13, color: COLORS.muted, margin: "2px 0" }}>
                {s.contact} · WeChat: {s.wechat}{s.whatsapp ? ` · WA: ${s.whatsapp}` : ""} · {s.country}
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                {(s.categories || []).map(c => <Badge key={c} text={c} color={COLORS.primaryLight} />)}
              </div>
              <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 6 }}>
                Payment: {s.payment_terms || s.terms} · Total Orders: {s.orders}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8, flexDirection: "column", alignItems: "flex-end" }}>
              {s.rating != null && (
                <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  <span style={{ color: COLORS.gold, fontSize: 16 }}>★</span>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{s.rating}</span>
                </div>
              )}
              <Btn small onClick={() => setSelected(s)}>Create PO</Btn>
              <Btn small outline>View Orders</Btn>
            </div>
          </div>
        ))}
      </Card>

      {/* ── Add Supplier modal ──────────────────────────────────────────────── */}
      {showNew && (
        <Modal title="Add Supplier" onClose={() => setShowNew(false)}>
          <FormField label="Company Name" value={form.name}    onChange={v => setForm(f => ({ ...f, name: v }))}    required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Contact Name"   value={form.contact}   onChange={v => setForm(f => ({ ...f, contact: v }))} />
            <FormField label="WeChat ID"      value={form.wechat}    onChange={v => setForm(f => ({ ...f, wechat: v }))} />
            <FormField label="WhatsApp"       value={form.whatsapp}  onChange={v => setForm(f => ({ ...f, whatsapp: v }))} />
            <FormField label="Country"        value={form.country}   onChange={v => setForm(f => ({ ...f, country: v }))} />
          </div>
          <FormField label="Alibaba / AliExpress Store URL" value={form.platform_link} onChange={v => setForm(f => ({ ...f, platform_link: v }))} />
          <FormField label="Payment Terms"   value={form.payment_terms} onChange={v => setForm(f => ({ ...f, payment_terms: v }))} placeholder="e.g. 30% deposit, 70% on shipment" />
          <FormField label="Product Categories (comma-separated)" value={form.categories} onChange={v => setForm(f => ({ ...f, categories: v }))} placeholder="Electronics, Accessories" />
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setShowNew(false)}>Cancel</Btn>
            <Btn onClick={addSupplier} disabled={!form.name}>Save Supplier</Btn>
          </div>
        </Modal>
      )}

      {/* ── Create PO modal ─────────────────────────────────────────────────── */}
      {selected && (
        <Modal title={`Create Purchase Order — ${selected.name}`} onClose={() => setSelected(null)}>
          <FormField label="Customer Order ID" value="" onChange={() => {}} placeholder="MGL-2026-XXXXX" required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Quantity"       type="number" value="" onChange={() => {}} required />
            <FormField label="Unit Cost (CNY)" type="number" value="" onChange={() => {}} required />
            <FormField label="Expected Delivery" type="date" value="" onChange={() => {}} />
            <FormField label="Payment Status" type="select" value="Pending" onChange={() => {}} options={["Pending","Partial","Paid"]} />
          </div>
          <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 13 }}>
            Total CNY cost will be converted to TZS using today's forex rate (CNY/TZS 353.20).
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setSelected(null)}>Cancel</Btn>
            <Btn onClick={() => setSelected(null)}>Submit Purchase Order</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

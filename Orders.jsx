import { useState } from "react";
import { COLORS, STATUSES, STATUS_COLORS } from "./constants.js";
import { formatTZS, makeOrderId, today } from "./helpers.js";
import { Badge, Card, Table, Modal, FormField, Btn, SectionHeader } from "./ui.jsx";

// ─── NEW ORDER FORM (default state) ────────────────────────────────────────────
const BLANK_FORM = {
  customer: "",
  product:  "",
  url:      "",
  qty:      1,
  source:   "Office",
  freight:  "Sea",
};

export function Orders({ orders, setOrders }) {
  const [showNew,  setShowNew]  = useState(false);
  const [selected, setSelected] = useState(null);
  const [filter,   setFilter]   = useState("All");
  const [form,     setForm]     = useState(BLANK_FORM);

  const filtered = filter === "All" ? orders : orders.filter(o => o.status === filter);

  // ── Create a new order ──────────────────────────────────────────────────────
  const createOrder = () => {
    const newOrder = {
      id:       makeOrderId(orders.length + 1),
      customer: form.customer,
      product:  `${form.product} (${form.qty}pcs)`,
      status:   "Pending Order",
      value:    Math.round(Math.random() * 2_000_000 + 500_000), // placeholder until quotation
      currency: "TZS",
      date:     today(),
      source:   form.source,
      freight:  form.freight,
    };
    setOrders(prev => [newOrder, ...prev]);
    setShowNew(false);
    setForm(BLANK_FORM);
  };

  // ── Advance order to next lifecycle stage ───────────────────────────────────
  const advanceStatus = (order) => {
    const idx = STATUSES.indexOf(order.status);
    if (idx < STATUSES.length - 1) {
      setOrders(prev =>
        prev.map(o => o.id === order.id ? { ...o, status: STATUSES[idx + 1] } : o)
      );
    }
  };

  // ── Filter chips ────────────────────────────────────────────────────────────
  const filterChips = ["All", ...STATUSES.slice(0, 6)];

  return (
    <div>
      <SectionHeader
        title="Sourcing Orders"
        subtitle={`${orders.length} total orders`}
        action={<Btn onClick={() => setShowNew(true)}>+ New Order</Btn>}
      />

      {/* Status filter chips */}
      <div style={{ display: "flex", gap: 8, marginBottom: "1rem", flexWrap: "wrap" }}>
        {filterChips.map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{
              padding: "5px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              background: filter === s ? COLORS.primary : COLORS.bg,
              color:      filter === s ? "#fff"         : COLORS.muted,
              border:    `1px solid ${filter === s ? COLORS.primary : COLORS.border}`,
            }}>{s}</button>
        ))}
      </div>

      {/* Orders table */}
      <Card style={{ padding: 0 }}>
        <Table
          cols={[
            { key: "id",       label: "Order ID",  render: v => <span style={{ fontWeight: 700, color: COLORS.primaryLight }}>{v}</span> },
            { key: "customer", label: "Customer" },
            { key: "product",  label: "Product",   render: v => <span style={{ maxWidth: 200, display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{v}</span> },
            { key: "source",   label: "Source",    render: v => <Badge text={v} color={v === "WebApp" ? COLORS.primaryLight : COLORS.muted} /> },
            { key: "freight",  label: "Freight",   render: v => <Badge text={v} color={v === "Air" ? COLORS.accentLight : COLORS.primary} /> },
            { key: "status",   label: "Status",    render: v => <Badge text={v} /> },
            { key: "value",    label: "Value",     render: v => <span style={{ fontWeight: 700 }}>{formatTZS(v)}</span> },
            { key: "date",     label: "Date" },
          ]}
          rows={filtered}
          onRowClick={setSelected}
        />
      </Card>

      {/* ── New order modal ─────────────────────────────────────────────────── */}
      {showNew && (
        <Modal title="New Sourcing Order" onClose={() => setShowNew(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Customer Name"   value={form.customer} onChange={v => setForm(f => ({ ...f, customer: v }))} required />
            <FormField label="Source Channel"  type="select" value={form.source}   onChange={v => setForm(f => ({ ...f, source: v }))}  options={["Office","WebApp"]} />
          </div>
          <FormField label="Product Description" value={form.product} onChange={v => setForm(f => ({ ...f, product: v }))} required />
          <FormField label="Product URL (Alibaba / AliExpress / 1688 / Taobao)" value={form.url} onChange={v => setForm(f => ({ ...f, url: v }))} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Quantity"       type="number" value={form.qty}     onChange={v => setForm(f => ({ ...f, qty: v }))}     required />
            <FormField label="Freight Method" type="select" value={form.freight} onChange={v => setForm(f => ({ ...f, freight: v }))} options={["Sea","Air"]} />
          </div>
          <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 13 }}>
            VAT (18%) and service fees are auto-calculated. A quotation will be generated on save.
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setShowNew(false)}>Cancel</Btn>
            <Btn onClick={createOrder} disabled={!form.customer || !form.product}>Create Order</Btn>
          </div>
        </Modal>
      )}

      {/* ── Order detail modal ──────────────────────────────────────────────── */}
      {selected && (
        <Modal title={`Order: ${selected.id}`} onClose={() => setSelected(null)}>
          {/* Key details */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
            {[
              ["Customer", selected.customer],
              ["Status",   selected.status],
              ["Source",   selected.source],
              ["Freight",  selected.freight],
              ["Date",     selected.date],
              ["Value",    formatTZS(selected.value)],
            ].map(([k, v]) => (
              <div key={k} style={{ background: COLORS.bg, padding: "8px 12px", borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600, marginBottom: 2 }}>{k}</div>
                <div style={{ fontWeight: 600 }}>{k === "Status" ? <Badge text={v} /> : v}</div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 8 }}>STATUS TIMELINE</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {STATUSES.map((s, i) => {
                const current = STATUSES.indexOf(selected.status);
                return (
                  <div key={s} style={{
                    padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                    background: i <= current ? STATUS_COLORS[s] + "22" : COLORS.bg,
                    color:      i <= current ? STATUS_COLORS[s]        : COLORS.muted,
                    border:    `1px solid ${i === current ? STATUS_COLORS[s] : COLORS.border}`,
                  }}>{i + 1}. {s}</div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline color={COLORS.danger}>Record Payment</Btn>
            <Btn
              onClick={() => { advanceStatus(selected); setSelected(null); }}
              disabled={selected.status === "Completed"}
            >Advance to Next Stage →</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

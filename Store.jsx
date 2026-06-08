import { useState } from "react";
import { COLORS } from "./constants.js";
import { formatTZS, calcVAT } from "./helpers.js";
import { Badge, Card, StatCard, Table, Btn, TabBar, SectionHeader, FormField, Modal } from "./ui.jsx";

export function Store({ products, setProducts }) {
  const [tab,        setTab]       = useState("pos");
  const [cart,       setCart]      = useState([]);
  const [showReceipt,setShowReceipt] = useState(false);
  const [lastSale,   setLastSale]  = useState(null);
  const [showAddProd,setShowAddProd] = useState(false);

  // ── Cart helpers ────────────────────────────────────────────────────────────
  const addToCart = (p) => {
    if (p.stock <= 0) return;
    setCart(prev => {
      const ex = prev.find(i => i.id === p.id);
      return ex
        ? prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { ...p, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));

  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const { vat, gross: cartTotal } = calcVAT(cartSubtotal);

  const completeSale = () => {
    // Deduct stock
    setProducts(prev => prev.map(p => {
      const ci = cart.find(c => c.id === p.id);
      return ci ? { ...p, stock: p.stock - ci.qty } : p;
    }));
    // Save receipt data
    setLastSale({ items: [...cart], subtotal: cartSubtotal, vat, total: cartTotal, date: new Date().toLocaleString() });
    setCart([]);
    setShowReceipt(true);
  };

  return (
    <div>
      <SectionHeader
        title="MGL Store — Retail POS"
        subtitle="Point of sale · Inventory management · Branch operations"
      />

      <TabBar
        tabs={[["pos","🛒 POS Checkout"],["inventory","📦 Inventory"],["purchases","📥 Purchases"],["reports","📊 Store Reports"]]}
        active={tab} onChange={setTab}
      />

      {/* ── POS Checkout ─────────────────────────────────────────────────────── */}
      {tab === "pos" && (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
          {/* Product grid */}
          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Products</h4>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))", gap: 10 }}>
              {products.map(p => (
                <div key={p.id}
                  onClick={() => addToCart(p)}
                  style={{
                    border: `1.5px solid ${p.stock < p.min ? COLORS.danger + "55" : COLORS.border}`,
                    borderRadius: 10, padding: "10px",
                    cursor: p.stock > 0 ? "pointer" : "not-allowed",
                    opacity: p.stock > 0 ? 1 : 0.45,
                    transition: "all 0.15s", background: COLORS.card,
                  }}
                  onMouseEnter={e => { if (p.stock > 0) e.currentTarget.style.borderColor = COLORS.primaryLight; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = p.stock < p.min ? COLORS.danger + "55" : COLORS.border; }}
                >
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{p.sku}</div>
                  <div style={{ fontWeight: 700, fontSize: 13, margin: "4px 0", lineHeight: 1.3 }}>{p.name}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.primary }}>{formatTZS(p.price)}</div>
                  <div style={{ fontSize: 11, color: p.stock < p.min ? COLORS.danger : COLORS.muted, marginTop: 4 }}>
                    {p.stock < p.min ? `⚠ Low: ${p.stock}` : `Stock: ${p.stock}`}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Cart */}
          <Card>
            <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Cart</h4>
            {cart.length === 0
              ? <div style={{ color: COLORS.muted, fontSize: 13, textAlign: "center", padding: "2rem 0" }}>Tap a product to add to cart</div>
              : (
                <>
                  {cart.map(item => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{item.name}</div>
                        <div style={{ fontSize: 12, color: COLORS.muted }}>×{item.qty} @ {formatTZS(item.price)}</div>
                      </div>
                      <div style={{ fontWeight: 700, marginRight: 8 }}>{formatTZS(item.price * item.qty)}</div>
                      <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.danger, fontSize: 16 }}>×</button>
                    </div>
                  ))}

                  <div style={{ padding: "10px 0", borderTop: `2px solid ${COLORS.border}`, marginTop: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                      <span>Subtotal</span><span>{formatTZS(cartSubtotal)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4, color: COLORS.muted }}>
                      <span>VAT 18%</span><span>{formatTZS(vat)}</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 700, color: COLORS.primary, marginTop: 8 }}>
                      <span>TOTAL</span><span>{formatTZS(cartTotal)}</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                    <Btn onClick={completeSale} color={COLORS.success}>✓ Complete Sale</Btn>
                    <Btn outline onClick={() => setCart([])}>Clear Cart</Btn>
                  </div>
                </>
              )
            }
          </Card>
        </div>
      )}

      {/* ── Inventory ────────────────────────────────────────────────────────── */}
      {tab === "inventory" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <div>
              <h4 style={{ margin: 0, color: COLORS.primary }}>Stock Inventory</h4>
              <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 4 }}>
                {products.filter(p => p.stock < p.min).length} items below minimum threshold
              </div>
            </div>
            <Btn small onClick={() => setShowAddProd(true)}>+ Add Product</Btn>
          </div>
          <Table
            cols={[
              { key: "sku",      label: "SKU" },
              { key: "name",     label: "Product",   render: v => <span style={{ fontWeight: 600 }}>{v}</span> },
              { key: "category", label: "Category" },
              { key: "cost",     label: "Cost Price",    render: (_, row) => formatTZS(row.cost) },
              { key: "price",    label: "Selling Price", render: (_, row) => formatTZS(row.price) },
              { key: "stock",    label: "Stock",         render: (v, row) => <span style={{ fontWeight: 700, color: v < row.min ? COLORS.danger : COLORS.success }}>{v}</span> },
              { key: "min",      label: "Min Level" },
              { key: "barcode",  label: "Barcode" },
              { key: "_status",  label: "Status", render: (_, row) => <Badge text={row.stock < row.min ? "Low Stock" : "OK"} color={row.stock < row.min ? COLORS.danger : COLORS.success} /> },
            ]}
            rows={products}
          />
        </Card>
      )}

      {/* ── Purchases ────────────────────────────────────────────────────────── */}
      {tab === "purchases" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h4 style={{ margin: 0, color: COLORS.primary }}>Stock Purchases</h4>
            <Btn small>+ Record Purchase</Btn>
          </div>
          <div style={{ color: COLORS.muted, fontSize: 14, padding: "2rem", textAlign: "center" }}>
            No recent purchases. Click "Record Purchase" to log a stock arrival.
          </div>
        </Card>
      )}

      {/* ── Store Reports ─────────────────────────────────────────────────────── */}
      {tab === "reports" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
          {[
            ["Daily Sales Summary",     "Today's sales by product, payment method, and cashier"],
            ["Stock Valuation",         "Current inventory value by product and category"],
            ["Low-Stock Report",        "Items below minimum threshold with reorder suggestions"],
            ["Profit & Loss by Period", "Revenue, COGS, and gross profit — filterable by date range"],
          ].map(([name, desc]) => (
            <Card key={name}>
              <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.primary, marginBottom: 4 }}>{name}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 12 }}>{desc}</div>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn small outline color={COLORS.danger}>PDF</Btn>
                <Btn small outline color={COLORS.success}>Excel</Btn>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* ── Receipt modal ─────────────────────────────────────────────────────── */}
      {showReceipt && lastSale && (
        <Modal title="Sale Receipt" onClose={() => setShowReceipt(false)} maxWidth={420}>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.primary }}>MASHA GLOBAL LINK CO LTD</div>
            <div style={{ fontSize: 12, color: COLORS.muted }}>Tabata Kimanga, Dar es Salaam · TIN: 173-120-974</div>
            <div style={{ fontSize: 12, color: COLORS.muted }}>{lastSale.date}</div>
          </div>
          {lastSale.items.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "4px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <span>{item.name} ×{item.qty}</span>
              <span style={{ fontWeight: 600 }}>{formatTZS(item.price * item.qty)}</span>
            </div>
          ))}
          <div style={{ marginTop: 10, paddingTop: 10, borderTop: `2px solid ${COLORS.primary}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
              <span>Subtotal</span><span>{formatTZS(lastSale.subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4, color: COLORS.muted }}>
              <span>VAT 18%</span><span>{formatTZS(lastSale.vat)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700, color: COLORS.primary }}>
              <span>TOTAL</span><span>{formatTZS(lastSale.total)}</span>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <div style={{ fontSize: 12, color: COLORS.muted }}>Thank you for your purchase!</div>
            <div style={{ marginTop: 12, display: "flex", gap: 8, justifyContent: "center" }}>
              <Btn small outline>Print Receipt</Btn>
              <Btn small onClick={() => setShowReceipt(false)}>Done</Btn>
            </div>
          </div>
        </Modal>
      )}

      {/* ── Add product modal ─────────────────────────────────────────────────── */}
      {showAddProd && (
        <Modal title="Add Product" onClose={() => setShowAddProd(false)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="SKU" value="" onChange={() => {}} required />
            <FormField label="Barcode" value="" onChange={() => {}} />
          </div>
          <FormField label="Product Name" value="" onChange={() => {}} required />
          <FormField label="Category" type="select" value="Electronics" onChange={() => {}} options={["Electronics","Accessories","Kitchenware","Solar","Other"]} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Cost Price (TZS)" type="number" value="" onChange={() => {}} required />
            <FormField label="Selling Price (TZS)" type="number" value="" onChange={() => {}} required />
            <FormField label="Initial Stock" type="number" value="" onChange={() => {}} required />
            <FormField label="Min Stock Threshold" type="number" value="" onChange={() => {}} required />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setShowAddProd(false)}>Cancel</Btn>
            <Btn onClick={() => setShowAddProd(false)}>Save Product</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

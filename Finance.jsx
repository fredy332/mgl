import { useState } from "react";
import { COLORS } from "./constants.js";
import { formatTZS, calcVAT } from "./helpers.js";
import { Badge, Card, StatCard, Table, Btn, TabBar, SectionHeader, FormField } from "./ui.jsx";
import { SAMPLE_INVOICES, SAMPLE_PAYMENTS, FOREX_HISTORY } from "./seedData.js";

const INV_STATUS_COLOR = { Paid: COLORS.success, Pending: COLORS.warning, Overdue: COLORS.danger };
const PAY_STATUS_COLOR = { Confirmed: COLORS.success, Pending: COLORS.warning, Failed: COLORS.danger };

export function Finance({ orders }) {
  const [tab,      setTab]      = useState("overview");
  const [invoices, setInvoices] = useState(SAMPLE_INVOICES);
  const [payments]              = useState(SAMPLE_PAYMENTS);
  const [forex,    setForex]    = useState(FOREX_HISTORY);
  const [newRate,  setNewRate]  = useState({ usd: "", cny: "" });

  const totalRevenue  = orders.reduce((s, o) => s + o.value, 0);
  const completed     = orders.filter(o => o.status === "Completed");

  const saveForexRate = () => {
    if (!newRate.usd || !newRate.cny) return;
    const today = new Date().toISOString().split("T")[0];
    setForex(prev => [{ date: today, usd: parseFloat(newRate.usd).toLocaleString(), cny: parseFloat(newRate.cny).toLocaleString(), source: "Manual" }, ...prev]);
    setNewRate({ usd: "", cny: "" });
  };

  return (
    <div>
      <SectionHeader
        title="Finance & Accounting"
        subtitle="Double-entry ledger · Multi-currency · TRA-compliant invoicing"
      />

      <TabBar
        tabs={[["overview","Overview"],["invoices","Invoices"],["payments","Payments"],["forex","Forex Rates"]]}
        active={tab} onChange={setTab}
      />

      {/* ── Overview ─────────────────────────────────────────────────────────── */}
      {tab === "overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: "1.5rem" }}>
            <StatCard label="Total Revenue"    value={`${(totalRevenue/1_000_000).toFixed(1)}M TZS`} color={COLORS.success}      icon="💰" />
            <StatCard label="Outstanding (AR)" value="TZS 3.2M"  sub="Accounts receivable"           color={COLORS.warning}      icon="⏳" />
            <StatCard label="Supplier Payable" value="CNY 48,200" sub="≈ TZS 17.0M"                  color={COLORS.danger}       icon="📤" />
            <StatCard label="Monthly P&L"      value="+TZS 4.8M" sub="June 2026"                     color={COLORS.primaryLight} icon="📊" />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {/* Profit per order */}
            <Card>
              <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Profit per Completed Order</h4>
              {completed.length === 0
                ? <div style={{ color: COLORS.muted, fontSize: 13 }}>No completed orders yet.</div>
                : completed.map(o => {
                    const profit = Math.round(o.value * 0.22); // placeholder calc
                    return (
                      <div key={o.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}`, fontSize: 13 }}>
                        <span style={{ fontWeight: 600 }}>{o.id}</span>
                        <span style={{ color: COLORS.success, fontWeight: 700 }}>+{formatTZS(profit)}</span>
                      </div>
                    );
                  })
              }
            </Card>

            {/* Financial statements */}
            <Card>
              <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Financial Statements</h4>
              {[
                "Balance Sheet",
                "P&L Statement — June 2026",
                "Cash Flow Statement",
                "Accounts Receivable Aging",
                "Forex Exposure Report",
                "Clearance Cost Report",
              ].map(r => (
                <div key={r} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                  <span style={{ fontSize: 13 }}>{r}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <Btn small outline color={COLORS.danger}>PDF</Btn>
                    <Btn small outline color={COLORS.success}>Excel</Btn>
                  </div>
                </div>
              ))}
            </Card>
          </div>

          {/* Forex exposure summary */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
            {[
              ["OPEN USD PAYABLES",  "$12,400",  "≈ TZS 31,806,000"],
              ["OPEN CNY PAYABLES",  "¥48,200",  "≈ TZS 17,024,240"],
            ].map(([label, amount, tzs]) => (
              <div key={label} style={{ background: "#FFF7ED", border: "1px solid #FED7AA", borderRadius: 8, padding: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#92400E", marginBottom: 6 }}>{label}</div>
                <div style={{ fontSize: 24, fontWeight: 700 }}>{amount}</div>
                <div style={{ fontSize: 13, color: "#78350F" }}>{tzs} at today's rate</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Invoices ─────────────────────────────────────────────────────────── */}
      {tab === "invoices" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h4 style={{ margin: 0, color: COLORS.primary }}>TRA-Compliant Invoices (TIN: 173-120-974)</h4>
            <Btn small>+ Generate Invoice</Btn>
          </div>
          <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#1E40AF" }}>
            All invoices include sequential numbering, 18% VAT breakdown, and company TIN as required by TRA.
          </div>
          <Table
            cols={[
              { key: "id",       label: "Invoice #",    render: v => <span style={{ fontWeight: 700, color: COLORS.primaryLight }}>{v}</span> },
              { key: "order",    label: "Order" },
              { key: "customer", label: "Customer" },
              { key: "subtotal", label: "Subtotal (ex-VAT)" },
              { key: "vat",      label: "VAT 18%" },
              { key: "total",    label: "Total" },
              { key: "status",   label: "Status", render: v => <Badge text={v} color={INV_STATUS_COLOR[v]} /> },
            ]}
            rows={invoices}
          />
        </Card>
      )}

      {/* ── Payments ─────────────────────────────────────────────────────────── */}
      {tab === "payments" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h4 style={{ margin: 0, color: COLORS.primary }}>Payment Records</h4>
            <Btn small>+ Record Payment</Btn>
          </div>
          <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#1E40AF" }}>
            Primary gateway: <strong>Selcom Pay / Azam Pay</strong> (M-Pesa, Airtel, Tigo, Halopesa, NMB, CRDB).
            International: <strong>Flutterwave</strong> (USD/EUR diaspora payments only).
          </div>
          <Table
            cols={[
              { key: "ref",    label: "Reference" },
              { key: "order",  label: "Order" },
              { key: "amount", label: "Amount" },
              { key: "method", label: "Method", render: v => <Badge text={v} color={v === "M-Pesa" ? COLORS.success : v === "Bank Transfer" ? COLORS.primaryLight : COLORS.warning} /> },
              { key: "date",   label: "Date" },
              { key: "status", label: "Status", render: v => <Badge text={v} color={PAY_STATUS_COLOR[v]} /> },
            ]}
            rows={payments}
          />
        </Card>
      )}

      {/* ── Forex ────────────────────────────────────────────────────────────── */}
      {tab === "forex" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {/* Current rates */}
            <Card>
              <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Current Rates</h4>
              {forex.slice(0, 1).map(r => (
                <div key={r.date}>
                  {[["USD/TZS", r.usd], ["CNY/TZS", r.cny]].map(([pair, rate]) => (
                    <div key={pair} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: COLORS.bg, borderRadius: 8, marginBottom: 8 }}>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{pair}</div>
                        <div style={{ fontSize: 11, color: COLORS.muted }}>{r.source} · {r.date}</div>
                      </div>
                      <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.primary }}>{rate}</div>
                    </div>
                  ))}
                </div>
              ))}

              {/* Manual rate entry */}
              <div style={{ marginTop: 12, padding: 12, background: COLORS.bg, borderRadius: 8 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 8 }}>UPDATE TODAY'S RATE</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <FormField label="USD/TZS" type="number" value={newRate.usd} onChange={v => setNewRate(r => ({ ...r, usd: v }))} placeholder="e.g. 2565.00" />
                  <FormField label="CNY/TZS" type="number" value={newRate.cny} onChange={v => setNewRate(r => ({ ...r, cny: v }))} placeholder="e.g. 353.20" />
                </div>
                <Btn small onClick={saveForexRate} disabled={!newRate.usd || !newRate.cny}>Save Rate</Btn>
              </div>
            </Card>

            {/* Rate history */}
            <Card>
              <h4 style={{ margin: "0 0 1rem", color: COLORS.primary }}>Rate History</h4>
              <table style={{ width: "100%", fontSize: 12, borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: COLORS.bg }}>
                    {["Date","USD/TZS","CNY/TZS","Source"].map(h => (
                      <th key={h} style={{ padding: "6px 8px", textAlign: "left", fontWeight: 600, color: COLORS.muted }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {forex.map((r, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <td style={{ padding: "6px 8px" }}>{r.date}</td>
                      <td style={{ padding: "6px 8px", fontWeight: 600 }}>{r.usd}</td>
                      <td style={{ padding: "6px 8px", fontWeight: 600 }}>{r.cny}</td>
                      <td style={{ padding: "6px 8px", color: COLORS.muted }}>{r.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

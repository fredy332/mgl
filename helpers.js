// ─── FORMATTING ────────────────────────────────────────────────────────────────

/** Format a number as Tanzanian Shillings: TZS 1,234,000 */
export const formatTZS = (n) => `TZS ${Number(n).toLocaleString()}`;

/** Format millions with one decimal: 1,234,000 → "1.2M TZS" */
export const formatMillions = (n) => `${(n / 1_000_000).toFixed(1)}M TZS`;

/** Pad an order sequence number to 5 digits */
export const makeOrderId = (seq) => `MGL-2026-${String(seq).padStart(5, "0")}`;

// ─── PAYROLL CALCULATIONS (§3.6 — NSSF + PAYE) ────────────────────────────────

/** Returns NSSF, PAYE, and net pay for a given gross salary */
export const calcPayroll = (grossSalary) => {
  const nssf = Math.round(grossSalary * 0.10);   // 10% NSSF employee contribution
  const paye = Math.round(grossSalary * 0.08);   // simplified PAYE rate
  const net  = grossSalary - nssf - paye;
  return { nssf, paye, net };
};

// ─── VAT (§3.1.1 — 18% Tanzania standard rate) ────────────────────────────────

/** Returns VAT amount and gross total for a net amount */
export const calcVAT = (net) => {
  const vat   = Math.round(net * 0.18);
  const gross = net + vat;
  return { vat, gross };
};

/** Extract net from a VAT-inclusive total */
export const extractNet = (gross) => Math.round(gross / 1.18);

// ─── FOREX ─────────────────────────────────────────────────────────────────────

/** Convert a foreign currency amount to TZS */
export const toTZS = (amount, rate) => Math.round(amount * rate);

/** Convert TZS to a foreign currency */
export const fromTZS = (tzs, rate) => (tzs / rate).toFixed(2);

// ─── ORDER PROFIT (§3.4) ───────────────────────────────────────────────────────

/**
 * Gross profit for a completed order.
 * profit = invoice total − (product cost + freight + clearance + service costs)
 */
export const calcOrderProfit = (order) => {
  const costs =
    (order.product_cost_tzs   || 0) +
    (order.freight_cost_tzs   || 0) +
    (order.clearance_cost_tzs || 0) +
    (order.service_fee_tzs    || 0);
  return order.total_invoice_tzs - costs;
};

// ─── MISC ───────────────────────────────────────────────────────────────────────

/** Returns today's date as YYYY-MM-DD */
export const today = () => new Date().toISOString().split("T")[0];

/** Clamp a number between min and max */
export const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

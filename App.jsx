/**
 * MGL INTEGRATED SYSTEM — Root Entry Point
 *
 * File structure:
 *   src/
 *     constants.js          — theme colours, STATUSES, NAV config
 *     data/
 *       seedData.js         — sample data (replace with API calls)
 *     utils/
 *       helpers.js          — formatTZS, calcPayroll, calcVAT, etc.
 *     components/
 *       ui.jsx              — shared UI: Badge, Card, Table, Modal, Btn …
 *       Sidebar.jsx         — collapsible left nav
 *       TopBar.jsx          — header bar with alerts
 *     modules/
 *       Dashboard.jsx       — KPIs, pipeline, alerts, forex widget
 *       Orders.jsx          — 12-stage lifecycle, create/advance orders
 *       Sourcing.jsx        — supplier DB, purchase orders
 *       Logistics.jsx       — shipment batches, clearance, freight rates
 *       Warehouse.jsx       — China QC, Tanzania godown, delivery
 *       Finance.jsx         — invoices, payments, forex rates, P&L
 *       CRM.jsx             — client DB, segments, lifetime value
 *       Store.jsx           — POS checkout, inventory, receipts
 *       HR.jsx              — employees, payroll (NSSF/PAYE), leave, attendance
 *       Reports.jsx         — all 9 SRS §3.7 report types
 */

import { useState } from "react";
import { SAMPLE_ORDERS, SAMPLE_CUSTOMERS, SAMPLE_PRODUCTS } from "./seedData.js";
import { Sidebar }   from "./Sidebar.jsx";
import { TopBar }    from "./TopBar.jsx";
import { Dashboard } from "./Dashboard.jsx";
import { Orders }    from "./Orders.jsx";
import { Sourcing }  from "./Sourcing.jsx";
import { Logistics } from "./Logistics.jsx";
import { Warehouse } from "./Warehouse.jsx";
import { Finance }   from "./Finance.jsx";
import { CRM }       from "./CRM.jsx";
import { Store }     from "./Store.jsx";
import { HR }        from "./HR.jsx";
import { Reports }   from "./Reports.jsx";

export default function App() {
  // ── Shared state (in production, lift to a context/store) ───────────────────
  const [active,      setActive]      = useState("dashboard");
  const [orders,      setOrders]      = useState(SAMPLE_ORDERS);
  const [customers,   setCustomers]   = useState(SAMPLE_CUSTOMERS);
  const [products,    setProducts]    = useState(SAMPLE_PRODUCTS);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const lowStockCount = products.filter(p => p.stock < p.min).length;

  // ── Module router ───────────────────────────────────────────────────────────
  const renderModule = () => {
    switch (active) {
      case "dashboard": return <Dashboard  orders={orders} />;
      case "orders":    return <Orders     orders={orders}    setOrders={setOrders} />;
      case "sourcing":  return <Sourcing   orders={orders} />;
      case "logistics": return <Logistics  orders={orders} />;
      case "warehouse": return <Warehouse  orders={orders} />;
      case "finance":   return <Finance    orders={orders} />;
      case "crm":       return <CRM        customers={customers} setCustomers={setCustomers} />;
      case "store":     return <Store      products={products}   setProducts={setProducts} />;
      case "hr":        return <HR />;
      case "reports":   return <Reports    orders={orders} />;
      default:          return <Dashboard  orders={orders} />;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#F4F6F9", overflow: "hidden" }}>
      <Sidebar
        active={active}
        onChange={setActive}
        sidebarOpen={sidebarOpen}
        lowStockCount={lowStockCount}
      />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <TopBar
          active={active}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(s => !s)}
          lowStockCount={lowStockCount}
        />

        {/* Main content area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
          {renderModule()}
        </div>
      </div>
    </div>
  );
}

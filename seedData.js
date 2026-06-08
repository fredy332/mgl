// ─── SAMPLE DATA (replace with API calls in production) ────────────────────────

export const SAMPLE_ORDERS = [
  { id: "MGL-2026-00001", customer: "Amina Hassan",  product: "LED Strip Lights (100pcs)",       status: "In Transit",           value: 2400000, currency: "TZS", date: "2026-06-01", source: "WebApp", freight: "Sea" },
  { id: "MGL-2026-00002", customer: "John Mwanga",   product: "Phone Cases Assorted (500pcs)",   status: "Clearing",             value: 1850000, currency: "TZS", date: "2026-06-02", source: "Office", freight: "Air" },
  { id: "MGL-2026-00003", customer: "Fatuma Ally",   product: "Bluetooth Earphones (50pcs)",     status: "Payment Confirmed",    value:  980000, currency: "TZS", date: "2026-06-04", source: "WebApp", freight: "Air" },
  { id: "MGL-2026-00004", customer: "David Kimani",  product: "Kitchen Appliances Set (20pcs)",  status: "In Warehouse China",   value: 3200000, currency: "TZS", date: "2026-06-03", source: "Office", freight: "Sea" },
  { id: "MGL-2026-00005", customer: "Grace Njiru",   product: "Solar Panels 300W (10pcs)",       status: "Completed",            value: 5600000, currency: "TZS", date: "2026-05-28", source: "WebApp", freight: "Sea" },
  { id: "MGL-2026-00006", customer: "Hassan Juma",   product: "Stationery Bulk Pack",            status: "Ready for Delivery",   value:  450000, currency: "TZS", date: "2026-06-05", source: "Office", freight: "Air" },
  { id: "MGL-2026-00007", customer: "Mary Ochieng",  product: "Gym Equipment Set",               status: "Ordered from Supplier",value: 4100000, currency: "TZS", date: "2026-06-06", source: "WebApp", freight: "Sea" },
];

export const SAMPLE_CUSTOMERS = [
  { id: "C001", name: "Amina Hassan",  phone: "+255 712 345 678", email: "amina@email.com",    segment: "VIP",       ltv: 12400000, orders: 8,  rep: "Salim Omar"  },
  { id: "C002", name: "John Mwanga",   phone: "+255 765 234 567", email: "john@biz.co.tz",     segment: "Corporate", ltv: 28500000, orders: 15, rep: "Grace Kimaru" },
  { id: "C003", name: "Fatuma Ally",   phone: "+255 734 567 890", email: "fatuma@gmail.com",   segment: "Regular",   ltv:  3200000, orders: 3,  rep: "Salim Omar"  },
  { id: "C004", name: "David Kimani",  phone: "+255 778 901 234", email: "david@company.com",  segment: "VIP",       ltv: 19800000, orders: 12, rep: "Grace Kimaru" },
  { id: "C005", name: "Kwame Asante",  phone: "+255 756 789 012", email: "kwame@mail.com",     segment: "Lead",      ltv:        0, orders: 0,  rep: "Salim Omar"  },
];

export const SAMPLE_PRODUCTS = [
  { id: "P001", sku: "LED-001",    name: "LED Bulb 12W",         category: "Electronics", cost: 3200,  price: 5500,  stock: 145, min: 20, barcode: "TZ123456" },
  { id: "P002", sku: "PH-CASE-001",name: "Universal Phone Case", category: "Accessories", cost: 1800,  price: 3500,  stock: 8,   min: 15, barcode: "TZ234567" },
  { id: "P003", sku: "BT-EAR-001", name: "Bluetooth Earphones",  category: "Electronics", cost: 12000, price: 22000, stock: 34,  min: 10, barcode: "TZ345678" },
  { id: "P004", sku: "KIT-001",    name: "Kitchen Knife Set",    category: "Kitchenware", cost: 8500,  price: 16000, stock: 22,  min: 5,  barcode: "TZ456789" },
  { id: "P005", sku: "SOL-001",    name: "Solar Lantern",        category: "Solar",       cost: 15000, price: 28000, stock: 3,   min: 8,  barcode: "TZ567890" },
];

export const SAMPLE_EMPLOYEES = [
  { id: "E001", name: "Salim Omar",     role: "Sales Team",     dept: "Sales",     type: "Full-time", salary: 1200000, status: "Active", leave: 8  },
  { id: "E002", name: "Grace Kimaru",   role: "Sourcing Team",  dept: "Sourcing",  type: "Full-time", salary: 1400000, status: "Active", leave: 12 },
  { id: "E003", name: "Ibrahim Said",   role: "Finance Team",   dept: "Finance",   type: "Full-time", salary: 1600000, status: "Active", leave: 15 },
  { id: "E004", name: "Patience Ndege", role: "Warehouse Staff",dept: "Warehouse", type: "Full-time", salary:  850000, status: "Active", leave: 10 },
  { id: "E005", name: "Omar Farouk",    role: "HR Manager",     dept: "HR",        type: "Full-time", salary: 1800000, status: "Active", leave: 20 },
];

export const SAMPLE_SHIPMENTS = [
  { id: "MGL-SEA-2026-041", method: "Sea", forwarder: "Speedaf Logistics",   tracking: "BL-20260601-TZ",  orders: 3, weight: "2,400 KG", cbm: "14.2 CBM", cost: "$3,200", etd: "2026-05-28", eta: "2026-06-25", status: "In Transit"       },
  { id: "MGL-AIR-2026-018", method: "Air", forwarder: "DHL Express",         tracking: "AWB-1234567890", orders: 2, weight: "85 KG",    cbm: "—",        cost: "$1,100", etd: "2026-06-05", eta: "2026-06-09", status: "Arrived Tanzania" },
  { id: "MGL-SEA-2026-042", method: "Sea", forwarder: "China Post / COSCO",  tracking: "Pending",        orders: 4, weight: "Est. 3,800 KG", cbm: "Est. 22 CBM", cost: "TBD", etd: "2026-06-20", eta: "2026-07-28", status: "Consolidated"     },
];

export const SAMPLE_SUPPLIERS = [
  { id: "S001", name: "Shenzhen ElecTech Co.",    contact: "Li Wei",   wechat: "liwei_tech", categories: ["Electronics","LED"],         rating: 4.8, terms: "30% deposit",  country: "China", orders: 24 },
  { id: "S002", name: "Guangzhou HomeGoods Ltd.", contact: "Chen Fang",wechat: "cf_hg",      categories: ["Kitchenware","Home"],         rating: 4.5, terms: "50% deposit",  country: "China", orders: 18 },
  { id: "S003", name: "Yiwu Accessories Hub",     contact: "Wang Min", wechat: "wm_yiwu",    categories: ["Accessories","Bags"],         rating: 4.2, terms: "Full payment", country: "China", orders: 31 },
];

export const SAMPLE_INVOICES = [
  { id: "INV-2026-00001", order: "MGL-2026-00005", customer: "Grace Njiru",   subtotal: "TZS 4,745,763", vat: "TZS 854,237", total: "TZS 5,600,000", status: "Paid"    },
  { id: "INV-2026-00002", order: "MGL-2026-00001", customer: "Amina Hassan",  subtotal: "TZS 2,033,898", vat: "TZS 366,102", total: "TZS 2,400,000", status: "Pending" },
  { id: "INV-2026-00003", order: "MGL-2026-00003", customer: "Fatuma Ally",   subtotal: "TZS 830,508",   vat: "TZS 149,492", total: "TZS 980,000",   status: "Overdue" },
];

export const SAMPLE_PAYMENTS = [
  { ref: "MP-TZ-202606051234", order: "MGL-2026-00005", amount: "TZS 5,600,000", method: "M-Pesa",        date: "2026-05-28", status: "Confirmed" },
  { ref: "CRDB-TRF-890123",   order: "MGL-2026-00002", amount: "TZS 1,850,000", method: "Bank Transfer", date: "2026-06-02", status: "Confirmed" },
  { ref: "AIRTEL-TZ-567890",  order: "MGL-2026-00006", amount: "TZS 450,000",   method: "Airtel Money",  date: "2026-06-05", status: "Confirmed" },
];

export const FOREX_HISTORY = [
  { date: "2026-06-08", usd: "2,565.00", cny: "353.20", source: "BoT Feed" },
  { date: "2026-06-07", usd: "2,562.00", cny: "352.80", source: "BoT Feed" },
  { date: "2026-06-06", usd: "2,558.00", cny: "352.40", source: "Manual"   },
  { date: "2026-06-05", usd: "2,561.00", cny: "353.00", source: "BoT Feed" },
];

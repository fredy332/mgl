import { useState } from "react";
import { COLORS } from "./constants.js";
import { formatTZS, calcPayroll } from "./helpers.js";
import { Badge, Card, StatCard, Table, Btn, TabBar, SectionHeader, Modal, FormField } from "./ui.jsx";
import { SAMPLE_EMPLOYEES } from "./seedData.js";

export function HR() {
  const [tab,       setTab]      = useState("employees");
  const [employees, setEmployees]= useState(SAMPLE_EMPLOYEES);
  const [showNew,   setShowNew]  = useState(false);
  const [form,      setForm]     = useState({ name: "", role: "Sales Team", dept: "Sales", type: "Full-time", salary: "" });

  const addEmployee = () => {
    setEmployees(prev => [...prev, {
      id:     `E${String(prev.length + 1).padStart(3, "0")}`,
      ...form,
      salary: Number(form.salary),
      status: "Active",
      leave:  21,
    }]);
    setShowNew(false);
    setForm({ name: "", role: "Sales Team", dept: "Sales", type: "Full-time", salary: "" });
  };

  const payrollTotals = employees.reduce((acc, e) => {
    const { nssf, paye, net } = calcPayroll(e.salary);
    return { gross: acc.gross + e.salary, nssf: acc.nssf + nssf, paye: acc.paye + paye, net: acc.net + net };
  }, { gross: 0, nssf: 0, paye: 0, net: 0 });

  return (
    <div>
      <SectionHeader
        title="Human Resources"
        subtitle="Employee records · Payroll · Attendance · Leave management"
        action={<Btn onClick={() => setShowNew(true)}>+ Add Employee</Btn>}
      />

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: "1.5rem" }}>
        <StatCard label="Total Staff"      value={employees.length}                              color={COLORS.primaryLight} icon="👥" />
        <StatCard label="Active"           value={employees.filter(e => e.status === "Active").length} color={COLORS.success} icon="✅" />
        <StatCard label="Monthly Payroll"  value={`${(payrollTotals.gross/1_000_000).toFixed(1)}M TZS`} color={COLORS.warning} icon="💵" />
        <StatCard label="Departments"      value={[...new Set(employees.map(e => e.dept))].length} color={COLORS.gold} icon="🏢" />
      </div>

      <TabBar
        tabs={[["employees","Employees"],["payroll","Payroll"],["leave","Leave"],["attendance","Attendance"]]}
        active={tab} onChange={setTab}
      />

      {/* ── Employees ────────────────────────────────────────────────────────── */}
      {tab === "employees" && (
        <Card style={{ padding: 0 }}>
          <Table
            cols={[
              { key: "id",     label: "ID" },
              { key: "name",   label: "Name",       render: v => <span style={{ fontWeight: 700 }}>{v}</span> },
              { key: "role",   label: "Role" },
              { key: "dept",   label: "Department" },
              { key: "type",   label: "Type" },
              { key: "salary", label: "Gross Salary", render: v => formatTZS(v) },
              { key: "leave",  label: "Leave Balance" },
              { key: "status", label: "Status",      render: v => <Badge text={v} color={COLORS.success} /> },
            ]}
            rows={employees}
          />
        </Card>
      )}

      {/* ── Payroll ──────────────────────────────────────────────────────────── */}
      {tab === "payroll" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h4 style={{ margin: 0, color: COLORS.primary }}>June 2026 Payroll</h4>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn small outline>Export Payslips</Btn>
              <Btn small color={COLORS.success}>Process Payroll</Btn>
            </div>
          </div>
          <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#1E40AF" }}>
            Statutory deductions: <strong>NSSF 10%</strong> (employee contribution) · <strong>PAYE</strong> per TRA tax bands
          </div>
          <table style={{ width: "100%", fontSize: 13, borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: COLORS.bg }}>
                {["Employee","Department","Gross Salary","NSSF (10%)","PAYE","Net Pay","Status"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: "left", fontWeight: 600, color: COLORS.muted }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map(e => {
                const { nssf, paye, net } = calcPayroll(e.salary);
                return (
                  <tr key={e.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                    <td style={{ padding: "10px 12px", fontWeight: 600 }}>{e.name}</td>
                    <td style={{ padding: "10px 12px", color: COLORS.muted }}>{e.dept}</td>
                    <td style={{ padding: "10px 12px" }}>{formatTZS(e.salary)}</td>
                    <td style={{ padding: "10px 12px", color: COLORS.danger }}>({formatTZS(nssf)})</td>
                    <td style={{ padding: "10px 12px", color: COLORS.danger }}>({formatTZS(paye)})</td>
                    <td style={{ padding: "10px 12px", fontWeight: 700, color: COLORS.success }}>{formatTZS(net)}</td>
                    <td style={{ padding: "10px 12px" }}><Badge text="Draft" color={COLORS.warning} /></td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr style={{ background: COLORS.bg, fontWeight: 700 }}>
                <td colSpan={2} style={{ padding: "10px 12px" }}>TOTALS</td>
                <td style={{ padding: "10px 12px" }}>{formatTZS(payrollTotals.gross)}</td>
                <td style={{ padding: "10px 12px", color: COLORS.danger }}>({formatTZS(payrollTotals.nssf)})</td>
                <td style={{ padding: "10px 12px", color: COLORS.danger }}>({formatTZS(payrollTotals.paye)})</td>
                <td style={{ padding: "10px 12px", color: COLORS.success }}>{formatTZS(payrollTotals.net)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </Card>
      )}

      {/* ── Leave ────────────────────────────────────────────────────────────── */}
      {tab === "leave" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: "1.5rem" }}>
            <Card>
              <h4 style={{ margin: "0 0 0.75rem", color: COLORS.primary }}>Pending Approvals</h4>
              <div style={{ background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: 12, color: "#1E40AF", fontSize: 13 }}>
                No pending leave applications.
              </div>
              <div style={{ marginTop: 12 }}>
                <Btn small>+ Apply for Leave</Btn>
              </div>
            </Card>
            <Card>
              <h4 style={{ margin: "0 0 0.75rem", color: COLORS.primary }}>Leave Summary</h4>
              <div style={{ display: "flex", gap: 12 }}>
                <StatCard label="Avg Balance" value={`${Math.round(employees.reduce((s,e)=>s+e.leave,0)/employees.length)} days`} color={COLORS.primaryLight} />
              </div>
            </Card>
          </div>
          <Card style={{ padding: 0 }}>
            <Table
              cols={[
                { key: "name",  label: "Employee" },
                { key: "dept",  label: "Department" },
                { key: "leave", label: "Leave Balance (Days)", render: v => <span style={{ fontWeight: 700, color: v < 5 ? COLORS.danger : COLORS.success }}>{v} days</span> },
              ]}
              rows={employees}
            />
          </Card>
        </div>
      )}

      {/* ── Attendance ───────────────────────────────────────────────────────── */}
      {tab === "attendance" && (
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <h4 style={{ margin: 0, color: COLORS.primary }}>Attendance — 8 June 2026</h4>
            <Btn small outline>Manual Override</Btn>
          </div>
          {employees.map(e => (
            <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${COLORS.border}` }}>
              <div>
                <div style={{ fontWeight: 600 }}>{e.name}</div>
                <div style={{ fontSize: 12, color: COLORS.muted }}>{e.dept} · {e.role}</div>
              </div>
              <Badge text="Checked In 08:02" color={COLORS.success} />
            </div>
          ))}
        </Card>
      )}

      {/* ── Add Employee modal ───────────────────────────────────────────────── */}
      {showNew && (
        <Modal title="Add Employee" onClose={() => setShowNew(false)}>
          <FormField label="Full Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} required />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <FormField label="Role" type="select" value={form.role} onChange={v => setForm(f => ({ ...f, role: v }))}
              options={["System Admin","Operations Manager","Sourcing Team","Finance Team","Sales Team","Warehouse Staff","HR Manager"]} />
            <FormField label="Department" type="select" value={form.dept} onChange={v => setForm(f => ({ ...f, dept: v }))}
              options={["Management","Sales","Sourcing","Finance","Warehouse","HR"]} />
            <FormField label="Employment Type" type="select" value={form.type} onChange={v => setForm(f => ({ ...f, type: v }))}
              options={["Full-time","Part-time","Contract"]} />
            <FormField label="Gross Salary (TZS)" type="number" value={form.salary} onChange={v => setForm(f => ({ ...f, salary: v }))} required />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <Btn outline onClick={() => setShowNew(false)}>Cancel</Btn>
            <Btn onClick={addEmployee} disabled={!form.name || !form.salary}>Save Employee</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

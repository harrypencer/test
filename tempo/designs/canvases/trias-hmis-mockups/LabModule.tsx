export function LabModule() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 4 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 4 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 4 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: "#00205B", padding: "20px 24px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Diagnostics</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Laboratory</h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "8px 16px", background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Sample Collection</button>
            <button style={{ padding: "8px 16px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>+ New Order</button>
          </div>
        </div>

        <div style={{ padding: 24 }}>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 20 }}>
          {[
            { label: "Pending Orders", value: "34", color: "#d97706" },
            { label: "In Progress", value: "18", color: "#00205B" },
            { label: "Results Ready", value: "12", color: "#059669" },
            { label: "Critical", value: "3", color: "#00843D" },
            { label: "Today's Total", value: "67", color: "#00205B" },
          ].map((s) => (
            <div key={s.label} style={{ background: "white", padding: 16, border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: s.color, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#6B7280", marginTop: 8, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, alignItems: "center" }}>
          <div style={{ flex: 1, padding: "10px 14px", background: "white", border: "1px solid #E5E7EB", display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <span style={{ fontSize: 13, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>Search orders by patient, test, or ID...</span>
          </div>
          {["All", "Hematology", "Biochemistry", "Microbiology", "Serology"].map((f, i) => (
            <span key={f} style={{ padding: "8px 14px", fontSize: 11, fontWeight: 900, background: i === 0 ? "#00843D" : "white", color: i === 0 ? "white" : "#00205B", border: "1px solid #E5E7EB", cursor: "pointer", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.08em" }}>{f}</span>
          ))}
        </div>

        {/* Orders Table */}
        <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", overflow: "hidden" }}>
          {/* Header */}
          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr 120px 120px 120px 100px", padding: "12px 20px", background: "#00205B", color: "white" }}>
            {["Order ID", "Patient / Test", "Department", "Priority", "Status", "Actions"].map((h) => (
              <div key={h} style={{ fontSize: 11, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.12em" }}>{h}</div>
            ))}
          </div>
          {/* Rows */}
          {[
            { id: "LAB-4521", patient: "Arun Kumar", test: "CBC, HbA1c, Blood Culture", dept: "Hematology", priority: "Urgent", status: "In Progress", statusColor: "#00205B" },
            { id: "LAB-4520", patient: "Lakshmi R.", test: "Complete Metabolic Panel", dept: "Biochemistry", priority: "STAT", status: "Critical", statusColor: "#00843D" },
            { id: "LAB-4519", patient: "Priya Devi", test: "Prenatal Panel", dept: "Serology", priority: "Routine", status: "Results Ready", statusColor: "#059669" },
            { id: "LAB-4518", patient: "Mohammed Iqbal", test: "Urine Culture & Sensitivity", dept: "Microbiology", priority: "Routine", status: "Sample Collected", statusColor: "#d97706" },
            { id: "LAB-4517", patient: "Deepa S.", test: "Thyroid Panel (T3, T4, TSH)", dept: "Biochemistry", priority: "Routine", status: "Pending", statusColor: "#6B7280" },
            { id: "LAB-4516", patient: "Suresh P.", test: "Liver Function Tests", dept: "Biochemistry", priority: "Urgent", status: "Results Ready", statusColor: "#059669" },
          ].map((order, idx) => (
            <div key={order.id} style={{ display: "grid", gridTemplateColumns: "140px 1fr 120px 120px 120px 100px", padding: "14px 20px", borderBottom: "1px solid #E5E7EB", alignItems: "center", background: idx % 2 === 0 ? "white" : "#F4F4F2" }}>
              <div style={{ fontSize: 13, fontWeight: 900, color: "#00843D", fontVariantNumeric: "tabular-nums" }}>{order.id}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#00205B" }}>{order.patient}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{order.test}</div>
              </div>
              <div style={{ fontSize: 12, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700 }}>{order.dept}</div>
              <div>
                <span style={{ padding: "4px 10px", fontSize: 10, fontWeight: 900, background: order.priority === "STAT" ? "#00843D" : order.priority === "Urgent" ? "#d97706" : "#29323C", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>{order.priority}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 8, height: 8, background: order.statusColor }} />
                <span style={{ fontSize: 11, color: order.statusColor, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>{order.status}</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <div style={{ width: 28, height: 28, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <div style={{ width: 28, height: 28, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}

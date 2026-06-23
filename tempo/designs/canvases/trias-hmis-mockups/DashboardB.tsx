export function DashboardB() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#001138" }}>
      {/* Compact Sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4, borderRight: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {["grid", "users", "cal", "heart", "flask", "pill", "scan", "dollar", "box", "gear"].map((icon, i) => (
          <div key={icon} style={{ width: 48, height: 48, background: i === 0 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderLeft: i === 0 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 0 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
        <div style={{ marginTop: "auto" }}>
          <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", fontFamily: font }}>DR</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Header bar */}
        <div style={{ background: "#00205B", padding: "20px 24px", borderBottom: "4px solid #00843D", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Live Operations</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Dashboard</h1>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "6px 0 0", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Scheffelin Hospital - April 8, 2026</p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ padding: "8px 16px", background: "#00843D", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
              <span style={{ fontSize: 12, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>Voice</span>
            </div>
            <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>
              <div style={{ position: "absolute", top: 8, right: 10, width: 8, height: 8, borderRadius: "50%", background: "#00843D", border: "2px solid #00205B" }} />
            </div>
          </div>
        </div>

        <div style={{ padding: 24 }}>

        {/* Stats Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Total Patients", value: "47", sub: "12 new today", accent: "#00843D" },
            { label: "Active Beds", value: "124", sub: "of 160 total", accent: "#00843D" },
            { label: "Pending Labs", value: "18", sub: "3 urgent", accent: "#f59e0b" },
            { label: "Revenue", value: "Rs 2.4L", sub: "+8% vs yesterday", accent: "#00843D" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "white", padding: 22, border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                <p style={{ fontSize: 10, color: "#6B7280", margin: 0, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>{stat.label}</p>
                <div style={{ width: 8, height: 8, background: stat.accent }} />
              </div>
              <p style={{ fontSize: 36, fontWeight: 900, color: "#00205B", margin: "0 0 6px", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{stat.value}</p>
              <p style={{ fontSize: 11, color: "#6B7280", margin: 0, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "5fr 3fr", gap: 16 }}>
          {/* Patient Queue */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", background: "#F4F4F2", borderBottom: "1px solid #E5E7EB" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Patient Queue</h3>
              <div style={{ display: "flex", gap: 0, border: "1px solid #E5E7EB" }}>
                {["All", "OPD", "IPD", "ER"].map((f, i) => (
                  <span key={f} style={{ padding: "6px 14px", fontSize: 11, fontWeight: 900, background: i === 0 ? "#00843D" : "white", color: i === 0 ? "white" : "#00205B", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", borderRight: i < 3 ? "1px solid #E5E7EB" : "none" }}>{f}</span>
                ))}
              </div>
            </div>
            <div style={{ padding: "0 24px" }}>
            {[
              { name: "Arun Kumar", id: "P-20458", dept: "General Med", time: "9:30 AM", status: "In Consult", color: "#00205B" },
              { name: "Priya Devi", id: "P-20459", dept: "Obstetrics", time: "9:45 AM", status: "Vitals", color: "#f59e0b" },
              { name: "Mohammed Iqbal", id: "P-20460", dept: "Orthopedics", time: "10:00 AM", status: "Completed", color: "#10b981" },
              { name: "Lakshmi R.", id: "P-20461", dept: "Emergency", time: "10:15 AM", status: "Critical", color: "#00843D" },
              { name: "Suresh P.", id: "P-20462", dept: "Dermatology", time: "10:30 AM", status: "Waiting", color: "#6B7280" },
              { name: "Deepa S.", id: "P-20463", dept: "Pediatrics", time: "10:45 AM", status: "Scheduled", color: "#00205B" },
            ].map((patient) => (
              <div key={patient.id} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E5E7EB" }}>
                <div style={{ width: 38, height: 38, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", marginRight: 12, fontFamily: font }}>
                  {patient.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#00205B" }}>{patient.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{patient.id} - {patient.dept}</div>
                </div>
                <div style={{ fontSize: 12, color: "#6B7280", marginRight: 14, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{patient.time}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, background: patient.color }} />
                  <span style={{ fontSize: 11, color: patient.color, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>{patient.status}</span>
                </div>
              </div>
            ))}
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* AI Assistant */}
            <div style={{ background: "#00205B", padding: 20, borderTop: "3px solid #00843D", color: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ width: 32, height: 32, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
                </div>
                <h4 style={{ fontSize: 13, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>AI Assistant</h4>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", margin: "0 0 14px", lineHeight: 1.5 }}>Say "Hey Trias" to start voice command. Try "Show me today's surgery schedule."</p>
              <div style={{ padding: "10px 14px", background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }} />
                </div>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Listening...</span>
              </div>
            </div>

            {/* Alerts */}
            <div style={{ background: "white", padding: 0, border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <h4 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "14px 20px", background: "#F4F4F2", borderBottom: "1px solid #E5E7EB", textTransform: "uppercase", letterSpacing: "0.06em" }}>Alerts</h4>
              <div style={{ padding: "0 20px" }}>
              {[
                { text: "Critical lab result - Lakshmi R.", time: "2m ago", color: "#00843D" },
                { text: "Bed 12B discharge ready", time: "15m ago", color: "#f59e0b" },
                { text: "Pharmacy stock low: Amoxicillin", time: "1h ago", color: "#f59e0b" },
              ].map((alert, i) => (
                <div key={i} style={{ display: "flex", gap: 10, padding: "12px 0", borderBottom: "1px solid #E5E7EB" }}>
                  <div style={{ width: 4, alignSelf: "stretch", background: alert.color, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, color: "#00205B", fontWeight: 700 }}>{alert.text}</div>
                    <div style={{ fontSize: 10, color: "#6B7280", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>{alert.time}</div>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

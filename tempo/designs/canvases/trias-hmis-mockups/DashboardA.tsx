export function DashboardA() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Sidebar */}
      <div style={{ width: 260, background: "#00205B", borderRight: "1px solid #001138", display: "flex", flexDirection: "column", padding: "20px 0", color: "white" }}>
        <div style={{ padding: "0 20px 24px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ width: 40, height: 40, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18, fontFamily: font }}>T</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.04em", fontFamily: font }}>Trias HMIS</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginTop: 2 }}>Scheffelin Hospital</div>
          </div>
        </div>

        <div style={{ padding: "16px 12px" }}>
          {[
            { label: "Dashboard", active: true },
            { label: "Patients", active: false },
            { label: "Appointments", active: false },
            { label: "Treatment", active: false },
            { label: "Laboratory", active: false },
            { label: "Pharmacy", active: false },
            { label: "Radiology", active: false },
            { label: "Finance", active: false },
            { label: "Stores", active: false },
          ].map((item) => (
            <div key={item.label} style={{ padding: "11px 14px", marginBottom: 2, background: item.active ? "#00843D" : "transparent", color: item.active ? "white" : "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", gap: 10, fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", borderLeft: item.active ? "3px solid white" : "3px solid transparent" }}>
              <div style={{ width: 18, height: 18, background: item.active ? "white" : "rgba(255,255,255,0.3)" }} />
              {item.label}
            </div>
          ))}
        </div>

        <div style={{ marginTop: "auto", padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: "white", fontFamily: font }}>DR</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "white" }}>Dr. Rajesh K.</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, marginTop: 2 }}>Physician</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Top Bar */}
        <div style={{ background: "#00205B", padding: "20px 28px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 6, textTransform: "uppercase" }}>Daily Briefing</div>
            <h1 style={{ fontSize: 30, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Good Morning, Dr. Rajesh</h1>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", margin: "8px 0 0", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Tuesday, April 8, 2026 - Scheffelin Hospital</p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.4)", fontSize: 11, color: "#10b981", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />Online
            </div>
            <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>
            </div>
            <button style={{ padding: "10px 18px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
              Voice Command
            </button>
          </div>
        </div>

        <div style={{ padding: 28 }}>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { label: "Today's Patients", value: "47", change: "+12%", color: "#00205B" },
            { label: "Appointments", value: "23", change: "3 pending", color: "#059669" },
            { label: "Bed Occupancy", value: "78%", change: "124/160", color: "#d97706" },
            { label: "Revenue Today", value: "Rs 2.4L", change: "+8%", color: "#00843D" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "white", borderTop: "3px solid #00843D", padding: 20, border: "1px solid #E5E7EB", borderTopColor: "#00843D", borderTopWidth: 3 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 10, color: "#6B7280", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>{stat.label}</p>
                  <p style={{ fontSize: 36, fontWeight: 900, color: "#00205B", margin: 0, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{stat.value}</p>
                </div>
              </div>
              <p style={{ fontSize: 11, color: stat.color, margin: "12px 0 0", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
          {/* Recent Patients */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Recent Patients</h3>
              <span style={{ fontSize: 11, color: "#00843D", fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>View All</span>
            </div>
            <div style={{ padding: "0 24px" }}>
            {[
              { name: "Arun Kumar", id: "P-20458", type: "OPD", dept: "General Medicine", time: "9:30 AM", status: "In Progress", statusColor: "#00205B" },
              { name: "Priya Devi", id: "P-20459", type: "IPD", dept: "Obstetrics", time: "9:45 AM", status: "Waiting", statusColor: "#d97706" },
              { name: "Mohammed Iqbal", id: "P-20460", type: "OPD", dept: "Orthopedics", time: "10:00 AM", status: "Completed", statusColor: "#059669" },
              { name: "Lakshmi R.", id: "P-20461", type: "ER", dept: "Emergency", time: "10:15 AM", status: "Critical", statusColor: "#00843D" },
              { name: "Suresh P.", id: "P-20462", type: "OPD", dept: "Dermatology", time: "10:30 AM", status: "Scheduled", statusColor: "#6B7280" },
            ].map((patient) => (
              <div key={patient.id} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E5E7EB" }}>
                <div style={{ width: 40, height: 40, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: "white", marginRight: 12, fontFamily: font }}>
                  {patient.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#00205B" }}>{patient.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{patient.id} - {patient.dept}</div>
                </div>
                <div style={{ padding: "4px 10px", fontSize: 10, fontWeight: 900, background: patient.type === "ER" ? "#00843D" : patient.type === "IPD" ? "#00205B" : "#29323C", color: "white", marginRight: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>{patient.type}</div>
                <div style={{ fontSize: 12, color: "#6B7280", marginRight: 16, minWidth: 70, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{patient.time}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, background: patient.statusColor }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: patient.statusColor, textTransform: "uppercase", letterSpacing: "0.08em" }}>{patient.status}</span>
                </div>
              </div>
            ))}
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Quick Actions */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Quick Actions</h3>
              <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[
                  { label: "New Patient", icon: "+", bg: "#00843D" },
                  { label: "Appointment", icon: "Cal", bg: "#00205B" },
                  { label: "Lab Order", icon: "Lab", bg: "#00205B" },
                  { label: "Prescription", icon: "Rx", bg: "#00843D" },
                ].map((action) => (
                  <div key={action.label} style={{ padding: "16px 12px", background: "#F4F4F2", border: "1px solid #E5E7EB", textAlign: "center", cursor: "pointer" }}>
                    <div style={{ width: 40, height: 40, background: action.bg, color: "white", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px", fontSize: 14, fontWeight: 900, fontFamily: font }}>{action.icon}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.08em" }}>{action.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Upcoming Schedule</h3>
              <div style={{ padding: "8px 24px 16px" }}>
              {[
                { time: "11:00 AM", event: "OPD Round", patients: "8 patients" },
                { time: "1:00 PM", event: "Surgery - Ward B", patients: "1 patient" },
                { time: "3:00 PM", event: "Telemedicine", patients: "4 patients" },
              ].map((ev) => (
                <div key={ev.time} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid #E5E7EB" }}>
                  <div style={{ fontSize: 12, fontWeight: 900, color: "#00843D", minWidth: 70, fontVariantNumeric: "tabular-nums" }}>{ev.time}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>{ev.event}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{ev.patients}</div>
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

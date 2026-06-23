export function PatientPortal() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", fontFamily: font, background: "#F4F4F2", display: "flex", flexDirection: "column" }}>
      {/* Top Nav */}
      <div style={{ background: "#00205B", borderBottom: "4px solid #00843D", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18, border: "2px solid white", fontFamily: font }}>T</div>
          <span style={{ fontSize: 18, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: font }}>Trias Health</span>
        </div>
        <div style={{ display: "flex", gap: 0, alignItems: "center" }}>
          {["Home", "Appointments", "Health Records", "Doctors", "Chat"].map((item, i) => (
            <span key={item} style={{ fontSize: 12, fontWeight: 900, color: "white", cursor: "pointer", padding: "10px 16px", textTransform: "uppercase", letterSpacing: "0.1em", borderBottom: i === 0 ? "3px solid #00843D" : "3px solid transparent", marginBottom: -16, opacity: i === 0 ? 1 : 0.7 }}>{item}</span>
          ))}
          <div style={{ width: 38, height: 38, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: "white", marginLeft: 16, fontFamily: font }}>AK</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflow: "auto", padding: 28, maxWidth: 1100, margin: "0 auto", width: "100%" }}>
        {/* Welcome */}
        <div style={{ background: "#00205B", padding: "32px 36px", marginBottom: 24, color: "white", display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", overflow: "hidden", borderTop: "4px solid #00843D" }}>
          <div style={{ position: "absolute", top: 20, right: 20, fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", textTransform: "uppercase" }}>My Dashboard</div>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Welcome, Arun</h1>
            <div style={{ width: 56, height: 4, background: "#00843D", margin: "12px 0 14px" }} />
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", margin: "0 0 20px", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Your next appointment is tomorrow at 10:30 AM</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ padding: "12px 22px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Book Appointment</button>
              <button style={{ padding: "12px 22px", background: "transparent", color: "white", border: "1.5px solid white", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>View Records</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <div style={{ textAlign: "center", background: "rgba(255,255,255,0.08)", padding: "20px 28px", borderTop: "3px solid #00843D" }}>
              <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1 }}>12</div>
              <div style={{ fontSize: 10, marginTop: 8, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>Total Visits</div>
            </div>
            <div style={{ textAlign: "center", background: "rgba(255,255,255,0.08)", padding: "20px 28px", borderTop: "3px solid #00843D" }}>
              <div style={{ fontSize: 36, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1 }}>3</div>
              <div style={{ fontSize: 10, marginTop: 8, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>Active Rx</div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { label: "Book Appointment", icon: "Cal", desc: "Schedule a visit" },
            { label: "Find a Doctor", icon: "Dr", desc: "Search specialists" },
            { label: "Health Records", icon: "File", desc: "View your history" },
            { label: "Telemedicine", icon: "Video", desc: "Video consultation" },
          ].map((action) => (
            <div key={action.label} style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", padding: 20, cursor: "pointer" }}>
              <div style={{ width: 44, height: 44, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", marginBottom: 14, fontFamily: font }}>{action.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 900, color: "#00205B", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.04em" }}>{action.label}</div>
              <div style={{ fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{action.desc}</div>
            </div>
          ))}
        </div>

        {/* Two Column */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          {/* Upcoming Appointments */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Upcoming Appointments</h3>
            <div style={{ padding: 16 }}>
            {[
              { doctor: "Dr. Rajesh Kumar", dept: "General Medicine", date: "Apr 9, 2026", time: "10:30 AM", type: "Follow-up" },
              { doctor: "Dr. Kamala Devi", dept: "Obstetrics", date: "Apr 15, 2026", time: "2:00 PM", type: "Check-up" },
            ].map((appt) => (
              <div key={appt.date + appt.time} style={{ padding: 16, background: "#F4F4F2", borderLeft: "3px solid #00843D", marginBottom: 10, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 48, height: 48, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "white", flexShrink: 0, fontFamily: font }}>{appt.doctor.split(" ").slice(1).map((n) => n[0]).join("")}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{appt.doctor}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{appt.dept} - {appt.type}</div>
                  <div style={{ fontSize: 12, color: "#00843D", fontWeight: 900, marginTop: 4, fontVariantNumeric: "tabular-nums" }}>{appt.date} at {appt.time}</div>
                </div>
                <button style={{ padding: "8px 14px", background: "#00205B", color: "white", border: "none", fontSize: 11, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Details</button>
              </div>
            ))}
            </div>
          </div>

          {/* Recent Records */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Recent Health Records</h3>
            <div style={{ padding: "0 24px" }}>
            {[
              { title: "Blood Test Results", date: "Apr 5, 2026", type: "Laboratory", icon: "Lab" },
              { title: "Prescription - Metformin", date: "Apr 3, 2026", type: "Pharmacy", icon: "Rx" },
              { title: "OPD Visit Summary", date: "Apr 1, 2026", type: "Visit", icon: "Doc" },
              { title: "X-Ray Report - Chest", date: "Mar 28, 2026", type: "Radiology", icon: "Scan" },
            ].map((record) => (
              <div key={record.title} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E5E7EB", gap: 12 }}>
                <div style={{ width: 38, height: 38, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 900, color: "white", fontFamily: font }}>{record.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#00205B" }}>{record.title}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600, marginTop: 2 }}>{record.type} - {record.date}</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00843D" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

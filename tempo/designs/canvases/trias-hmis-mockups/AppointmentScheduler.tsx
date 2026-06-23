export function AppointmentScheduler() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 2 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 2 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 2 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Header */}
        <div style={{ background: "#00205B", padding: "20px 24px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Schedule</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Appointments</h1>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "6px 0 0", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Tuesday, April 8, 2026</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <div style={{ display: "flex", gap: 0, border: "1.5px solid rgba(255,255,255,0.3)" }}>
              {["Day", "Week", "Month"].map((v, i) => (
                <span key={v} style={{ padding: "8px 16px", fontSize: 12, fontWeight: 900, background: i === 0 ? "#00843D" : "transparent", color: "white", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", borderRight: i < 2 ? "1.5px solid rgba(255,255,255,0.3)" : "none" }}>{v}</span>
              ))}
            </div>
            <button style={{ padding: "8px 18px", background: "white", color: "#00205B", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>+ New Appointment</button>
          </div>
        </div>

        <div style={{ padding: 24 }}>

        {/* Filter Bar */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {["All Departments", "General Medicine", "Obstetrics", "Orthopedics", "Pediatrics", "Dermatology"].map((f, i) => (
            <span key={f} style={{ padding: "8px 14px", fontSize: 11, fontWeight: 900, background: i === 0 ? "#00843D" : "white", color: i === 0 ? "white" : "#00205B", border: "1px solid #E5E7EB", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em" }}>{f}</span>
          ))}
        </div>

        {/* Calendar Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 0, background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", overflow: "hidden" }}>
          {/* Time Column + Slots */}
          {["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"].map((time, i) => (
            <div key={time} style={{ display: "contents" }}>
              <div style={{ padding: "20px 12px", borderBottom: "1px solid #E5E7EB", borderRight: "1px solid #E5E7EB", fontSize: 11, color: "#00205B", textAlign: "right", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, background: "#F4F4F2", fontVariantNumeric: "tabular-nums" }}>{time}</div>
              <div style={{ padding: "8px 12px", borderBottom: "1px solid #E5E7EB", minHeight: 60, position: "relative", display: "flex", gap: 8, flexWrap: "wrap", alignContent: "start" }}>
                {i === 0 && (
                  <>
                    <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #00205B", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#00205B", fontSize: 12 }}>
                      <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Arun Kumar</div>
                      <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>General Med - Dr. Rajesh</div>
                    </div>
                    <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #d97706", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#d97706", fontSize: 12 }}>
                      <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Priya Devi</div>
                      <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>Obstetrics - Dr. Kamala</div>
                    </div>
                  </>
                )}
                {i === 1 && (
                  <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #059669", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#059669", fontSize: 12 }}>
                    <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Mohammed Iqbal</div>
                    <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>Orthopedics - Dr. Rani</div>
                  </div>
                )}
                {i === 2 && (
                  <>
                    <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #00843D", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#00843D", fontSize: 12 }}>
                      <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Deepa S. (Follow-up)</div>
                      <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>Pediatrics - Dr. Asha</div>
                    </div>
                    <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #00205B", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#00205B", fontSize: 12 }}>
                      <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Suresh P.</div>
                      <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>Dermatology - Dr. Rajesh</div>
                    </div>
                  </>
                )}
                {i === 4 && (
                  <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #00843D", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#00843D", fontSize: 12 }}>
                    <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Surgery - Ward B</div>
                    <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>Dr. Rajesh - Bed 12B</div>
                  </div>
                )}
                {i === 6 && (
                  <>
                    <div style={{ padding: "6px 10px", background: "white", borderLeft: "3px solid #10b981", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: "#10b981", fontSize: 12 }}>
                      <div style={{ fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.04em" }}>Telemedicine Block</div>
                      <div style={{ color: "#6B7280", marginTop: 2, fontSize: 11 }}>4 patients - Remote</div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </div>
  );
}

export function PatientPortalMobile() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", fontFamily: font, background: "#F4F4F2", display: "flex", justifyContent: "center", alignItems: "center", padding: 20 }}>
      {/* Phone Frame */}
      <div style={{ width: 375, height: "100%", maxHeight: 812, background: "white", borderRadius: 40, border: "8px solid #00205B", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" }}>
        {/* Status Bar */}
        <div style={{ padding: "12px 24px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 900, color: "#00205B", fontVariantNumeric: "tabular-nums" }}>9:41</span>
          <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
            <div style={{ width: 16, height: 10, borderRadius: 2, border: "1px solid #00205B" }} />
          </div>
        </div>

        {/* Notch */}
        <div style={{ width: 130, height: 28, background: "#00205B", borderRadius: "0 0 20px 20px", margin: "-8px auto 0" }} />

        {/* Header */}
        <div style={{ padding: "20px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#00205B", borderBottom: "3px solid #00843D", color: "white" }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>My Health</div>
            <h2 style={{ fontSize: 24, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Hi, Arun</h2>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "6px 0 0", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>How are you feeling today?</p>
          </div>
          <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "white", fontFamily: font }}>AK</div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "16px 20px 20px" }}>
          {/* Next Appointment Card */}
          <div style={{ background: "#00205B", padding: 20, marginBottom: 20, color: "white", borderTop: "3px solid #00843D" }}>
            <div style={{ fontSize: 10, color: "#00843D", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.18em", fontWeight: 900 }}>Next Appointment</div>
            <div style={{ fontSize: 18, fontWeight: 900, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.02em" }}>Dr. Rajesh Kumar</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 14, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>General Medicine</div>
            <div style={{ display: "flex", gap: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 24, height: 24, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>&#128197;</div>
                <span style={{ fontSize: 13, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>Apr 9</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 24, height: 24, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>&#9200;</div>
                <span style={{ fontSize: 13, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>10:30 AM</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 24 }}>
            {[
              { label: "Book", icon: "+" },
              { label: "Records", icon: "F" },
              { label: "Doctors", icon: "D" },
              { label: "Chat", icon: "M" },
            ].map((a, i) => (
              <div key={a.label} style={{ textAlign: "center" }}>
                <div style={{ width: 52, height: 52, background: i === 0 ? "#00843D" : "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "white", margin: "0 auto 6px", fontFamily: font }}>{a.icon}</div>
                <div style={{ fontSize: 10, color: "#00205B", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>{a.label}</div>
              </div>
            ))}
          </div>

          {/* Medications */}
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 6, textTransform: "uppercase" }}>Daily</div>
          <h3 style={{ fontSize: 18, fontWeight: 900, color: "#00205B", margin: "0 0 12px", textTransform: "uppercase", letterSpacing: "0.02em" }}>Active Medications</h3>
          {[
            { name: "Metformin 500mg", dose: "Twice daily, after meals", time: "Next: 1:00 PM" },
            { name: "Paracetamol 650mg", dose: "Thrice daily, as needed", time: "Next: 2:00 PM" },
          ].map((med) => (
            <div key={med.name} style={{ padding: 14, background: "white", border: "1px solid #E5E7EB", borderLeft: "3px solid #00843D", marginBottom: 8, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, background: "#F4F4F2", border: "1px solid #E5E7EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>&#128138;</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{med.name}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{med.dose}</div>
                <div style={{ fontSize: 11, color: "#00843D", fontWeight: 900, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.08em" }}>{med.time}</div>
              </div>
            </div>
          ))}

          {/* Health Summary */}
          <h3 style={{ fontSize: 18, fontWeight: 900, color: "#00205B", margin: "20px 0 12px", textTransform: "uppercase", letterSpacing: "0.02em" }}>Health Summary</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Blood Sugar", value: "142", unit: "mg/dL", trend: "down", color: "#059669" },
              { label: "Blood Pressure", value: "130/85", unit: "mmHg", trend: "stable", color: "#d97706" },
              { label: "Weight", value: "72", unit: "kg", trend: "stable", color: "#00205B" },
              { label: "HbA1c", value: "7.2", unit: "%", trend: "down", color: "#059669" },
            ].map((h) => (
              <div key={h.label} style={{ padding: 14, background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>{h.label}</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#00205B", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{h.value}</div>
                <div style={{ fontSize: 10, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{h.unit}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Nav */}
        <div style={{ padding: "10px 20px 28px", background: "#00205B", borderTop: "3px solid #00843D", display: "flex", justifyContent: "space-around" }}>
          {["Home", "Appts", "Records", "Chat", "Profile"].map((tab, i) => (
            <div key={tab} style={{ textAlign: "center" }}>
              <div style={{ width: 22, height: 22, background: i === 0 ? "#00843D" : "rgba(255,255,255,0.3)", margin: "0 auto 4px" }} />
              <div style={{ fontSize: 9, color: "white", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", opacity: i === 0 ? 1 : 0.6 }}>{tab}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

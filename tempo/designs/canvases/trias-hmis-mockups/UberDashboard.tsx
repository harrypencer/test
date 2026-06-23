export function UberDashboard() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", fontFamily: font, background: "#F4F4F2", color: "#00205B" }}>
      {/* MLB-style top nav */}
      <div style={{ background: "#00205B", borderBottom: "4px solid #00843D", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18, border: "2px solid white", fontFamily: font }}>T</div>
            <span style={{ fontSize: 18, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: font }}>Trias</span>
          </div>
          <div style={{ display: "flex", height: "100%", alignItems: "stretch" }}>
            {["Home", "Patients", "Schedule", "Clinical", "Lab", "Rx", "Imaging", "Finance", "Beds"].map((item, i) => (
              <div key={item} style={{ padding: "0 16px", display: "flex", alignItems: "center", fontSize: 12, fontWeight: 900, color: "white", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", borderBottom: i === 0 ? "4px solid #00843D" : "4px solid transparent", marginBottom: -4, opacity: i === 0 ? 1 : 0.7 }}>
                {item}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ padding: "10px 18px", background: "#00843D", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
            <span style={{ fontSize: 12, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>Voice</span>
          </div>
          <div style={{ width: 40, height: 40, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/></svg>
            <div style={{ position: "absolute", top: 8, right: 10, width: 8, height: 8, borderRadius: "50%", background: "#00843D" }} />
          </div>
          <div style={{ width: 38, height: 38, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: "white", fontFamily: font }}>DR</div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Hero */}
        <div style={{ background: "#00205B", padding: "32px 28px", color: "white", position: "relative" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", color: "#00843D", marginBottom: 8, textTransform: "uppercase" }}>Daily Briefing</div>
          <h1 style={{ fontSize: 44, fontWeight: 900, margin: 0, letterSpacing: "0.02em", textTransform: "uppercase", lineHeight: 0.95 }}>Good morning</h1>
          <div style={{ width: 60, height: 4, background: "#00843D", margin: "16px 0" }} />
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", margin: 0, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Dr. Rajesh Kumar - Scheffelin Hospital</p>
        </div>

        <div style={{ padding: "24px 28px" }}>

        {/* Stats - MLB hero card grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 28 }}>
          {[
            { label: "Patients today", value: "47", icon: "+" },
            { label: "Appointments", value: "23", icon: "Cal" },
            { label: "Beds", value: "78%", icon: "Bed" },
            { label: "Revenue", value: "Rs 2.4L", icon: "Rs" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", padding: "20px 22px", cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", fontFamily: font }}>{stat.icon}</div>
              </div>
              <div style={{ fontSize: 38, fontWeight: 900, letterSpacing: "-0.02em", color: "#00205B", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{stat.value}</div>
              <div style={{ fontSize: 11, color: "#6B7280", marginTop: 8, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Two columns */}
        <div style={{ display: "grid", gridTemplateColumns: "5fr 3fr", gap: 16 }}>
          {/* Patient queue */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", background: "#F4F4F2", borderBottom: "1px solid #E5E7EB" }}>
              <h2 style={{ fontSize: 14, fontWeight: 900, margin: 0, textTransform: "uppercase", letterSpacing: "0.06em", color: "#00205B" }}>Patient queue</h2>
              <span style={{ fontSize: 11, color: "#00843D", fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>See all</span>
            </div>
            <div style={{ padding: "0 24px" }}>
            {[
              { name: "Arun Kumar", meta: "OPD - General Medicine", time: "9:30 AM", status: "In consult", dot: "#00205B" },
              { name: "Priya Devi", meta: "IPD - Obstetrics", time: "9:45 AM", status: "Vitals", dot: "#f59e0b" },
              { name: "Mohammed Iqbal", meta: "OPD - Orthopedics", time: "10:00 AM", status: "Done", dot: "#10b981" },
              { name: "Lakshmi R.", meta: "ER - Emergency", time: "10:15 AM", status: "Critical", dot: "#00843D" },
              { name: "Suresh P.", meta: "OPD - Dermatology", time: "10:30 AM", status: "Waiting", dot: "#6B7280" },
              { name: "Deepa S.", meta: "OPD - Pediatrics", time: "10:45 AM", status: "Scheduled", dot: "#00205B" },
            ].map((p) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E5E7EB", cursor: "pointer" }}>
                <div style={{ width: 44, height: 44, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 900, color: "white", marginRight: 14, flexShrink: 0, fontFamily: font }}>
                  {p.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{p.meta}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{p.time}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end", marginTop: 4 }}>
                    <div style={{ width: 8, height: 8, background: p.dot }} />
                    <span style={{ fontSize: 11, color: p.dot, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>{p.status}</span>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>

          {/* Right side */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Quick actions */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, margin: 0, padding: "16px 20px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em", color: "#00205B" }}>Quick actions</h3>
              <div style={{ padding: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  { label: "New patient", bg: "#00843D" },
                  { label: "Appointment", bg: "#00205B" },
                  { label: "Lab order", bg: "#00205B" },
                  { label: "Prescription", bg: "#00843D" },
                ].map((a) => (
                  <div key={a.label} style={{ padding: "16px 14px", background: a.bg, cursor: "pointer", fontSize: 12, fontWeight: 900, color: "white", textAlign: "center", textTransform: "uppercase", letterSpacing: "0.1em" }}>{a.label}</div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", flex: 1 }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, margin: 0, padding: "16px 20px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em", color: "#00205B" }}>Alerts</h3>
              <div style={{ padding: "0 20px" }}>
              {[
                { text: "Critical lab result - Lakshmi R.", time: "2m", color: "#00843D" },
                { text: "Bed 12B discharge ready", time: "15m", color: "#f59e0b" },
                { text: "Low stock: Amoxicillin", time: "1h", color: "#f59e0b" },
                { text: "Telemedicine in 30 min", time: "30m", color: "#00205B" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: i < 3 ? "1px solid #E5E7EB" : "none" }}>
                  <div style={{ width: 4, alignSelf: "stretch", background: a.color, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#00205B" }}>{a.text}</div>
                    <div style={{ fontSize: 10, color: "#6B7280", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>{a.time} ago</div>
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

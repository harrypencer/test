export function UberPatientPortal() {
  return (
    <div style={{ width: "100%", height: "100%", fontFamily: "'UberMove', 'Inter', -apple-system, sans-serif", background: "#000", color: "white", display: "flex", justifyContent: "center", alignItems: "center", padding: 20 }}>
      {/* Phone frame */}
      <div style={{ width: 390, height: "100%", maxHeight: 844, background: "#000", borderRadius: 44, border: "6px solid #333", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        {/* Status bar */}
        <div style={{ padding: "14px 28px 6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 15, fontWeight: 600 }}>9:41</span>
          <div style={{ display: "flex", gap: 4 }}>
            <div style={{ width: 18, height: 10, borderRadius: 2, border: "1.5px solid white" }} />
          </div>
        </div>

        {/* Notch */}
        <div style={{ width: 126, height: 34, background: "#000", borderRadius: "0 0 20px 20px", margin: "-10px auto 0", border: "4px solid #333", borderTop: "none" }} />

        {/* Header */}
        <div style={{ padding: "20px 24px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 700, margin: 0, letterSpacing: "-0.5px" }}>Hi Arun</h2>
            <p style={{ fontSize: 14, color: "#666", margin: "4px 0 0" }}>How are you feeling?</p>
          </div>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 600, color: "#999" }}>AK</div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "0 24px 20px" }}>
          {/* Next appointment - Uber ride card style */}
          <div style={{ background: "#1a1a1a", borderRadius: 16, padding: 20, marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 14 }}>
              <div style={{ fontSize: 11, color: "#666", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>Next appointment</div>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#276EF1" }} />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Dr. Rajesh Kumar</div>
            <div style={{ fontSize: 14, color: "#666", marginBottom: 16 }}>General Medicine</div>
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1, background: "#222", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "#666" }}>Date</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>Apr 9</div>
              </div>
              <div style={{ flex: 1, background: "#222", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "#666" }}>Time</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>10:30 AM</div>
              </div>
              <div style={{ flex: 1, background: "#222", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 12, color: "#666" }}>Type</div>
                <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2 }}>Follow-up</div>
              </div>
            </div>
          </div>

          {/* Quick actions - Uber grid style */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 24 }}>
            {[
              { label: "Book", bg: "#276EF1" },
              { label: "Records", bg: "#05944F" },
              { label: "Doctors", bg: "#7356BF" },
              { label: "Chat", bg: "#F6AE2D" },
            ].map((a) => (
              <div key={a.label} style={{ textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: a.bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px", fontSize: 14, fontWeight: 700 }}>{a.label[0]}</div>
                <div style={{ fontSize: 12, color: "#666", fontWeight: 500 }}>{a.label}</div>
              </div>
            ))}
          </div>

          {/* Medications */}
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: "0 0 12px" }}>Medications</h3>
          {[
            { name: "Metformin 500mg", dose: "Twice daily, after meals", next: "1:00 PM" },
            { name: "Paracetamol 650mg", dose: "Three times daily", next: "2:00 PM" },
          ].map((med) => (
            <div key={med.name} style={{ background: "#1a1a1a", borderRadius: 14, padding: 16, marginBottom: 8, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "#222", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>&#128138;</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 600 }}>{med.name}</div>
                <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>{med.dose}</div>
              </div>
              <div style={{ fontSize: 12, color: "#276EF1", fontWeight: 600 }}>{med.next}</div>
            </div>
          ))}

          {/* Health metrics */}
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: "20px 0 12px" }}>Health</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {[
              { label: "Blood sugar", value: "142", unit: "mg/dL", color: "#05944F" },
              { label: "Blood pressure", value: "130/85", unit: "mmHg", color: "#F6AE2D" },
              { label: "Weight", value: "72", unit: "kg", color: "white" },
              { label: "HbA1c", value: "7.2", unit: "%", color: "#05944F" },
            ].map((h) => (
              <div key={h.label} style={{ background: "#1a1a1a", borderRadius: 14, padding: 16 }}>
                <div style={{ fontSize: 12, color: "#555" }}>{h.label}</div>
                <div style={{ fontSize: 26, fontWeight: 700, color: h.color, marginTop: 4 }}>{h.value}</div>
                <div style={{ fontSize: 11, color: "#444" }}>{h.unit}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom nav - Uber style */}
        <div style={{ padding: "12px 28px 32px", background: "#000", borderTop: "1px solid #222", display: "flex", justifyContent: "space-around" }}>
          {["Home", "Appts", "Records", "Chat", "Profile"].map((tab, i) => (
            <div key={tab} style={{ textAlign: "center" }}>
              <div style={{ width: 22, height: 22, borderRadius: 6, background: i === 0 ? "white" : "#333", margin: "0 auto 4px" }} />
              <div style={{ fontSize: 10, color: i === 0 ? "white" : "#555", fontWeight: i === 0 ? 600 : 400 }}>{tab}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

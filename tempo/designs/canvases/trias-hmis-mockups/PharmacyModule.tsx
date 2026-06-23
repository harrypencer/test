export function PharmacyModule() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 5 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 5 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 5 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: "#00205B", padding: "20px 24px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Dispensary</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Pharmacy</h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "8px 16px", background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Returns</button>
            <button style={{ padding: "8px 16px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Dispense</button>
          </div>
        </div>

        <div style={{ padding: 24 }}>

        {/* Prescription Queue + Dispensing */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Queue */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Prescription Queue</h3>
              <span style={{ padding: "5px 12px", fontSize: 10, fontWeight: 900, background: "#d97706", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>14 Pending</span>
            </div>
            <div style={{ padding: 20 }}>
            {[
              { patient: "Arun Kumar", id: "RX-8901", items: "3 items", doctor: "Dr. Rajesh", time: "10:15 AM", priority: "urgent" },
              { patient: "Priya Devi", id: "RX-8900", items: "5 items", doctor: "Dr. Kamala", time: "10:05 AM", priority: "normal" },
              { patient: "Lakshmi R.", id: "RX-8899", items: "2 items", doctor: "Dr. Asha", time: "9:55 AM", priority: "stat" },
              { patient: "Suresh P.", id: "RX-8898", items: "1 item", doctor: "Dr. Rajesh", time: "9:45 AM", priority: "normal" },
              { patient: "Deepa S.", id: "RX-8897", items: "4 items", doctor: "Dr. Rani", time: "9:30 AM", priority: "normal" },
            ].map((rx) => (
              <div key={rx.id} style={{ padding: "12px 14px", background: "white", marginBottom: 8, display: "flex", alignItems: "center", gap: 12, cursor: "pointer", borderLeft: rx.priority === "stat" ? "3px solid #00843D" : rx.priority === "urgent" ? "3px solid #d97706" : "3px solid #00205B", border: "1px solid #E5E7EB", borderLeftWidth: 3, borderLeftColor: rx.priority === "stat" ? "#00843D" : rx.priority === "urgent" ? "#d97706" : "#00205B" }}>
                <div style={{ width: 38, height: 38, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, color: "white", fontFamily: font }}>
                  {rx.patient.split(" ").map((n) => n[0]).join("")}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{rx.patient}</span>
                    {rx.priority === "stat" && <span style={{ padding: "2px 6px", fontSize: 9, fontWeight: 900, background: "#00843D", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>STAT</span>}
                  </div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{rx.id} - {rx.items} - {rx.doctor}</div>
                </div>
                <span style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{rx.time}</span>
              </div>
            ))}
            </div>
          </div>

          {/* Active Dispensing */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Dispensing: Arun Kumar (RX-8901)</h3>
            <div style={{ padding: 20 }}>
            <div style={{ padding: 12, background: "#00843D", marginBottom: 16, fontSize: 12, color: "white", display: "flex", alignItems: "center", gap: 8, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              <span style={{ fontSize: 14 }}>&#9888;</span> Allergy Alert: Penicillin
            </div>
            {[
              { drug: "Metformin 500mg", qty: "60 tabs", freq: "1-0-1", stock: "In Stock", stockColor: "#059669" },
              { drug: "Paracetamol 650mg", qty: "15 tabs", freq: "1-1-1", stock: "In Stock", stockColor: "#059669" },
              { drug: "Ceftriaxone 1g Inj", qty: "3 vials", freq: "IV OD", stock: "Low Stock", stockColor: "#d97706" },
            ].map((item) => (
              <div key={item.drug} style={{ padding: "14px 16px", border: "1px solid #E5E7EB", borderLeft: "3px solid #00205B", marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{item.drug}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Qty: {item.qty} | Freq: {item.freq}</div>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 900, color: "white", padding: "4px 10px", background: item.stockColor, textTransform: "uppercase", letterSpacing: "0.1em" }}>{item.stock}</span>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button style={{ flex: 1, padding: "12px 0", background: "white", color: "#00205B", border: "1.5px solid #00205B", fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font, cursor: "pointer" }}>Hold</button>
              <button style={{ flex: 2, padding: "12px 0", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font, cursor: "pointer" }}>Dispense All</button>
            </div>
            </div>
          </div>
        </div>

        {/* Stock Alerts */}
        <div style={{ marginTop: 16, background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
          <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "14px 20px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Stock Alerts</h3>
          <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {[
              { drug: "Amoxicillin 500mg", stock: "12 units", level: "Critical" },
              { drug: "Insulin Glargine", stock: "8 vials", level: "Low" },
              { drug: "Azithromycin 250mg", stock: "25 tabs", level: "Low" },
              { drug: "Diclofenac Gel", stock: "3 tubes", level: "Critical" },
            ].map((alert) => (
              <div key={alert.drug} style={{ padding: 14, background: alert.level === "Critical" ? "#fef2f2" : "#fffbeb", borderLeft: `4px solid ${alert.level === "Critical" ? "#00843D" : "#d97706"}` }}>
                <div style={{ fontSize: 13, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{alert.drug}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{alert.stock}</div>
                <span style={{ display: "inline-block", marginTop: 8, padding: "3px 10px", fontSize: 9, fontWeight: 900, background: alert.level === "Critical" ? "#00843D" : "#d97706", color: "white", textTransform: "uppercase", letterSpacing: "0.12em" }}>{alert.level}</span>
              </div>
            ))}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

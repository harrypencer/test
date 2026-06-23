export function ClinicalVisit() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 3 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 3 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 3 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Patient Header Bar */}
        <div style={{ background: "#00205B", borderBottom: "4px solid #00843D", padding: "16px 24px", display: "flex", alignItems: "center", gap: 16, color: "white" }}>
          <div style={{ width: 48, height: 48, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "white", fontFamily: font }}>AK</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.02em" }}>Arun Kumar</span>
              <span style={{ padding: "3px 10px", fontSize: 10, fontWeight: 900, background: "white", color: "#00205B", textTransform: "uppercase", letterSpacing: "0.1em" }}>P-20458</span>
              <span style={{ padding: "3px 10px", fontSize: 10, fontWeight: 900, background: "#00843D", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>OPD</span>
            </div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>M, 41 yrs - Blood: B+ - Phone: +91 98765 43210</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ padding: "6px 12px", fontSize: 10, fontWeight: 900, background: "#f59e0b", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>Allergy: Penicillin</div>
            <div style={{ padding: "6px 12px", fontSize: 10, fontWeight: 900, background: "#00843D", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>Diabetes Type II</div>
          </div>
          <button style={{ padding: "8px 16px", background: "white", color: "#00205B", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
            Scribe
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{ background: "white", borderBottom: "1px solid #E5E7EB", padding: "0 24px", display: "flex", gap: 0, position: "sticky", top: 0, zIndex: 10 }}>
          {["Summary", "Vitals", "Diagnosis", "Prescriptions", "Lab Orders", "Notes", "History"].map((tab, i) => (
            <div key={tab} style={{ padding: "14px 18px", fontSize: 12, fontWeight: 900, color: i === 0 ? "#00205B" : "#6B7280", borderBottom: i === 0 ? "3px solid #00843D" : "3px solid transparent", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>{tab}</div>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Vitals Card */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Current Vitals</h3>
              <span style={{ fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Recorded: 9:35 AM</span>
            </div>
            <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[
                { label: "BP", value: "130/85", unit: "mmHg", status: "warning" },
                { label: "Heart Rate", value: "78", unit: "bpm", status: "normal" },
                { label: "SpO2", value: "98", unit: "%", status: "normal" },
                { label: "Temperature", value: "99.2", unit: "F", status: "warning" },
                { label: "Resp Rate", value: "16", unit: "/min", status: "normal" },
                { label: "Blood Sugar", value: "186", unit: "mg/dL", status: "high" },
              ].map((vital) => (
                <div key={vital.label} style={{ padding: 14, background: vital.status === "high" ? "#fef2f2" : vital.status === "warning" ? "#fffbeb" : "#f0fdf4", textAlign: "center", borderTop: `3px solid ${vital.status === "high" ? "#00843D" : vital.status === "warning" ? "#d97706" : "#059669"}` }}>
                  <div style={{ fontSize: 10, color: "#00205B", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>{vital.label}</div>
                  <div style={{ fontSize: 26, fontWeight: 900, color: vital.status === "high" ? "#00843D" : vital.status === "warning" ? "#d97706" : "#059669", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{vital.value}</div>
                  <div style={{ fontSize: 10, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{vital.unit}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Chief Complaint */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Chief Complaint</h3>
            <div style={{ padding: 24 }}>
            <div style={{ padding: 16, background: "#F4F4F2", borderLeft: "4px solid #00843D", marginBottom: 16 }}>
              <p style={{ fontSize: 14, color: "#00205B", margin: 0, lineHeight: 1.6 }}>Patient presents with persistent fever for 3 days, accompanied by body aches and general malaise. Reports increased blood sugar levels despite regular medication.</p>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Fever", "Body Aches", "Hyperglycemia", "Malaise"].map((tag) => (
                <span key={tag} style={{ padding: "5px 12px", fontSize: 10, fontWeight: 900, background: "#00205B", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>{tag}</span>
              ))}
            </div>
            <div style={{ marginTop: 16, padding: 14, background: "#fffbeb", borderLeft: "4px solid #d97706", display: "flex", gap: 10, alignItems: "start" }}>
              <span style={{ fontSize: 14 }}>&#9888;</span>
              <div>
                <div style={{ fontSize: 11, fontWeight: 900, color: "#92400e", textTransform: "uppercase", letterSpacing: "0.1em" }}>AI Insight</div>
                <div style={{ fontSize: 12, color: "#a16207", lineHeight: 1.5, marginTop: 4 }}>Elevated blood sugar (186 mg/dL) with fever may indicate infection-related hyperglycemia. Consider adjusting insulin dosage and ordering HbA1c.</div>
              </div>
            </div>
            </div>
          </div>

          {/* Prescriptions */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Active Prescriptions</h3>
              <button style={{ padding: "6px 14px", background: "#00843D", color: "white", border: "none", fontSize: 11, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>+ Add</button>
            </div>
            <div style={{ padding: 20 }}>
            {[
              { drug: "Metformin 500mg", dose: "1 tab twice daily", duration: "Ongoing", status: "active" },
              { drug: "Paracetamol 650mg", dose: "1 tab thrice daily", duration: "5 days", status: "new" },
              { drug: "Ceftriaxone 1g", dose: "IV once daily", duration: "3 days", status: "new" },
            ].map((rx) => (
              <div key={rx.drug} style={{ padding: "12px 14px", background: "#F4F4F2", borderLeft: "3px solid #00205B", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{rx.drug}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{rx.dose} - {rx.duration}</div>
                </div>
                <span style={{ padding: "4px 10px", fontSize: 10, fontWeight: 900, background: rx.status === "new" ? "#00843D" : "#29323C", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>{rx.status}</span>
              </div>
            ))}
            </div>
          </div>

          {/* Lab Orders */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Lab Orders</h3>
              <button style={{ padding: "6px 14px", background: "#00205B", color: "white", border: "none", fontSize: 11, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>+ Order</button>
            </div>
            <div style={{ padding: "0 24px" }}>
            {[
              { test: "Complete Blood Count (CBC)", status: "Results Ready", color: "#059669" },
              { test: "HbA1c", status: "Sample Collected", color: "#d97706" },
              { test: "Blood Culture", status: "Pending", color: "#6B7280" },
              { test: "Urine Routine", status: "Results Ready", color: "#059669" },
            ].map((lab) => (
              <div key={lab.test} style={{ padding: "12px 0", borderBottom: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#00205B", fontWeight: 700 }}>{lab.test}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 8, height: 8, background: lab.color }} />
                  <span style={{ fontSize: 11, color: lab.color, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>{lab.status}</span>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function UberClinical() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2", color: "#00205B" }}>
      {/* Mini sidebar */}
      <div style={{ width: 64, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 0", gap: 2, borderRight: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width: 40, height: 40, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18, marginBottom: 24, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 44, height: 44, background: i === 3 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 3 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 16, height: 16, background: i === 3 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Patient bar - hero */}
        <div style={{ background: "#00205B", borderBottom: "4px solid #00843D", padding: "20px 28px", display: "flex", alignItems: "center", gap: 18, color: "white" }}>
          <div style={{ width: 56, height: 56, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 900, color: "white", border: "2px solid white", fontFamily: font }}>AK</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Patient Profile</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 24, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Arun Kumar</span>
              <span style={{ padding: "3px 10px", fontSize: 10, fontWeight: 900, background: "white", color: "#00205B", textTransform: "uppercase", letterSpacing: "0.1em" }}>P-20458</span>
              <span style={{ padding: "3px 10px", fontSize: 10, fontWeight: 900, background: "#00843D", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>OPD</span>
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Male, 41 yrs - B+ - Diabetes Type II</div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ padding: "8px 14px", background: "#00843D", fontSize: 11, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em" }}>Allergy: Penicillin</div>
            <div style={{ padding: "10px 18px", background: "white", color: "#00205B", fontSize: 12, fontWeight: 900, display: "flex", alignItems: "center", gap: 6, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
              Scribe
            </div>
          </div>
        </div>

        {/* Tabs - sticky */}
        <div style={{ background: "white", padding: "0 28px", display: "flex", gap: 0, borderBottom: "1px solid #E5E7EB", position: "sticky", top: 0, zIndex: 10 }}>
          {["Summary", "Vitals", "Diagnosis", "Prescriptions", "Lab", "Notes", "History"].map((tab, i) => (
            <div key={tab} style={{ padding: "14px 20px", fontSize: 12, fontWeight: 900, color: i === 0 ? "#00205B" : "#6B7280", borderBottom: i === 0 ? "3px solid #00843D" : "3px solid transparent", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>{tab}</div>
          ))}
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflow: "auto", padding: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Vitals - hero card */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, margin: 0, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em" }}>Vitals</h3>
              <span style={{ fontSize: 11, color: "#6B7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", fontVariantNumeric: "tabular-nums" }}>9:35 AM</span>
            </div>
            <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[
                { label: "BP", value: "130/85", unit: "mmHg", color: "#d97706" },
                { label: "Heart rate", value: "78", unit: "bpm", color: "#10b981" },
                { label: "SpO2", value: "98", unit: "%", color: "#10b981" },
                { label: "Temp", value: "99.2", unit: "F", color: "#d97706" },
                { label: "Resp", value: "16", unit: "/min", color: "#10b981" },
                { label: "Sugar", value: "186", unit: "mg/dL", color: "#00843D" },
              ].map((v) => (
                <div key={v.label} style={{ background: "#F4F4F2", borderTop: `3px solid ${v.color}`, padding: 14, textAlign: "center" }}>
                  <div style={{ fontSize: 10, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 900 }}>{v.label}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: v.color, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{v.value}</div>
                  <div style={{ fontSize: 10, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{v.unit}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Chief complaint */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <h3 style={{ fontSize: 14, fontWeight: 900, margin: 0, padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em" }}>Chief complaint</h3>
            <div style={{ padding: 24 }}>
            <p style={{ fontSize: 15, color: "#00205B", margin: "0 0 16px", lineHeight: 1.6 }}>Persistent fever for 3 days with body aches and elevated blood sugar despite regular Metformin.</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
              {["Fever", "Body aches", "Hyperglycemia", "Malaise"].map((tag) => (
                <span key={tag} style={{ padding: "6px 14px", fontSize: 10, fontWeight: 900, background: "#00205B", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>{tag}</span>
              ))}
            </div>
            {/* AI insight */}
            <div style={{ padding: 16, background: "#F4F4F2", borderLeft: "4px solid #00843D" }}>
              <div style={{ fontSize: 11, fontWeight: 900, color: "#00843D", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.15em" }}>AI Insight</div>
              <div style={{ fontSize: 13, color: "#00205B", lineHeight: 1.5 }}>Elevated sugar (186) with fever suggests infection-related hyperglycemia. Consider adjusting insulin and ordering HbA1c.</div>
            </div>
            </div>
          </div>

          {/* Prescriptions */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, margin: 0, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em" }}>Prescriptions</h3>
              <div style={{ padding: "8px 16px", background: "#00843D", color: "white", fontSize: 11, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>+ Add</div>
            </div>
            <div style={{ padding: 20 }}>
            {[
              { drug: "Metformin 500mg", dose: "1 tab BD", duration: "Ongoing" },
              { drug: "Paracetamol 650mg", dose: "1 tab TDS", duration: "5 days" },
              { drug: "Ceftriaxone 1g", dose: "IV OD", duration: "3 days" },
            ].map((rx) => (
              <div key={rx.drug} style={{ padding: "14px 16px", background: "#F4F4F2", borderLeft: "3px solid #00205B", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em" }}>{rx.drug}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>{rx.dose} - {rx.duration}</div>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00843D" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
              </div>
            ))}
            </div>
          </div>

          {/* Lab orders */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 14, fontWeight: 900, margin: 0, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em" }}>Lab orders</h3>
              <div style={{ padding: "8px 16px", background: "#00205B", color: "white", fontSize: 11, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>+ Order</div>
            </div>
            <div style={{ padding: "0 24px" }}>
            {[
              { test: "CBC", status: "Results ready", color: "#10b981" },
              { test: "HbA1c", status: "Sample collected", color: "#d97706" },
              { test: "Blood culture", status: "Pending", color: "#6B7280" },
              { test: "Urine routine", status: "Results ready", color: "#10b981" },
            ].map((lab) => (
              <div key={lab.test} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid #E5E7EB" }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#00205B" }}>{lab.test}</span>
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

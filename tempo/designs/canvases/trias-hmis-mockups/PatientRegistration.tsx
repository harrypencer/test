export function PatientRegistration() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 1 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 1 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 1 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: "#00205B", padding: "20px 28px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Patient Onboarding</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>New Patient Registration</h1>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "6px 0 0", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Register a new patient with biometric identity</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "10px 20px", background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Cancel</button>
            <button style={{ padding: "10px 20px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Save Patient</button>
          </div>
        </div>

        <div style={{ padding: 28 }}>

        {/* Progress Steps */}
        <div style={{ display: "flex", gap: 0, marginBottom: 28, background: "white", padding: "16px 20px", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
          {["Biometric ID", "Demographics", "Contact & Address", "Family", "Review"].map((step, i) => (
            <div key={step} style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, background: i <= 1 ? "#00843D" : i === 2 ? "#E5E7EB" : "#F4F4F2", color: i <= 1 ? "white" : "#6B7280", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900, flexShrink: 0, fontFamily: font }}>
                {i < 1 ? "OK" : i + 1}
              </div>
              <span style={{ fontSize: 11, fontWeight: i === 1 ? 900 : 700, color: i <= 1 ? "#00205B" : "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em" }}>{step}</span>
              {i < 4 && <div style={{ flex: 1, height: 2, background: i < 1 ? "#00843D" : "#E5E7EB", marginLeft: 10 }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
          {/* Form */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
            <h3 style={{ fontSize: 14, fontWeight: 900, color: "#00205B", margin: 0, padding: "16px 28px", background: "#F4F4F2", borderBottom: "1px solid #E5E7EB", textTransform: "uppercase", letterSpacing: "0.06em" }}>Demographics</h3>
            <div style={{ padding: 28 }}>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {/* Name Fields */}
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>First Name *</label>
                <input type="text" value="Arun" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Last Name *</label>
                <input type="text" value="Kumar" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Date of Birth *</label>
                <input type="text" value="15/03/1985" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Gender *</label>
                <div style={{ display: "flex", gap: 0, border: "1.5px solid #E5E7EB" }}>
                  {["Male", "Female", "Other"].map((g, i) => (
                    <div key={g} style={{ flex: 1, padding: "10px 0", textAlign: "center", fontSize: 12, fontWeight: 900, color: i === 0 ? "white" : "#6B7280", background: i === 0 ? "#00843D" : "white", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", borderRight: i < 2 ? "1.5px solid #E5E7EB" : "none" }}>{g}</div>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Blood Group</label>
                <div style={{ border: "1.5px solid #E5E7EB", padding: "10px 14px", display: "flex", justifyContent: "space-between", background: "#F4F4F2" }}>
                  <span style={{ fontSize: 14, color: "#6B7280" }}>Select...</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Phone *</label>
                <div style={{ display: "flex", gap: 0 }}>
                  <div style={{ padding: "10px 12px", border: "1.5px solid #E5E7EB", borderRight: "none", fontSize: 13, color: "#00205B", background: "#00205B", color: "white", fontWeight: 900 }}>+91</div>
                  <input type="text" value="98765 43210" readOnly style={{ flex: 1, padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
                </div>
              </div>
            </div>

            <div style={{ marginTop: 20 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Address</label>
              <input type="text" value="42, Gandhi Street, Karigiri, Vellore District" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginTop: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>District</label>
                <input type="text" value="Vellore" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>State</label>
                <input type="text" value="Tamil Nadu" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>PIN Code</label>
                <input type="text" value="632106" readOnly style={{ width: "100%", padding: "10px 14px", border: "1.5px solid #E5E7EB", fontSize: 14, color: "#00205B", background: "#F4F4F2", boxSizing: "border-box", fontFamily: font, fontWeight: 600 }} />
              </div>
            </div>
            </div>
          </div>

          {/* Biometric Panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", padding: 24, textAlign: "center" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: "0 0 16px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Biometric Identity</h3>
              <div style={{ width: 120, height: 120, borderRadius: "50%", background: "#F4F4F2", border: "3px solid #00843D", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <span style={{ fontSize: 48 }}>&#9906;</span>
              </div>
              <div style={{ padding: "8px 16px", background: "#00205B", display: "inline-flex", alignItems: "center", gap: 6, marginBottom: 16 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />
                <span style={{ fontSize: 11, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.08em" }}>Fingerprint Captured</span>
              </div>
              <p style={{ fontSize: 11, color: "#6B7280", margin: 0, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Patient ID: P-20463</p>
            </div>

            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", padding: 24 }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: "0 0 12px", textTransform: "uppercase", letterSpacing: "0.06em" }}>Photo</h3>
              <div style={{ width: "100%", height: 160, background: "#F4F4F2", border: "2px dashed #E5E7EB", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>
                <span style={{ fontSize: 11, color: "#6B7280", marginTop: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>Capture or upload photo</span>
              </div>
            </div>

            {/* Voice fill */}
            <div style={{ background: "#00205B", padding: 20, color: "white", borderTop: "3px solid #00843D" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00843D" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
                <span style={{ fontSize: 13, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.06em" }}>Voice Registration</span>
              </div>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", margin: "0 0 12px", lineHeight: 1.5 }}>Speak patient details in Tamil, Hindi, or English for auto-fill</p>
              <button style={{ width: "100%", padding: "10px 0", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Start Voice Input</button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

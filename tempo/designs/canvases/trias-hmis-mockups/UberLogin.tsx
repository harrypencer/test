export function UberLogin() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#00205B", color: "white" }}>
      {/* Left - full navy with bold uppercase headline */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 80px", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "#00843D" }} />
        {/* Logo */}
        <div style={{ position: "absolute", top: 50, left: 80, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 22, border: "2px solid white", fontFamily: font }}>T</div>
          <span style={{ fontSize: 24, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: font }}>Trias</span>
        </div>

        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.22em", color: "#00843D", marginBottom: 20, textTransform: "uppercase" }}>The Official Hospital System</div>
        <h1 style={{ fontSize: 64, fontWeight: 900, margin: "0 0 20px", lineHeight: 0.95, letterSpacing: "0.01em", maxWidth: 560, textTransform: "uppercase" }}>Hospital Management. Simplified.</h1>
        <div style={{ width: 80, height: 5, background: "#00843D", marginBottom: 24 }} />
        <p style={{ fontSize: 16, color: "rgba(255,255,255,0.7)", margin: "0 0 40px", maxWidth: 440, lineHeight: 1.5, fontWeight: 500 }}>Sign in to manage patients, appointments, and clinical workflows across your facility.</p>

        {/* Stats */}
        <div style={{ display: "flex", gap: 32 }}>
          {[
            { value: "50+", label: "Facilities" },
            { value: "1M+", label: "Patients" },
            { value: "99.9%", label: "Uptime" },
          ].map((s, i) => (
            <div key={s.label} style={{ borderLeft: i > 0 ? "1px solid rgba(255,255,255,0.15)" : "none", paddingLeft: i > 0 ? 32 : 0 }}>
              <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: "-0.02em", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 8, textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right - form card */}
      <div style={{ width: 480, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 48px", background: "#001138" }}>
        <div style={{ background: "white", borderTop: "4px solid #00843D", padding: "40px 36px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 6, textTransform: "uppercase" }}>Staff Access</div>
          <h2 style={{ fontSize: 30, fontWeight: 900, margin: "0 0 6px", color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Sign in</h2>
          <p style={{ fontSize: 13, color: "#6B7280", margin: "0 0 32px" }}>Enter your facility credentials</p>

          {/* Facility */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ background: "#F4F4F2", border: "1.5px solid #E5E7EB", padding: "14px 16px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 10, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontWeight: 900 }}>Facility</div>
                <div style={{ fontSize: 15, color: "#6B7280" }}>Select your facility</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>
          </div>

          {/* Staff ID */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ background: "#F4F4F2", border: "1.5px solid #E5E7EB", padding: "14px 16px" }}>
              <div style={{ fontSize: 10, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontWeight: 900 }}>Staff ID</div>
              <div style={{ fontSize: 15, color: "#6B7280" }}>Enter your ID or email</div>
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ background: "#F4F4F2", border: "1.5px solid #E5E7EB", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 10, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontWeight: 900 }}>Password</div>
                <div style={{ fontSize: 15, color: "#6B7280" }}>........</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
          </div>

          {/* Sign in button */}
          <button style={{ width: "100%", padding: "16px 0", background: "#00843D", color: "white", border: "none", fontSize: 14, fontWeight: 900, cursor: "pointer", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: font }}>Sign in</button>

          {/* Biometric */}
          <button style={{ width: "100%", padding: "16px 0", background: "white", color: "#00205B", border: "1.5px solid #00205B", fontSize: 13, fontWeight: 900, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>
            <span style={{ fontSize: 18 }}>&#9906;</span> Fingerprint login
          </button>

          <div style={{ textAlign: "center", marginTop: 20 }}>
            <span style={{ fontSize: 12, color: "#00843D", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", cursor: "pointer" }}>Forgot password?</span>
          </div>
        </div>

        {/* Online status */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 24 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>Connected to cloud</span>
        </div>
      </div>
    </div>
  );
}

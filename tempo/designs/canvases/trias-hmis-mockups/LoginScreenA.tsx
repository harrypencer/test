export function LoginScreenA() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Left Panel - Branding */}
      <div style={{ flex: 1, background: "#00205B", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 60, color: "white", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "#00843D" }} />
        <div style={{ position: "absolute", top: -100, right: -100, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(191,13,62,0.12)" }} />
        <div style={{ zIndex: 1, textAlign: "center" }}>
          <div style={{ width: 88, height: 88, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px", border: "3px solid white" }}>
            <span style={{ fontSize: 44, fontWeight: 900, color: "white", fontFamily: font }}>T</span>
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 12, textTransform: "uppercase" }}>Official Hospital System</div>
          <h1 style={{ fontSize: 44, fontWeight: 900, margin: "0 0 8px", letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 1 }}>Trias HMIS</h1>
          <div style={{ width: 56, height: 4, background: "#00843D", margin: "16px auto" }} />
          <p style={{ fontSize: 14, opacity: 0.85, margin: 0, maxWidth: 320, lineHeight: 1.5, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Hospital Management Information System</p>
          <div style={{ marginTop: 44, display: "flex", gap: 24, justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.02em" }}>50+</div>
              <div style={{ fontSize: 10, opacity: 0.75, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Facilities</div>
            </div>
            <div style={{ width: 1, background: "rgba(255,255,255,0.2)" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.02em" }}>1M+</div>
              <div style={{ fontSize: 10, opacity: 0.75, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Patients</div>
            </div>
            <div style={{ width: 1, background: "rgba(255,255,255,0.2)" }} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.02em" }}>24/7</div>
              <div style={{ fontSize: 10, opacity: 0.75, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Uptime</div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Panel - Login Form */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 60, background: "white" }}>
        <div style={{ width: "100%", maxWidth: 400, background: "white", border: "1px solid #E5E7EB", borderTop: "4px solid #00843D", padding: 36 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 8, textTransform: "uppercase" }}>Staff Sign In</div>
          <h2 style={{ fontSize: 30, fontWeight: 900, margin: "0 0 8px", color: "#00205B", textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Welcome Back</h2>
          <p style={{ fontSize: 13, color: "#6B7280", margin: "0 0 32px" }}>Sign in to your facility dashboard</p>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Facility</label>
            <div style={{ border: "1.5px solid #E5E7EB", padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, background: "#F4F4F2" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/></svg>
              <span style={{ fontSize: 14, color: "#6B7280" }}>Select facility...</span>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Staff ID</label>
            <div style={{ border: "1.5px solid #E5E7EB", padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, background: "#F4F4F2" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span style={{ fontSize: 14, color: "#9CA3AF" }}>Enter your staff ID</span>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#00205B", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Password</label>
            <div style={{ border: "1.5px solid #E5E7EB", padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, background: "#F4F4F2" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
              <span style={{ fontSize: 14, color: "#9CA3AF" }}>Enter your password</span>
            </div>
          </div>

          <button style={{ width: "100%", padding: "14px 0", background: "#00843D", color: "white", border: "none", fontSize: 14, fontWeight: 900, cursor: "pointer", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Sign In</button>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
            <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
            <span style={{ fontSize: 11, color: "#9CA3AF", textTransform: "uppercase", letterSpacing: "0.15em", fontWeight: 700 }}>or</span>
            <div style={{ flex: 1, height: 1, background: "#E5E7EB" }} />
          </div>

          <button style={{ width: "100%", padding: "14px 0", background: "white", color: "#00205B", border: "1.5px solid #00205B", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: font }}>
            <span style={{ fontSize: 18 }}>&#9906;</span> Sign In with Biometric
          </button>

          <div style={{ marginTop: 20, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: "#00843D", cursor: "pointer", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>Forgot password?</span>
            <span style={{ fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>v3.0 React</span>
          </div>
        </div>
      </div>
    </div>
  );
}

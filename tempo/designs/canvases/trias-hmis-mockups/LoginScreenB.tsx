export function LoginScreenB() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#00205B" }}>
      {/* Full navy theme login */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 40, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 6, background: "#00843D" }} />
        {/* Background pattern */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(191,13,62,0.10) 0%, transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.04) 0%, transparent 60%)" }} />

        <div style={{ zIndex: 1, width: "100%", maxWidth: 420, textAlign: "center" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 36 }}>
            <div style={{ width: 52, height: 52, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid white" }}>
              <span style={{ color: "white", fontSize: 28, fontWeight: 900, fontFamily: font }}>T</span>
            </div>
            <span style={{ fontSize: 32, fontWeight: 900, color: "white", letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: font }}>TRIAS</span>
          </div>

          {/* Card */}
          <div style={{ background: "white", borderTop: "4px solid #00843D", padding: "40px 36px" }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 6, textTransform: "uppercase" }}>Secure Access</div>
            <h2 style={{ fontSize: 26, fontWeight: 900, color: "#00205B", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Staff Login</h2>
            <p style={{ fontSize: 13, color: "#6B7280", margin: "0 0 28px" }}>Access your facility workspace</p>

            {/* Facility selector */}
            <div style={{ background: "#F4F4F2", border: "1px solid #E5E7EB", padding: "14px 16px", marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/></svg>
              </div>
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontSize: 10, color: "#00205B", marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>FACILITY</div>
                <div style={{ fontSize: 14, color: "#6B7280" }}>Select your facility</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
            </div>

            {/* Staff ID */}
            <div style={{ background: "#F4F4F2", border: "1px solid #E5E7EB", padding: "14px 16px", marginBottom: 14, display: "flex", alignItems: "center", gap: 12 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontSize: 14, color: "#6B7280" }}>Staff ID or email</div>
              </div>
            </div>

            {/* Password */}
            <div style={{ background: "#F4F4F2", border: "1px solid #E5E7EB", padding: "14px 16px", marginBottom: 24, display: "flex", alignItems: "center", gap: 12 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00205B" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
              <div style={{ flex: 1, textAlign: "left" }}>
                <div style={{ fontSize: 14, color: "#6B7280" }}>Password</div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>

            <button style={{ width: "100%", padding: "14px 0", background: "#00843D", color: "white", border: "none", fontSize: 14, fontWeight: 900, cursor: "pointer", marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Sign In</button>

            {/* Biometric */}
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button style={{ flex: 1, padding: "12px 0", background: "white", color: "#00205B", border: "1.5px solid #00205B", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: font }}>
                <span>&#9906;</span> Fingerprint
              </button>
              <button style={{ flex: 1, padding: "12px 0", background: "white", color: "#00205B", border: "1.5px solid #00205B", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: font }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
                Voice ID
              </button>
            </div>
          </div>

          <div style={{ marginTop: 24, display: "flex", justifyContent: "center", gap: 20 }}>
            <span style={{ fontSize: 12, color: "white", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", cursor: "pointer" }}>Forgot password?</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>|</span>
            <span style={{ fontSize: 12, color: "white", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", cursor: "pointer" }}>Patient Portal</span>
          </div>

          {/* Online indicator */}
          <div style={{ marginTop: 32, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981" }} />
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Online - Connected to cloud</span>
          </div>
        </div>
      </div>
    </div>
  );
}

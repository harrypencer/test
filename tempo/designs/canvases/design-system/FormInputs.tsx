export function FormInputs() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12 };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  const inputLabel = {
    fontSize: 10,
    fontWeight: 800,
    color: "#00843D",
    textTransform: "uppercase" as const,
    letterSpacing: 1.5,
    marginBottom: 6,
    display: "block",
  } as const;

  const fieldShell = {
    background: "white",
    border: "1px solid #C4CED4",
    borderRadius: 4,
    padding: "12px 14px",
    fontSize: 14,
    color: "#00205B",
    fontFamily: helvStack,
    width: "100%",
    boxSizing: "border-box" as const,
  };

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Inputs</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Form Inputs</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Field shells, search bars, selects, and form cards</p>

      {/* Sign-in Form Card */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Form Card</div>
        <div style={{ background: "white", borderRadius: 4, padding: 36, maxWidth: 440, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 2.5, marginBottom: 8 }}>Member Access</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 6px", color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.5 }}>Sign In</h2>
          <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 22 }} />

          <div style={{ marginBottom: 16 }}>
            <span style={inputLabel}>Email</span>
            <div style={fieldShell}>you@example.com</div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <span style={inputLabel}>Password</span>
            <div style={{ ...fieldShell, color: "#6B7280" }}>........</div>
          </div>

          <button style={{ width: "100%", padding: "14px 0", background: "#00843D", color: "white", border: "none", borderRadius: 4, fontSize: 13, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.5, cursor: "pointer" }}>Sign In</button>

          <div style={{ marginTop: 14, textAlign: "center" as const, fontSize: 11, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.8, fontWeight: 700 }}>Forgot password?</div>
        </div>
      </div>

      {/* Search Bar */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Search Bar</div>
        <div style={{ background: "linear-gradient(135deg, #00205B 0%, #001138 100%)", borderRadius: 4, padding: 32, borderBottom: "4px solid #00843D" }}>
          <div style={{ background: "white", borderRadius: 4, padding: "10px 10px 10px 18px", display: "flex", alignItems: "center", gap: 14, maxWidth: 720, border: "1px solid #C4CED4" }}>
            <div style={{ flex: 1 }}>
              <div style={inputLabel}>Search</div>
              <div style={{ fontSize: 14, color: "#6B7280" }}>Players, teams, or stats</div>
            </div>
            <div style={{ width: 1, height: 36, background: "#E5E7EB" }} />
            <div style={{ flex: 1 }}>
              <div style={inputLabel}>Season</div>
              <div style={{ fontSize: 14, color: "#00205B", fontWeight: 700 }}>2026</div>
            </div>
            <button style={{ padding: "12px 20px", background: "#00843D", color: "white", border: "none", borderRadius: 4, fontSize: 12, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.2, cursor: "pointer" }}>Search</button>
          </div>
        </div>
      </div>

      {/* Field Variants */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Field Variants</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB", display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, maxWidth: 720 }}>
          <div>
            <span style={inputLabel}>Default</span>
            <div style={fieldShell}>Type here</div>
          </div>
          <div>
            <span style={inputLabel}>Focused</span>
            <div style={{ ...fieldShell, borderColor: "#00843D", borderWidth: 2, padding: "11px 13px" }}>Active value</div>
          </div>
          <div>
            <span style={inputLabel}>Filled</span>
            <div style={{ ...fieldShell, color: "#00205B", fontWeight: 700 }}>Aaron Judge</div>
          </div>
          <div>
            <span style={inputLabel}>Disabled</span>
            <div style={{ ...fieldShell, background: "#F4F4F2", color: "#6B7280" }}>Read only</div>
          </div>
          <div>
            <span style={{ ...inputLabel, color: "#6B7280" }}>Select</span>
            <div style={{ ...fieldShell, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>2026 Season</span>
              <span style={{ color: "#00843D", fontWeight: 900 }}>v</span>
            </div>
          </div>
          <div>
            <span style={{ ...inputLabel, color: "#00843D" }}>Error</span>
            <div style={{ ...fieldShell, borderColor: "#00843D", color: "#00843D" }}>Invalid email</div>
          </div>
        </div>
      </div>

      {/* Tokens */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Form Tokens</div>
        <div style={{ background: "white", borderRadius: 4, padding: 20, border: "1px solid #E5E7EB", maxWidth: 540 }}>
          {[
            { token: "field-bg", value: "#FFFFFF" },
            { token: "field-border", value: "#C4CED4" },
            { token: "field-border-focus", value: "#00843D" },
            { token: "field-text", value: "#00205B" },
            { token: "field-placeholder", value: "#6B7280" },
            { token: "label", value: "10px / 800 / red / uppercase" },
            { token: "radius", value: "4px" },
            { token: "padding", value: "12px 14px" },
          ].map((t) => (
            <div key={t.token} style={{ display: "flex", gap: 14, fontSize: 12, padding: "6px 0", borderBottom: "1px solid #F4F4F2" }}>
              <span style={{ fontFamily: "monospace", color: "#00843D", width: 180, fontWeight: 700 }}>{t.token}</span>
              <span style={{ color: "#29323C" }}>{t.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

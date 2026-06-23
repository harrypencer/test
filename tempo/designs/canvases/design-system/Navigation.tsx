export function Navigation() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12 };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Wayfinding</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Navigation</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Sticky top bar, sidebar, tabs, and bottom nav patterns</p>

      {/* Sticky Top Nav */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Sticky Top Nav (Navy with Red Accent)</div>
        <div style={{ borderRadius: 4, overflow: "hidden", boxShadow: "0 2px 8px rgba(4,30,66,0.18)" }}>
          <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 32px", background: "#00205B" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 18, fontWeight: 900, color: "white", textTransform: "uppercase" as const, letterSpacing: 1 }}>
                <div style={{ width: 32, height: 32, borderRadius: 2, background: "#00843D" }} />
                Brand
              </div>
              <div style={{ display: "flex", gap: 24 }}>
                {["Scores", "Schedule", "Standings", "Stats", "Video", "News"].map((item, i) => (
                  <span key={item} style={{ fontSize: 12, fontWeight: 700, color: i === 0 ? "white" : "rgba(255,255,255,0.75)", textTransform: "uppercase" as const, letterSpacing: 1, padding: "6px 0", borderBottom: i === 0 ? "3px solid #00843D" : "3px solid transparent", cursor: "pointer" }}>{item}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: "white", textTransform: "uppercase" as const, letterSpacing: 1.2 }}>Sign In</span>
              <button style={{ background: "#00843D", color: "white", border: "none", borderRadius: 2, padding: "8px 18px", fontSize: 11, fontWeight: 800, cursor: "pointer", textTransform: "uppercase" as const, letterSpacing: 1.2 }}>Tickets</button>
            </div>
          </nav>
          <div style={{ height: 4, background: "#00843D" }} />
        </div>
      </div>

      {/* Tab Bar */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Tab Bar</div>
        <div style={{ background: "white", border: "1px solid #E5E7EB", borderRadius: 4, padding: "0 24px", borderTop: "4px solid #00843D" }}>
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #E5E7EB" }}>
            {["Overview", "Roster", "Schedule", "Stats", "Video"].map((tab, i) => (
              <div key={tab} style={{ padding: "16px 22px", fontSize: 12, fontWeight: i === 0 ? 800 : 700, color: i === 0 ? "#00205B" : "#6B7280", borderBottom: i === 0 ? "3px solid #00843D" : "3px solid transparent", cursor: "pointer", textTransform: "uppercase" as const, letterSpacing: 1.2 }}>{tab}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Sidebar (240px)</div>
        <div style={{ display: "flex", gap: 24 }}>
          <div style={{ width: 240, background: "#00205B", borderRadius: 4, padding: "20px 0", borderBottom: "4px solid #00843D" }}>
            <div style={{ padding: "0 20px 24px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, background: "#00843D", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 16 }}>M</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 900, color: "white", textTransform: "uppercase" as const, letterSpacing: 0.6 }}>Front Office</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", textTransform: "uppercase" as const, letterSpacing: 1 }}>2026 Season</div>
              </div>
            </div>
            <div>
              {["Dashboard", "Roster", "Scouting", "Analytics", "Tickets"].map((item, i) => (
                <div key={item} style={{ padding: "12px 20px", borderLeft: i === 0 ? "3px solid #00843D" : "3px solid transparent", color: i === 0 ? "white" : "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: i === 0 ? 800 : 700, textTransform: "uppercase" as const, letterSpacing: 1, cursor: "pointer", background: i === 0 ? "rgba(191,13,62,0.12)" : "transparent" }}>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: 1, fontSize: 12, color: "#6B7280", lineHeight: 1.8, paddingTop: 8 }}>
            Width: 240px<br />
            Surface: <code style={{ background: "white", padding: "2px 6px", border: "1px solid #E5E7EB" }}>mlb-navy</code><br />
            Active: 3px red left border, red-tinted background<br />
            Labels: 12px uppercase, weight 700-800<br />
            Bottom accent: 4px red strip
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Mobile Bottom Nav</div>
        <div style={{ background: "#00205B", borderRadius: 4, padding: "12px 20px", display: "flex", justifyContent: "space-around", maxWidth: 390, borderTop: "4px solid #00843D" }}>
          {["Home", "Scores", "Watch", "News", "Account"].map((tab, i) => (
            <div key={tab} style={{ textAlign: "center" as const }}>
              <div style={{ width: 22, height: 22, borderRadius: 2, background: i === 0 ? "#00843D" : "rgba(255,255,255,0.3)", margin: "0 auto 6px" }} />
              <div style={{ fontSize: 10, color: i === 0 ? "white" : "rgba(255,255,255,0.6)", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 0.8 }}>{tab}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

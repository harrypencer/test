export function StatusIndicators() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12 };
  const rowStyle = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" as const, marginBottom: 16 };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  const pill = (bg: string, color: string) => ({
    padding: "5px 12px",
    borderRadius: 2,
    fontSize: 10,
    fontWeight: 800,
    background: bg,
    color,
    textTransform: "uppercase" as const,
    letterSpacing: 1.5,
    fontFamily: helvStack,
  });

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Signals</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Status &amp; Indicators</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Badges, status pills, dots, and alert banners</p>

      {/* Game Status Pills */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Game Status</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
          <div style={rowStyle}>
            <span style={pill("#00843D", "white")}>Live</span>
            <span style={pill("#00205B", "white")}>Final</span>
            <span style={pill("#B7975A", "white")}>All-Star</span>
            <span style={pill("#F4F4F2", "#00205B")}>Postponed</span>
            <span style={pill("#F4F4F2", "#6B7280")}>Scheduled</span>
            <span style={pill("#00A859", "white")}>Walk-Off</span>
          </div>
          <div style={{ fontSize: 11, color: "#6B7280" }}>Sharp 2px corners. 10px uppercase, weight 800, 1.5px letter-spacing.</div>
        </div>
      </div>

      {/* Status Dots */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Status Dots</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB" }}>
          <div style={rowStyle}>
            {[
              { label: "Live", color: "#00843D" },
              { label: "Final", color: "#00205B" },
              { label: "Warming Up", color: "#B7975A" },
              { label: "Delayed", color: "#6B7280" },
            ].map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.color }} />
                <span style={{ fontSize: 11, color: s.color, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.2 }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alert Banner */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Breaking News Banner</div>
        <div style={{ background: "#00843D", padding: "14px 20px", display: "flex", alignItems: "center", gap: 14, maxWidth: 720, borderRadius: 4 }}>
          <span style={{ background: "white", color: "#00843D", padding: "4px 10px", borderRadius: 2, fontSize: 10, fontWeight: 900, textTransform: "uppercase" as const, letterSpacing: 1.5 }}>Breaking</span>
          <div style={{ fontSize: 14, fontWeight: 800, color: "white", textTransform: "uppercase" as const, letterSpacing: 0.4 }}>Yankees Walk Off Red Sox 5-4 in the 11th</div>
        </div>
      </div>

      {/* Info Banner */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Info Banner</div>
        <div style={{ background: "#F4F4F2", border: "1px solid #C4CED4", borderLeft: "4px solid #00205B", padding: 16, display: "flex", alignItems: "center", gap: 12, maxWidth: 720, borderRadius: 4 }}>
          <div style={{ width: 32, height: 32, background: "#00205B", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 14 }}>i</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.6 }}>Schedule Update</div>
            <div style={{ fontSize: 12, color: "#29323C", marginTop: 2 }}>Tonight&apos;s game has been moved to a 7:35 PM first pitch.</div>
          </div>
        </div>
      </div>

      {/* Type Tags */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Section / Type Tags</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB" }}>
          <div style={rowStyle}>
            <span style={pill("rgba(191,13,62,0.10)", "#00843D")}>News</span>
            <span style={pill("rgba(4,30,66,0.08)", "#00205B")}>Video</span>
            <span style={pill("rgba(181,152,90,0.15)", "#B7975A")}>Premium</span>
            <span style={pill("rgba(0,45,114,0.10)", "#00205B")}>Stats</span>
          </div>
          <div style={{ fontSize: 11, color: "#6B7280" }}>Tinted backgrounds at 8-15% of the foreground color.</div>
        </div>
      </div>

      {/* Score Highlight */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Score Card Indicator</div>
        <div style={{ background: "#00205B", borderRadius: 4, padding: 24, maxWidth: 480, borderBottom: "4px solid #00843D" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={pill("#00843D", "white")}>Final / 11</span>
            <span style={{ fontSize: 11, fontWeight: 800, color: "rgba(255,255,255,0.7)", textTransform: "uppercase" as const, letterSpacing: 1.2 }}>Yankee Stadium</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "white", textTransform: "uppercase" as const, letterSpacing: 0.6 }}>Red Sox</span>
            <span style={{ fontSize: 28, fontWeight: 900, color: "rgba(255,255,255,0.6)", letterSpacing: -0.5 }}>4</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.12)" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 0.6 }}>Yankees</span>
            <span style={{ fontSize: 28, fontWeight: 900, color: "white", letterSpacing: -0.5 }}>5</span>
          </div>
        </div>
      </div>
    </div>
  );
}

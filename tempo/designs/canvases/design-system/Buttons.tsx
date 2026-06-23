export function Buttons() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12 };
  const rowStyle = { display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" as const, marginBottom: 16 };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  const baseBtn = {
    border: "none",
    borderRadius: 4,
    padding: "14px 28px",
    fontSize: 13,
    fontWeight: 800,
    cursor: "pointer",
    fontFamily: helvStack,
    textTransform: "uppercase" as const,
    letterSpacing: "1.2px",
  };

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Interaction</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Buttons</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Primary, secondary, outline, and supporting button patterns</p>

      {/* Variants */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Core Variants</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
          <div style={rowStyle}>
            <button style={{ ...baseBtn, background: "#00843D", color: "white" }}>Buy Tickets</button>
            <button style={{ ...baseBtn, background: "#00205B", color: "white" }}>View Roster</button>
            <button style={{ ...baseBtn, background: "transparent", color: "#00205B", border: "2px solid #00205B", padding: "12px 26px" }}>Learn More</button>
            <button style={{ ...baseBtn, background: "transparent", color: "#00843D", border: "2px solid #00843D", padding: "12px 26px" }}>Watch Highlights</button>
          </div>
          <div style={{ fontSize: 11, color: "#6B7280" }}>Primary: <code style={{ background: "#F4F4F2", padding: "2px 6px" }}>bg-mlb-red text-white</code> | Secondary: <code style={{ background: "#F4F4F2", padding: "2px 6px" }}>bg-mlb-navy text-white</code> | Outline: <code style={{ background: "#F4F4F2", padding: "2px 6px" }}>border-mlb-navy text-mlb-navy</code></div>
        </div>
      </div>

      {/* Sizes */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Sizes</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB" }}>
          <div style={rowStyle}>
            <button style={{ ...baseBtn, background: "#00843D", color: "white", padding: "18px 36px", fontSize: 15 }}>Hero CTA</button>
            <button style={{ ...baseBtn, background: "#00843D", color: "white" }}>Standard</button>
            <button style={{ ...baseBtn, background: "#00843D", color: "white", padding: "10px 20px", fontSize: 11 }}>Compact</button>
            <button style={{ ...baseBtn, background: "#00843D", color: "white", padding: "8px 14px", fontSize: 10, letterSpacing: 1.4 }}>Tag</button>
          </div>
        </div>
      </div>

      {/* On Navy */}
      <div style={sectionStyle}>
        <div style={labelStyle}>On Navy Surface</div>
        <div style={{ background: "#00205B", borderRadius: 4, padding: 32, borderBottom: "4px solid #00843D" }}>
          <div style={rowStyle}>
            <button style={{ ...baseBtn, background: "#00843D", color: "white" }}>Buy Tickets</button>
            <button style={{ ...baseBtn, background: "white", color: "#00205B" }}>Free Trial</button>
            <button style={{ ...baseBtn, background: "transparent", color: "white", border: "2px solid white", padding: "12px 26px" }}>Sign In</button>
          </div>
        </div>
      </div>

      {/* Status Buttons */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Pills &amp; Tags</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB" }}>
          <div style={rowStyle}>
            <span style={{ background: "#00843D", color: "white", padding: "5px 12px", borderRadius: 2, fontSize: 10, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.5 }}>Live</span>
            <span style={{ background: "#00205B", color: "white", padding: "5px 12px", borderRadius: 2, fontSize: 10, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.5 }}>Final</span>
            <span style={{ background: "#B7975A", color: "white", padding: "5px 12px", borderRadius: 2, fontSize: 10, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.5 }}>All-Star</span>
            <span style={{ background: "#F4F4F2", color: "#00205B", padding: "5px 12px", borderRadius: 2, fontSize: 10, fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 1.5, border: "1px solid #C4CED4" }}>Postponed</span>
            {["6M", "YTD", "1Y", "All"].map((period, i) => (
              <button key={period} style={{ padding: "6px 14px", borderRadius: 2, fontSize: 11, fontWeight: 800, cursor: "pointer", background: i === 1 ? "#00843D" : "transparent", color: i === 1 ? "#fff" : "#00205B", border: i === 1 ? "none" : "1px solid #C4CED4", textTransform: "uppercase" as const, letterSpacing: 1 }}>{period}</button>
            ))}
          </div>
          <div style={{ fontSize: 11, color: "#6B7280" }}>Sharp 2-4px corners. Bold uppercase. Heavy letter-spacing on micro labels.</div>
        </div>
      </div>
    </div>
  );
}

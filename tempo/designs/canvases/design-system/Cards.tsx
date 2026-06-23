export function Cards() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12 };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Containers</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Cards</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Stat tiles, content cards, and roster lists with red top accents</p>

      {/* Stat Cards */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Stat Tiles</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {[
            { label: "Wins", value: "94", change: "+12 since ASB" },
            { label: "Run Differential", value: "+128", change: "AL East leader" },
            { label: "Team ERA", value: "3.42", change: "T-3rd MLB" },
            { label: "Home Attendance", value: "3.4M", change: "+8% YoY" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "white", borderRadius: 4, padding: 22, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
              <p style={{ fontSize: 11, color: "#00843D", margin: "0 0 8px", textTransform: "uppercase" as const, letterSpacing: 1.5, fontWeight: 800 }}>{stat.label}</p>
              <p style={{ fontSize: 36, fontWeight: 900, color: "#00205B", margin: 0, letterSpacing: -0.5 }}>{stat.value}</p>
              <p style={{ fontSize: 11, color: "#6B7280", margin: "10px 0 0", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: 0.6 }}>{stat.change}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Headline Card with Eyebrow */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Headline Content Card</div>
        <div style={{ background: "white", borderRadius: 4, padding: 32, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D", maxWidth: 600 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 2.5, marginBottom: 10 }}>Roster Move</div>
          <h3 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 14px", color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.5, lineHeight: 1.05 }}>Yankees Sign Ace To Five-Year Deal</h3>
          <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 16 }} />
          <p style={{ fontSize: 15, color: "#29323C", lineHeight: 1.6, margin: 0 }}>The right-hander becomes the highest-paid pitcher in franchise history with a deal that runs through 2031.</p>
        </div>
      </div>

      {/* Image-Forward Card */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Image-Forward Card</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {[
            { eyebrow: "Game Recap", title: "Walk-Off Single in the 11th" },
            { eyebrow: "Player Profile", title: "Rookie Sensation Rises" },
            { eyebrow: "Trade Deadline", title: "Five Names to Watch" },
          ].map((c) => (
            <div key={c.title} style={{ background: "white", borderRadius: 4, overflow: "hidden", border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
              <div style={{ height: 180, background: "linear-gradient(135deg, #00205B 0%, #001138 100%)" }} />
              <div style={{ padding: 18 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 2, marginBottom: 8 }}>{c.eyebrow}</div>
                <div style={{ fontSize: 18, fontWeight: 900, color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.4, lineHeight: 1.15 }}>{c.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roster List Card */}
      <div style={sectionStyle}>
        <div style={labelStyle}>List Card</div>
        <div style={{ background: "white", borderRadius: 4, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D", maxWidth: 560, overflow: "hidden" }}>
          <div style={{ padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #E5E7EB" }}>
            <h3 style={{ fontSize: 16, fontWeight: 900, margin: 0, color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.4 }}>Today&apos;s Lineup</h3>
            <span style={{ fontSize: 10, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 1.5, cursor: "pointer" }}>View Full Roster</span>
          </div>
          {[
            { num: 99, name: "Aaron Judge", pos: "RF", line: "2-for-4, HR" },
            { num: 11, name: "Anthony Volpe", pos: "SS", line: "1-for-3, BB" },
            { num: 27, name: "Giancarlo Stanton", pos: "DH", line: "1-for-4, 2B" },
          ].map((p, i) => (
            <div key={p.name} style={{ padding: "14px 22px", display: "flex", alignItems: "center", gap: 14, borderTop: i > 0 ? "1px solid #E5E7EB" : "none" }}>
              <div style={{ width: 40, height: 40, borderRadius: 2, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 14, fontWeight: 900, letterSpacing: -0.4 }}>{p.num}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.4 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: 1 }}>{p.pos}</div>
              </div>
              <div style={{ fontSize: 12, color: "#00843D", fontWeight: 800, textTransform: "uppercase" as const, letterSpacing: 0.6 }}>{p.line}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Navy Hero Card */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Navy Hero Card</div>
        <div style={{ background: "linear-gradient(135deg, #00205B 0%, #001138 100%)", borderRadius: 4, padding: 36, borderBottom: "4px solid #00843D", maxWidth: 720 }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#00A859", textTransform: "uppercase" as const, letterSpacing: 2.5, marginBottom: 10 }}>Game 7 - World Series</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: "white", textTransform: "uppercase" as const, letterSpacing: 0.8, lineHeight: 1, marginBottom: 14 }}>Tonight, 8:00 PM ET</div>
          <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
          <button style={{ background: "#00843D", color: "white", border: "none", borderRadius: 4, padding: "14px 28px", fontSize: 13, fontWeight: 800, cursor: "pointer", textTransform: "uppercase" as const, letterSpacing: 1.2 }}>Buy Tickets</button>
        </div>
      </div>
    </div>
  );
}

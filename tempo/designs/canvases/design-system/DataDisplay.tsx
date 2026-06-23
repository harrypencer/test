export function DataDisplay() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12 };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Numbers &amp; Tables</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Data Display</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Standings tables, leaders lists, and avatar systems</p>

      {/* Standings Table */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Standings Table</div>
        <div style={{ background: "white", borderRadius: 4, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D", overflow: "hidden", maxWidth: 720 }}>
          <div style={{ padding: "16px 22px", borderBottom: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center", background: "white" }}>
            <h3 style={{ fontSize: 14, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase" as const, letterSpacing: 0.6 }}>AL East Standings</h3>
            <span style={{ fontSize: 10, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 1.5, cursor: "pointer" }}>Full Standings</span>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "#00205B" }}>
                {["Team", "W", "L", "PCT", "GB"].map(h => (
                  <th key={h} style={{ textAlign: "left" as const, padding: "10px 14px", fontSize: 10, fontWeight: 800, color: "white", textTransform: "uppercase" as const, letterSpacing: 1.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { team: "Yankees", w: 94, l: 58, pct: ".618", gb: "-", lead: true },
                { team: "Red Sox", w: 88, l: 64, pct: ".579", gb: "6.0" },
                { team: "Orioles", w: 85, l: 67, pct: ".559", gb: "9.0" },
                { team: "Rays", w: 78, l: 74, pct: ".513", gb: "16.0" },
                { team: "Blue Jays", w: 72, l: 80, pct: ".474", gb: "22.0" },
              ].map((o, i) => (
                <tr key={o.team} style={{ borderBottom: i < 4 ? "1px solid #F4F4F2" : "none", background: o.lead ? "rgba(191,13,62,0.05)" : "white" }}>
                  <td style={{ padding: "12px 14px", fontWeight: 900, color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.4 }}>
                    {o.lead && <span style={{ display: "inline-block", width: 4, height: 16, background: "#00843D", marginRight: 10, verticalAlign: "middle" }} />}
                    {o.team}
                  </td>
                  <td style={{ padding: "12px 14px", color: "#00205B", fontWeight: 800 }}>{o.w}</td>
                  <td style={{ padding: "12px 14px", color: "#6B7280", fontWeight: 700 }}>{o.l}</td>
                  <td style={{ padding: "12px 14px", color: "#00205B", fontWeight: 700, fontFamily: "monospace" }}>{o.pct}</td>
                  <td style={{ padding: "12px 14px", color: "#00843D", fontWeight: 800 }}>{o.gb}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Leaders List */}
      <div style={sectionStyle}>
        <div style={labelStyle}>League Leaders</div>
        <div style={{ background: "white", borderRadius: 4, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D", maxWidth: 560, overflow: "hidden" }}>
          <div style={{ padding: "16px 22px", borderBottom: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 2, marginBottom: 2 }}>Home Runs</div>
              <h3 style={{ fontSize: 18, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase" as const, letterSpacing: 0.5 }}>AL Leaders</h3>
            </div>
          </div>
          {[
            { rank: 1, name: "Aaron Judge", team: "NYY", value: "58" },
            { rank: 2, name: "Shohei Ohtani", team: "LAA", value: "44" },
            { rank: 3, name: "Yordan Alvarez", team: "HOU", value: "39" },
          ].map((p, i) => (
            <div key={p.name} style={{ display: "flex", alignItems: "center", padding: "14px 22px", borderTop: i > 0 ? "1px solid #F4F4F2" : "none" }}>
              <div style={{ width: 28, fontSize: 18, fontWeight: 900, color: "#00843D", letterSpacing: -0.5 }}>{p.rank}</div>
              <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "white", marginRight: 14, letterSpacing: 0.4 }}>
                {p.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#00205B", textTransform: "uppercase" as const, letterSpacing: 0.4 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: 1 }}>{p.team}</div>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#00205B", letterSpacing: -0.5, fontFamily: "monospace" }}>{p.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stat Strip */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Stat Strip</div>
        <div style={{ background: "#00205B", borderRadius: 4, padding: "24px 32px", borderBottom: "4px solid #00843D", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, maxWidth: 720 }}>
          {[
            { label: "AVG", value: ".287" },
            { label: "HR", value: "58" },
            { label: "RBI", value: "144" },
            { label: "OPS", value: "1.123" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: 10, fontWeight: 800, color: "#00A859", textTransform: "uppercase" as const, letterSpacing: 2, marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: "white", letterSpacing: -0.5, fontFamily: "monospace" }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Avatars */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Avatar System</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB", display: "flex", gap: 28, alignItems: "end" }}>
          {[
            { size: 64, bg: "#00843D", color: "#fff", label: "64 - Hero" },
            { size: 48, bg: "#00205B", color: "#fff", label: "48 - Card" },
            { size: 40, bg: "#00205B", color: "#fff", label: "40 - List" },
            { size: 32, bg: "#00843D", color: "#fff", label: "32 - Nav" },
            { size: 28, bg: "#F4F4F2", color: "#00205B", label: "28 - Compact" },
          ].map((a) => (
            <div key={a.label} style={{ textAlign: "center" as const }}>
              <div style={{ width: a.size, height: a.size, borderRadius: "50%", background: a.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: a.size * 0.4, fontWeight: 800, color: a.color, margin: "0 auto 8px", border: a.bg === "#F4F4F2" ? "1px solid #C4CED4" : "none" }}>AJ</div>
              <div style={{ fontSize: 10, color: "#6B7280", textTransform: "uppercase" as const, letterSpacing: 0.8, fontWeight: 700 }}>{a.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

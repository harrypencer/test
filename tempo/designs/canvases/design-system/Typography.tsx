export function Typography() {
  const sectionStyle = { marginBottom: 36 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 12, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" };
  const helvStack = "'Helvetica Neue', Helvetica, Arial, sans-serif";

  const TypeRow = ({ size, weight, label, sample, font, tracking, transform }: { size: number; weight: number; label: string; sample: string; font: string; tracking?: string; transform?: "uppercase" | "none" }) => (
    <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 10, borderBottom: "1px solid #E5E7EB", paddingBottom: 10 }}>
      <div style={{ width: 140, fontSize: 11, color: "#6B7280", fontFamily: "monospace", flexShrink: 0 }}>{size}px / {weight}</div>
      <div style={{ width: 130, fontSize: 11, color: "#6B7280", flexShrink: 0, textTransform: "uppercase" as const, letterSpacing: 0.8, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: size, fontWeight: weight, fontFamily: font, letterSpacing: tracking, textTransform: transform || ("none" as const), color: "#00205B", lineHeight: 1.05 }}>{sample}</div>
    </div>
  );

  return (
    <div style={{ padding: 40, fontFamily: helvStack, background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Voice &amp; Tone</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Typography</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>Helvetica-style stacks, bold uppercase headlines, and small uppercase eyebrows</p>

      {/* Font Stack */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Font Stack</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 1.4, marginBottom: 8 }}>Display &amp; Sans</div>
          <div style={{ fontSize: 28, fontWeight: 900, fontFamily: helvStack, marginBottom: 6, textTransform: "uppercase" as const, letterSpacing: 0.5 }}>Opening Day Lineup</div>
          <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "monospace" }}>{helvStack}</div>
        </div>
      </div>

      {/* Headline Samples */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Headline Samples</div>
        <div style={{ background: "white", borderRadius: 4, padding: 32, border: "1px solid #E5E7EB", borderTop: "4px solid #00843D" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 2.5, marginBottom: 10 }}>Eyebrow Label</div>
          <div style={{ fontSize: 64, fontWeight: 900, fontFamily: helvStack, textTransform: "uppercase" as const, letterSpacing: 1, lineHeight: 1, marginBottom: 14, color: "#00205B" }}>Walk-Off Win</div>
          <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
          <div style={{ fontSize: 18, color: "#29323C", lineHeight: 1.55, maxWidth: 560 }}>
            Bold sentence-case body sits underneath uppercase display headlines. Keep paragraphs short, punchy, and confident.
          </div>
        </div>
      </div>

      {/* Type Scale */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Type Scale</div>
        <div style={{ background: "white", borderRadius: 4, padding: 24, border: "1px solid #E5E7EB" }}>
          <TypeRow size={64} weight={900} label="Hero" sample="World Series" font={helvStack} tracking="1px" transform="uppercase" />
          <TypeRow size={48} weight={900} label="Page Title" sample="Standings" font={helvStack} tracking="0.5px" transform="uppercase" />
          <TypeRow size={36} weight={900} label="Section" sample="Today's Games" font={helvStack} tracking="0.5px" transform="uppercase" />
          <TypeRow size={28} weight={900} label="Stat Value" sample="3.42 ERA" font={helvStack} tracking="-0.5px" />
          <TypeRow size={24} weight={800} label="Card Title" sample="Player Spotlight" font={helvStack} tracking="0.4px" transform="uppercase" />
          <TypeRow size={18} weight={700} label="Subsection" sample="Roster Moves" font={helvStack} transform="uppercase" tracking="0.4px" />
          <TypeRow size={16} weight={600} label="Body Bold" sample="Aaron Judge" font={helvStack} />
          <TypeRow size={15} weight={500} label="Body" sample="Walk-off home run in the 9th." font={helvStack} />
          <TypeRow size={13} weight={600} label="Caption" sample="Yankee Stadium - 7:05 PM ET" font={helvStack} />
          <TypeRow size={11} weight={800} label="Eyebrow" sample="OPENING DAY 2026" font={helvStack} tracking="2.5px" transform="uppercase" />
          <TypeRow size={10} weight={700} label="Micro" sample="LIVE" font={helvStack} tracking="2px" transform="uppercase" />
        </div>
      </div>

      {/* On Navy */}
      <div style={sectionStyle}>
        <div style={labelStyle}>On Navy Surface</div>
        <div style={{ background: "#00205B", borderRadius: 4, padding: 32, borderBottom: "4px solid #00843D" }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: "#00A859", textTransform: "uppercase" as const, letterSpacing: 2.5, marginBottom: 10 }}>Tonight at the Yard</div>
          <div style={{ fontSize: 56, fontWeight: 900, color: "#FFFFFF", textTransform: "uppercase" as const, letterSpacing: 1, lineHeight: 1, marginBottom: 14 }}>First Pitch</div>
          <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", lineHeight: 1.55, maxWidth: 480 }}>White and silver type sits cleanly on navy. Reserve red for headlines, eyebrows, and accents.</div>
        </div>
      </div>
    </div>
  );
}

export function ColorPalettes() {
  const sectionStyle = { marginBottom: 32 };
  const labelStyle = { fontSize: 11, fontWeight: 700 as const, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "1.6px", marginBottom: 10, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" };
  const swatchRow = { display: "flex", gap: 8, flexWrap: "wrap" as const };

  const isLight = (hex: string) => ["#FFFFFF", "#F4F4F2", "#C4CED4"].includes(hex.toUpperCase());

  const Swatch = ({ color, name, hex, dark }: { color: string; name: string; hex: string; dark?: boolean }) => (
    <div style={{ width: 110, textAlign: "center" as const }}>
      <div style={{ width: 110, height: 72, borderRadius: 4, background: color, border: isLight(hex) ? "1px solid #C4CED4" : "none", position: "relative", overflow: "hidden" }}>
        {dark && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "#00843D" }} />}
      </div>
      <div style={{ fontSize: 11, fontWeight: 800, color: "#00205B", marginTop: 6, textTransform: "uppercase" as const, letterSpacing: "0.04em" }}>{name}</div>
      <div style={{ fontSize: 11, color: "#6B7280", fontFamily: "monospace" }}>{hex}</div>
    </div>
  );

  return (
    <div style={{ padding: 40, fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: "#F4F4F2", minHeight: "100%", color: "#00205B" }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: "2.5px", marginBottom: 8 }}>Brand Identity</div>
      <h1 style={{ fontSize: 36, fontWeight: 900, margin: "0 0 6px", letterSpacing: "0.5px", textTransform: "uppercase" as const }}>Color Palette</h1>
      <div style={{ width: 56, height: 4, background: "#00843D", marginBottom: 18 }} />
      <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 32px" }}>The official MLB palette: navy, red, and supporting neutrals</p>

      {/* Primary Navys */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Primary - Navy</div>
        <div style={swatchRow}>
          <Swatch color="#00205B" name="Navy" hex="#00205B" dark />
          <Swatch color="#001138" name="Navy Dark" hex="#001138" dark />
          <Swatch color="#0040A0" name="Navy Light" hex="#0040A0" dark />
          <Swatch color="#00205B" name="Blue" hex="#00205B" dark />
        </div>
      </div>

      {/* Reds */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Accent - Red</div>
        <div style={swatchRow}>
          <Swatch color="#00843D" name="Red" hex="#00843D" />
          <Swatch color="#005C2C" name="Red Dark" hex="#005C2C" />
          <Swatch color="#00A859" name="Red Bright" hex="#00A859" />
        </div>
      </div>

      {/* Neutrals */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Neutrals</div>
        <div style={swatchRow}>
          <Swatch color="#FFFFFF" name="White" hex="#FFFFFF" />
          <Swatch color="#F4F4F2" name="Cream" hex="#F4F4F2" />
          <Swatch color="#C4CED4" name="Silver" hex="#C4CED4" />
          <Swatch color="#6B7280" name="Gray Light" hex="#6B7280" />
          <Swatch color="#29323C" name="Gray" hex="#29323C" />
        </div>
      </div>

      {/* Accent Gold */}
      <div style={sectionStyle}>
        <div style={labelStyle}>Premium Accent</div>
        <div style={swatchRow}>
          <Swatch color="#B7975A" name="Gold" hex="#B7975A" />
        </div>
      </div>

      {/* Usage Notes */}
      <div style={{ background: "#FFFFFF", border: "1px solid #C4CED4", borderTop: "4px solid #00843D", padding: 20, marginTop: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 800, color: "#00843D", textTransform: "uppercase" as const, letterSpacing: 1.5, marginBottom: 8 }}>Usage</div>
        <div style={{ fontSize: 13, color: "#29323C", lineHeight: 1.7 }}>
          Navy anchors headers, sticky nav, and page chrome. Red drives CTAs, alerts, active states, and 3-4px top accents on cards. Cream is the dominant content surface. Silver and gray support secondary type and dividers. Gold is reserved for All-Star, awards, and premium moments.
        </div>
      </div>
    </div>
  );
}

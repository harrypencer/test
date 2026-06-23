import React from "react";

const mlbRed = "#00843D";
const mlbRedBright = "#00A859";
const navyDark = "#00205B";
const white = "#FFFFFF";
const cream = "#F4F4F2";

const headlineFont: React.CSSProperties = {
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  textTransform: "uppercase",
  letterSpacing: "0.04em",
  fontWeight: 900,
};

export default function HeroOption3() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: cream, minHeight: "100vh", color: navyDark }}>
      {/* Top utility bar */}
      <div style={{ background: navyDark, padding: "8px 48px", display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.75)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>
        <div style={{ display: "flex", gap: 24 }}>
          <span>📍 Coventry, West Midlands</span>
          <span>📞 0800 123 4567</span>
          <span>✉️ info@coventrysecurity.co.uk</span>
        </div>
        <span style={{ color: mlbRed }}>SIA Approved Contractor</span>
      </div>

      {/* Sticky main nav: navy with red accent strip below */}
      <nav style={{ position: "sticky", top: 0, zIndex: 10, background: navyDark, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px", borderBottom: `3px solid ${mlbRed}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Shield logo */}
          <div style={{ width: 44, height: 50, background: navyDark, border: `2px solid ${white}`, clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: mlbRed, clipPath: "polygon(0 0, 0 100%, 50% 100%, 100% 0)" }} />
            <span style={{ position: "relative", fontSize: 14, fontWeight: 900, color: white, letterSpacing: "0.05em" }}>CS</span>
          </div>
          <div>
            <div style={{ ...headlineFont, fontSize: 20, color: white }}>Coventry Security</div>
            <div style={{ fontSize: 10, color: mlbRed, fontWeight: 900, letterSpacing: "0.2em", textTransform: "uppercase" }}>Security Group</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 13, fontWeight: 700, color: white, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          <span>Services</span><span>Industries</span><span>About</span><span>Blog</span><span>Careers</span>
        </div>
        <button style={{ background: mlbRed, color: white, border: "none", padding: "12px 24px", fontWeight: 900, fontSize: 13, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Request Callback</button>
      </nav>

      {/* Top Stories style card-grid hero */}
      <div style={{ padding: "32px 48px 48px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 20, borderBottom: `2px solid ${navyDark}`, paddingBottom: 12 }}>
          <h2 style={{ ...headlineFont, fontSize: 28, color: navyDark, margin: 0 }}>
            Top Stories
            <span style={{ display: "inline-block", width: 12, height: 12, background: mlbRed, marginLeft: 12 }} />
          </h2>
          <span style={{ fontSize: 11, fontWeight: 900, color: mlbRed, textTransform: "uppercase", letterSpacing: "0.14em" }}>View All →</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 20, gridTemplateRows: "auto auto" }}>
          {/* Featured story - spans 2 rows */}
          <div style={{ gridRow: "span 2", background: navyDark, color: white, position: "relative", overflow: "hidden", minHeight: 480, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            {/* Image area with navy-to-transparent overlay */}
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, #0A2A55 0%, ${navyDark} 100%)` }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(4,30,66,0.0) 30%, rgba(4,30,66,0.95) 100%)` }} />
            <div style={{ position: "absolute", top: 0, left: 0, height: 4, width: "100%", background: mlbRed }} />
            <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)", fontSize: 120, opacity: 0.2 }}>🔒</div>

            <div style={{ position: "relative", padding: 40, zIndex: 2 }}>
              <div style={{ display: "inline-block", background: mlbRed, color: white, padding: "5px 12px", fontSize: 10, fontWeight: 900, letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 18 }}>Featured</div>
              <div style={{ fontSize: 11, fontWeight: 900, color: mlbRed, letterSpacing: "0.18em", marginBottom: 10, textTransform: "uppercase" }}>Coventry Security · Mission</div>
              <h1 style={{ ...headlineFont, fontSize: 44, color: white, lineHeight: 1.0, margin: 0, marginBottom: 16 }}>
                Your Safety Is<br />Our <span style={{ color: mlbRed }}>Standard</span>
              </h1>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.78)", lineHeight: 1.6, maxWidth: 460, marginBottom: 24 }}>
                Coventry Security combines ex-military expertise with modern technology to deliver unmatched security solutions for UK businesses and communities.
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                <button style={{ background: mlbRed, color: white, border: "none", padding: "14px 26px", fontWeight: 900, fontSize: 13, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Get Protected</button>
                <button style={{ background: "transparent", color: white, border: `2px solid ${white}`, padding: "14px 26px", fontWeight: 900, fontSize: 13, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Story</button>
              </div>
            </div>
          </div>

          {/* Smaller story cards */}
          {[
            { eyebrow: "Compliance", title: "SIA Licensed Officers Across Every Site", body: "Every Coventry Security operative is fully accredited and continuously assessed." },
            { eyebrow: "Technology", title: "AI-Powered CCTV Goes Live This Quarter", body: "Real-time threat detection rolling out to all monitored premises." },
            { eyebrow: "Industries", title: "Now Serving Construction & Logistics", body: "Specialist site security and asset protection across the UK." },
            { eyebrow: "Awards", title: "Named #1 In West Midlands For 2026", body: "Independent rating from the British Security Industry Association." },
          ].map((card, i) => (
            <div key={card.title} style={{ background: white, border: `1px solid #E5E5E5`, borderTop: `4px solid ${mlbRed}`, padding: 22, display: "flex", flexDirection: "column" }}>
              <div style={{ height: 90, background: cream, marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "center", color: "#999", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700 }}>Image</div>
              <div style={{ fontSize: 10, fontWeight: 900, color: mlbRed, letterSpacing: "0.16em", marginBottom: 8, textTransform: "uppercase" }}>{card.eyebrow}</div>
              <h3 style={{ ...headlineFont, fontSize: 15, color: navyDark, margin: 0, marginBottom: 10, lineHeight: 1.2 }}>{card.title}</h3>
              <p style={{ fontSize: 13, color: "#444", lineHeight: 1.5, margin: 0 }}>{card.body}</p>
            </div>
          ))}
        </div>

        {/* Trust badges row */}
        <div style={{ display: "flex", gap: 16, marginTop: 36, padding: "20px 24px", background: white, border: `1px solid #E5E5E5`, borderLeft: `4px solid ${mlbRed}` }}>
          <span style={{ fontSize: 11, fontWeight: 900, color: navyDark, textTransform: "uppercase", letterSpacing: "0.14em" }}>Accredited By:</span>
          {["SIA Licensed", "ISO 27001", "NSI Gold", "BSIA Member"].map((badge) => (
            <div key={badge} style={{ fontSize: 11, fontWeight: 900, color: navyDark, textTransform: "uppercase", letterSpacing: "0.1em", paddingLeft: 16, borderLeft: `1px solid #E5E5E5` }}>
              ✓ {badge}
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar with big tabular numbers */}
      <div style={{ padding: "0 48px 48px" }}>
        <div style={{ background: navyDark, borderTop: `4px solid ${mlbRed}`, display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
          {[
            ["15+", "Years Operating"],
            ["2,000+", "Officers Deployed"],
            ["98%", "Client Retention"],
            ["24/7", "Control Room"],
          ].map(([stat, label], i) => (
            <div key={label} style={{ padding: "32px 24px", textAlign: "center", borderRight: i < 3 ? `1px solid rgba(255,255,255,0.1)` : "none" }}>
              <div style={{ ...headlineFont, fontSize: 40, color: white, fontVariantNumeric: "tabular-nums" }}>{stat}</div>
              <div style={{ fontSize: 11, color: mlbRed, marginTop: 8, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

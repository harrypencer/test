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

export default function HeroOption2() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: white, minHeight: "100vh", color: navyDark }}>
      {/* Sticky nav: navy with red accent strip */}
      <nav style={{ position: "sticky", top: 0, zIndex: 10, background: navyDark, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px", borderBottom: `3px solid ${mlbRed}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Shield-style logo */}
          <div style={{ width: 42, height: 48, background: mlbRed, border: `2px solid ${white}`, clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <span style={{ fontSize: 14, fontWeight: 900, color: white, letterSpacing: "0.05em" }}>CS</span>
          </div>
          <div>
            <div style={{ ...headlineFont, fontSize: 20, color: white }}>Coventry Security</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)", letterSpacing: "0.2em", fontWeight: 700, textTransform: "uppercase" }}>Security Services Ltd</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 13, fontWeight: 700, color: white, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          <span>Home</span><span>Services</span><span>About</span><span>SIA Compliance</span><span>Contact</span>
        </div>
        <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
          <span style={{ fontSize: 14, fontWeight: 900, color: white, fontVariantNumeric: "tabular-nums" }}>0800 123 4567</span>
          <button style={{ background: mlbRed, color: white, border: "none", padding: "10px 20px", fontWeight: 900, fontSize: 12, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Free Assessment</button>
        </div>
      </nav>

      {/* Hero - split layout: navy bar on left with stats, image on right */}
      <div style={{ position: "relative", display: "flex", minHeight: 560 }}>
        {/* Left navy panel */}
        <div style={{ width: "50%", background: navyDark, color: white, padding: "72px 56px", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
          {/* Red accent line */}
          <div style={{ position: "absolute", top: 0, left: 56, width: 64, height: 4, background: mlbRed }} />

          <div style={{ display: "inline-block", background: mlbRed, color: white, padding: "6px 14px", fontSize: 11, fontWeight: 900, letterSpacing: "0.14em", marginBottom: 24, textTransform: "uppercase", alignSelf: "flex-start" }}>West Midlands #1 Rated</div>
          <h1 style={{ ...headlineFont, fontSize: 56, lineHeight: 1.0, margin: 0, marginBottom: 20, color: white }}>
            Professional<br />Security You<br />Can Rely On
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.78)", maxWidth: 460, marginBottom: 36 }}>
            SIA-licensed officers, cutting-edge surveillance, and rapid response teams. Serving businesses, events, and residential clients across the UK.
          </p>
          <div style={{ display: "flex", gap: 12, marginBottom: 48 }}>
            <button style={{ background: mlbRed, color: white, border: "none", padding: "14px 28px", fontWeight: 900, fontSize: 13, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>View Services</button>
            <button style={{ background: "transparent", color: white, border: `2px solid ${white}`, padding: "14px 28px", fontWeight: 900, fontSize: 13, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Watch Video</button>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", borderTop: `1px solid rgba(255,255,255,0.15)`, paddingTop: 24 }}>
            {[["98%", "Retention"], ["2.5K+", "Officers"], ["15", "Years"]].map(([num, label], i) => (
              <div key={label} style={{ flex: 1, paddingRight: 16, borderRight: i < 2 ? `1px solid rgba(255,255,255,0.15)` : "none", paddingLeft: i > 0 ? 16 : 0 }}>
                <div style={{ ...headlineFont, fontSize: 28, color: white, fontVariantNumeric: "tabular-nums" }}>{num}</div>
                <div style={{ fontSize: 10, color: mlbRed, marginTop: 6, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.14em" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right image panel with navy-to-transparent overlay */}
        <div style={{ width: "50%", background: `linear-gradient(135deg, #0A2A55 0%, ${navyDark} 100%)`, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${navyDark} 0%, rgba(4,30,66,0.0) 30%, rgba(4,30,66,0.0) 70%, rgba(4,30,66,0.6) 100%)` }} />
          <div style={{ position: "absolute", top: 24, right: 24, background: mlbRed, color: white, padding: "6px 12px", fontSize: 10, fontWeight: 900, letterSpacing: "0.14em", textTransform: "uppercase" }}>Live Now</div>
          <div style={{ textAlign: "center", color: white, zIndex: 1 }}>
            <div style={{ fontSize: 88, opacity: 0.5 }}>🏟️</div>
            <div style={{ fontSize: 11, color: white, opacity: 0.6, marginTop: 12, textTransform: "uppercase", letterSpacing: "0.14em", fontWeight: 700 }}>Hero Image</div>
          </div>
        </div>
      </div>

      {/* Service cards - white with red top border */}
      <div style={{ background: cream, padding: "72px 48px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ fontSize: 11, fontWeight: 900, color: mlbRed, letterSpacing: "0.18em", marginBottom: 10, textTransform: "uppercase" }}>What We Offer</div>
          <h2 style={{ ...headlineFont, fontSize: 36, color: navyDark, margin: 0, marginBottom: 36 }}>Top Services</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { icon: "👮", title: "Manned Guarding", desc: "SIA-licensed officers for premises, retail, corporate, and construction sites." },
              { icon: "📹", title: "CCTV & Surveillance", desc: "24/7 remote monitoring with AI-powered analytics and instant alerts." },
              { icon: "🚨", title: "Event Security", desc: "Crowd management, access control, and safety planning for events of any scale." },
            ].map((s) => (
              <div key={s.title} style={{ background: white, border: `1px solid #E5E5E5`, padding: 28, borderTop: `4px solid ${mlbRed}`, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ ...headlineFont, fontSize: 18, margin: 0, marginBottom: 10, color: navyDark }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: "#444", margin: 0, marginBottom: 14 }}>{s.desc}</p>
                <div style={{ fontSize: 12, fontWeight: 900, color: mlbRed, textTransform: "uppercase", letterSpacing: "0.12em", cursor: "pointer" }}>Read More →</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

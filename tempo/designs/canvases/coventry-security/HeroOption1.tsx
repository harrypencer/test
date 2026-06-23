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

export default function HeroOption1() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: navyDark, minHeight: "100vh", color: white }}>
      {/* Sticky top nav: dark navy with white text + red accent strip below */}
      <nav style={{ position: "sticky", top: 0, zIndex: 10, background: navyDark, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 48px", borderBottom: `3px solid ${mlbRed}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Shield-style logo: navy with red diagonal */}
          <div style={{ width: 40, height: 46, background: navyDark, border: `2px solid ${white}`, clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: mlbRed, clipPath: "polygon(0 0, 40% 0, 100% 100%, 60% 100%)" }} />
            <span style={{ position: "relative", fontSize: 14, fontWeight: 900, color: white, letterSpacing: "0.05em" }}>CS</span>
          </div>
          <span style={{ ...headlineFont, fontSize: 20, color: white }}>Coventry Security</span>
        </div>
        <div style={{ display: "flex", gap: 32, fontSize: 13, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: white }}>
          <span>Services</span><span>About</span><span>Careers</span><span>Contact</span>
        </div>
        <button style={{ background: mlbRed, color: white, border: "none", padding: "12px 24px", fontWeight: 900, fontSize: 13, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em" }}>Get a Quote</button>
      </nav>

      {/* Full-bleed hero with navy-to-transparent overlay */}
      <div style={{ position: "relative", padding: "96px 48px 80px", background: `linear-gradient(180deg, ${navyDark} 0%, #0A2A55 60%, ${navyDark} 100%)`, overflow: "hidden" }}>
        {/* Red accent line */}
        <div style={{ position: "absolute", top: 0, left: 48, width: 80, height: 4, background: mlbRed }} />

        <div style={{ display: "flex", alignItems: "center", gap: 60, maxWidth: 1280, margin: "0 auto" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 900, color: mlbRed, letterSpacing: "0.18em", marginBottom: 18, textTransform: "uppercase" }}>Trusted UK Security Since 2009</div>
            <h1 style={{ ...headlineFont, fontSize: 64, lineHeight: 1.0, margin: 0, marginBottom: 28, color: white }}>
              Protecting What<br />Matters Most<span style={{ color: mlbRed }}>.</span>
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,0.78)", maxWidth: 480, marginBottom: 36, fontWeight: 400 }}>
              From corporate offices to live events, Coventry Security delivers elite manned guarding, CCTV monitoring, and risk consultancy across the Midlands and beyond.
            </p>
            <div style={{ display: "flex", gap: 14 }}>
              <button style={{ background: mlbRed, color: white, border: "none", padding: "16px 32px", fontWeight: 900, fontSize: 14, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Services</button>
              <button style={{ background: "transparent", color: white, border: `2px solid ${white}`, padding: "16px 32px", fontWeight: 900, fontSize: 14, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em" }}>Call Us Now</button>
            </div>

            {/* Stat tiles with big tabular numbers */}
            <div style={{ display: "flex", gap: 0, marginTop: 56, borderTop: `1px solid rgba(255,255,255,0.15)`, paddingTop: 28 }}>
              {[["500+", "Clients Protected"], ["24/7", "Monitoring"], ["SIA", "Licensed"]].map(([num, label], i) => (
                <div key={label} style={{ flex: 1, paddingRight: 24, borderRight: i < 2 ? `1px solid rgba(255,255,255,0.15)` : "none", paddingLeft: i > 0 ? 24 : 0 }}>
                  <div style={{ ...headlineFont, fontSize: 36, color: white, fontVariantNumeric: "tabular-nums", letterSpacing: "0.02em" }}>{num}</div>
                  <div style={{ fontSize: 11, color: mlbRed, marginTop: 6, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.12em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <div style={{ width: 460, height: 460, background: `linear-gradient(135deg, ${navyDark} 0%, #0A2A55 100%)`, border: `2px solid rgba(255,255,255,0.12)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
              {/* Navy-to-transparent overlay */}
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(4,30,66,0.0) 0%, rgba(4,30,66,0.85) 100%)` }} />
              <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 4, background: mlbRed }} />
              <div style={{ position: "absolute", bottom: 24, left: 24, zIndex: 2 }}>
                <div style={{ fontSize: 10, fontWeight: 900, color: mlbRed, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 6 }}>Featured</div>
                <div style={{ ...headlineFont, fontSize: 22, color: white, lineHeight: 1.1 }}>On Patrol<br />Across The Midlands</div>
              </div>
              <div style={{ textAlign: "center", zIndex: 1, opacity: 0.35 }}>
                <div style={{ fontSize: 72 }}>🛡️</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: white, textTransform: "uppercase", letterSpacing: "0.12em", marginTop: 8 }}>Hero Image Placeholder</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

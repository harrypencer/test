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

const services = [
  { icon: "👮", title: "Manned Guarding", desc: "SIA-licensed officers providing static and mobile patrols for commercial, retail, and industrial sites.", tag: "Most Popular" },
  { icon: "📹", title: "CCTV Monitoring", desc: "24/7 remote surveillance with AI-powered threat detection and real-time incident response.", tag: null },
  { icon: "🚨", title: "Alarm Response", desc: "Rapid mobile response units dispatched within minutes of alarm activation across the West Midlands.", tag: null },
  { icon: "🏟️", title: "Event Security", desc: "Crowd management, access control, and safety planning for concerts, festivals, and sporting events.", tag: "Speciality" },
  { icon: "🔑", title: "Key Holding", desc: "Secure key holding and lock-up/unlock services for commercial properties. Full audit trail included.", tag: null },
  { icon: "📋", title: "Risk Consultancy", desc: "Comprehensive security audits, threat assessments, and bespoke protection strategies for your business.", tag: null },
];

export default function ServicesPage() {
  return (
    <div style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif", background: cream, minHeight: "100vh", color: navyDark }}>
      {/* Sticky nav: navy with red accent strip */}
      <nav style={{ position: "sticky", top: 0, zIndex: 10, background: navyDark, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px", borderBottom: `3px solid ${mlbRed}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Shield logo */}
          <div style={{ width: 40, height: 46, background: navyDark, border: `2px solid ${white}`, clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, background: mlbRed, clipPath: "polygon(0 0, 40% 0, 100% 100%, 60% 100%)" }} />
            <span style={{ position: "relative", fontSize: 13, fontWeight: 900, color: white, letterSpacing: "0.05em" }}>CS</span>
          </div>
          <span style={{ ...headlineFont, fontSize: 20, color: white }}>Coventry Security</span>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 13, fontWeight: 700, color: white, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          <span>Home</span>
          <span style={{ color: mlbRed, borderBottom: `2px solid ${mlbRed}`, paddingBottom: 4 }}>Services</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <button style={{ background: mlbRed, color: white, border: "none", padding: "10px 22px", fontWeight: 900, fontSize: 12, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontVariantNumeric: "tabular-nums" }}>0800 123 4567</button>
      </nav>

      {/* Header - dark navy with image-forward feel */}
      <div style={{ background: navyDark, padding: "72px 48px 60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(4,30,66,0.0) 0%, rgba(4,30,66,1) 100%)` }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 900, color: mlbRed, letterSpacing: "0.2em", marginBottom: 14, textTransform: "uppercase" }}>What We Do</div>
          <h1 style={{ ...headlineFont, fontSize: 52, color: white, margin: 0, marginBottom: 16 }}>Our Security Services</h1>
          <div style={{ width: 60, height: 4, background: mlbRed, margin: "0 auto 20px" }} />
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.75)", maxWidth: 560, margin: "0 auto", lineHeight: 1.6 }}>Comprehensive protection solutions tailored for UK businesses, from one-off events to long-term contracts.</p>
        </div>
      </div>

      {/* Services grid - white cards with red top borders */}
      <div style={{ padding: "56px 48px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 1280, margin: "0 auto" }}>
        {services.map((s) => (
          <div key={s.title} style={{ background: white, border: `1px solid #E5E5E5`, borderTop: `4px solid ${mlbRed}`, padding: 32, position: "relative", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            {s.tag && (
              <div style={{ position: "absolute", top: 0, right: 0, background: mlbRed, color: white, fontSize: 10, fontWeight: 900, padding: "5px 12px", letterSpacing: "0.14em", textTransform: "uppercase" }}>{s.tag}</div>
            )}
            <div style={{ width: 56, height: 56, background: cream, border: `2px solid ${navyDark}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, marginBottom: 22 }}>{s.icon}</div>
            <div style={{ fontSize: 10, fontWeight: 900, color: mlbRed, letterSpacing: "0.16em", marginBottom: 8, textTransform: "uppercase" }}>Service</div>
            <h3 style={{ ...headlineFont, fontSize: 20, margin: 0, marginBottom: 12, color: navyDark }}>{s.title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: "#444", margin: 0, marginBottom: 22 }}>{s.desc}</p>
            <div style={{ fontSize: 12, fontWeight: 900, color: mlbRed, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.12em" }}>Learn More →</div>
          </div>
        ))}
      </div>

      {/* CTA Banner */}
      <div style={{ margin: "0 48px 56px", maxWidth: 1280, marginLeft: "auto", marginRight: "auto" }}>
        <div style={{ background: navyDark, borderTop: `4px solid ${mlbRed}`, padding: "44px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 900, color: mlbRed, letterSpacing: "0.18em", marginBottom: 10, textTransform: "uppercase" }}>Custom Solution</div>
            <h2 style={{ ...headlineFont, fontSize: 28, color: white, margin: 0, marginBottom: 8 }}>Need A Bespoke Security Package?</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", margin: 0 }}>Our team will design a tailored package for your specific requirements.</p>
          </div>
          <button style={{ background: mlbRed, color: white, border: "none", padding: "16px 32px", fontWeight: 900, fontSize: 14, cursor: "pointer", whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.1em" }}>Book Free Consultation</button>
        </div>
      </div>
    </div>
  );
}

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

export default function ContactPage() {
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
          <span>Services</span>
          <span>About</span>
          <span style={{ color: mlbRed, borderBottom: `2px solid ${mlbRed}`, paddingBottom: 4 }}>Contact</span>
        </div>
      </nav>

      {/* Hero strip - red accent bar feel */}
      <div style={{ background: navyDark, padding: "56px 48px 48px", textAlign: "center", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 80, height: 4, background: mlbRed }} />
        <div style={{ fontSize: 11, fontWeight: 900, color: mlbRed, letterSpacing: "0.2em", marginBottom: 12, textTransform: "uppercase" }}>Reach Out</div>
        <h1 style={{ ...headlineFont, fontSize: 44, color: white, margin: 0, marginBottom: 12 }}>Get In Touch</h1>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.78)", margin: 0 }}>Free security assessment for all new enquiries.</p>
      </div>

      <div style={{ padding: "48px", display: "flex", gap: 28, maxWidth: 1180, margin: "0 auto" }}>
        {/* Form */}
        <div style={{ flex: 2, background: white, borderTop: `4px solid ${mlbRed}`, border: `1px solid #E5E5E5`, padding: 40, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <div style={{ fontSize: 11, fontWeight: 900, color: mlbRed, letterSpacing: "0.2em", marginBottom: 8, textTransform: "uppercase" }}>Quote Form</div>
          <h2 style={{ ...headlineFont, fontSize: 26, margin: 0, marginBottom: 28, color: navyDark }}>Request A Quote</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {["Full Name", "Company Name", "Email Address", "Phone Number"].map((label) => (
              <div key={label}>
                <div style={{ fontSize: 11, fontWeight: 900, color: navyDark, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.12em" }}>{label}</div>
                <div style={{ background: cream, border: "1px solid #E5E5E5", padding: "12px 14px", fontSize: 14, color: "#999" }}>Enter {label.toLowerCase()}</div>
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 900, color: navyDark, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.12em" }}>Service Required</div>
            <div style={{ background: cream, border: "1px solid #E5E5E5", padding: "12px 14px", fontSize: 14, color: "#999", display: "flex", justifyContent: "space-between" }}>
              <span>Select a service</span><span>▾</span>
            </div>
          </div>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 11, fontWeight: 900, color: navyDark, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.12em" }}>Additional Details</div>
            <div style={{ background: cream, border: "1px solid #E5E5E5", padding: "12px 14px", fontSize: 14, color: "#999", height: 80 }}>Describe your security requirements...</div>
          </div>
          <button style={{ background: mlbRed, color: white, border: "none", padding: "16px 32px", fontWeight: 900, fontSize: 14, cursor: "pointer", width: "100%", textTransform: "uppercase", letterSpacing: "0.12em" }}>Submit Enquiry</button>
        </div>

        {/* Sidebar */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ background: navyDark, borderTop: `4px solid ${mlbRed}`, padding: 28, color: white }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: mlbRed, letterSpacing: "0.2em", marginBottom: 8, textTransform: "uppercase" }}>Reach Us</div>
            <h3 style={{ ...headlineFont, fontSize: 18, margin: 0, marginBottom: 18, color: white }}>Contact Details</h3>
            {[
              ["📞", "0800 123 4567"],
              ["✉️", "info@coventrysecurity.co.uk"],
              ["📍", "Unit 4, Arena Business Park\nCoventry, CV6 6BQ"],
            ].map(([icon, text]) => (
              <div key={text} style={{ display: "flex", gap: 12, marginBottom: 14, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>
                <span>{icon}</span>
                <span style={{ whiteSpace: "pre-line", fontWeight: 600 }}>{text}</span>
              </div>
            ))}
          </div>

          <div style={{ background: white, borderTop: `4px solid ${mlbRed}`, border: `1px solid #E5E5E5`, padding: 28, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: mlbRed, letterSpacing: "0.2em", marginBottom: 8, textTransform: "uppercase" }}>Schedule</div>
            <h3 style={{ ...headlineFont, fontSize: 18, margin: 0, marginBottom: 18, color: navyDark }}>Operating Hours</h3>
            {[
              ["Control Room", "24/7/365"],
              ["Head Office", "Mon-Fri 08:00-18:00"],
              ["Emergency Line", "Always Available"],
            ].map(([label, time]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #F0F0F0" }}>
                <span style={{ color: "#444", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700 }}>{label}</span>
                <span style={{ fontWeight: 900, color: navyDark, fontVariantNumeric: "tabular-nums" }}>{time}</span>
              </div>
            ))}
          </div>

          {/* Emergency alert tile - bold red */}
          <div style={{ background: mlbRed, padding: 28, color: white, textAlign: "center", borderTop: `4px solid ${navyDark}` }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🚨</div>
            <div style={{ fontSize: 11, fontWeight: 900, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.2em", color: "rgba(255,255,255,0.9)" }}>Emergency?</div>
            <div style={{ ...headlineFont, fontSize: 28, color: white, fontVariantNumeric: "tabular-nums" }}>0800 999 0000</div>
            <div style={{ fontSize: 11, marginTop: 6, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.16em", color: "rgba(255,255,255,0.85)" }}>24/7 Rapid Response</div>
          </div>
        </div>
      </div>
    </div>
  );
}

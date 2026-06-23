import React, { useState } from "react";

const MLB_NAVY = "#00205B";
const MLB_NAVY_DARK = "#001138";
const MLB_RED = "#00843D";
const MLB_RED_DARK = "#005C2C";
const MLB_CREAM = "#F4F4F2";
const MLB_GOLD = "#B7975A";
const MLB_GRAY = "#29323C";
const MLB_GRAY_LIGHT = "#6B7280";
const MLB_SILVER = "#C4CED4";
const FONT_STACK = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const events = [
  { name: "3.0 Men's Doubles", day: "Friday", fee: "$15", spots: "6 spots left", selected: true },
  { name: "3.5 Men's Doubles", day: "Friday", fee: "$15", spots: "2 spots left", selected: false },
  { name: "3.0 Mixed Doubles", day: "Saturday", fee: "$15", spots: "10 spots left", selected: true },
  { name: "4.0 Mixed Doubles", day: "Saturday", fee: "$15", spots: "Full", selected: false },
];

export function PlayerRegistration() {
  const [step, setStep] = useState(2);
  const [partnerMode, setPartnerMode] = useState<"have" | "need">("have");
  const [partnerSearch, setPartnerSearch] = useState("Sarah M");

  return (
    <div style={{ fontFamily: FONT_STACK, background: MLB_CREAM, minHeight: "100vh" }}>
      {/* Top Nav */}
      <div style={{ background: MLB_NAVY, borderBottom: `4px solid ${MLB_RED}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <img src="/logos/pbfocus-logo.png" alt="PB Focus" style={{ height: 28, filter: "brightness(0) invert(1)" }} />
        <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Register</span>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: 28 }}>
        {/* Tournament Header */}
        <div style={{ background: MLB_NAVY, color: "#fff", borderTop: `4px solid ${MLB_RED}`, padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src="/logos/excel-pickleball-alt.png" alt="Excel Pickleball" style={{ height: 48, filter: "brightness(0) invert(1)" }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: MLB_GOLD, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontFamily: FONT_STACK }}>Featured Event</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>6th Annual Commissioner's Cup</div>
              <div style={{ fontSize: 11, color: MLB_SILVER, marginTop: 6, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>Apr 24-25, 2026 - Sunset Park Pickleball Complex</div>
            </div>
            <div style={{ marginLeft: "auto", textAlign: "right" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: MLB_RED, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>$0.00</div>
              <div style={{ fontSize: 9, color: MLB_SILVER, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 4 }}>Includes T-Shirt + Lunch</div>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div style={{ display: "flex", gap: 0, marginBottom: 28, background: "#fff", border: "1px solid #E5E7EB", padding: "20px 24px" }}>
          {["Select Events", "Partner Selection", "Review & Pay"].map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
              <div style={{
                width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, fontWeight: 900, fontFamily: FONT_STACK,
                background: i < step ? MLB_RED : i === step ? MLB_NAVY : "#E5E7EB",
                color: i < step || i === step ? "#fff" : MLB_GRAY_LIGHT,
                marginBottom: 8, fontVariantNumeric: "tabular-nums"
              }}>{i + 1}</div>
              <div style={{ fontSize: 10, fontWeight: 900, color: i <= step ? MLB_NAVY : MLB_GRAY_LIGHT, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>{s}</div>
              {i < 2 && <div style={{ position: "absolute", top: 18, left: "60%", right: "-40%", height: 2, background: i < step ? MLB_RED : "#E5E7EB" }} />}
            </div>
          ))}
        </div>

        {/* Step 2: Partner Selection */}
        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: `2px solid ${MLB_NAVY}`, background: MLB_CREAM }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontFamily: FONT_STACK }}>Step 2 of 3</div>
            <h3 style={{ fontSize: 20, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Partner Selection</h3>
            <p style={{ fontSize: 12, color: MLB_GRAY_LIGHT, margin: "8px 0 0", fontWeight: 600 }}>Select a partner for each doubles event you've registered for.</p>
          </div>

          {/* Event: 3.0 Men's Doubles */}
          <div style={{ padding: 24, borderBottom: "1px solid #E5E7EB" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
              <span style={{ fontSize: 16, fontWeight: 900, color: MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK }}>3.0 Men's Doubles</span>
              <span style={{ background: MLB_NAVY, color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Friday</span>
              <span style={{ background: MLB_RED, color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK, marginLeft: "auto" }}>Partner Required</span>
            </div>

            {/* Partner Mode Toggle */}
            <div style={{ display: "flex", gap: 0, marginBottom: 18, width: "fit-content" }}>
              <button onClick={() => setPartnerMode("have")} style={{
                padding: "10px 22px", fontSize: 11, fontWeight: 900, border: "none", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK,
                background: partnerMode === "have" ? MLB_RED : "#fff",
                color: partnerMode === "have" ? "#fff" : MLB_NAVY,
                border: `1px solid ${partnerMode === "have" ? MLB_RED : MLB_NAVY}`,
              }}>I Have a Partner</button>
              <button onClick={() => setPartnerMode("need")} style={{
                padding: "10px 22px", fontSize: 11, fontWeight: 900, border: "none", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK,
                background: partnerMode === "need" ? MLB_RED : "#fff",
                color: partnerMode === "need" ? "#fff" : MLB_NAVY,
                border: `1px solid ${partnerMode === "need" ? MLB_RED : MLB_NAVY}`,
                borderLeft: "none",
              }}>I Need a Partner</button>
            </div>

            {partnerMode === "have" && (
              <div>
                <div style={{ position: "relative", marginBottom: 14 }}>
                  <input
                    type="text" value={partnerSearch} onChange={e => setPartnerSearch(e.target.value)}
                    placeholder="Search by name, email, or phone..."
                    style={{ width: "100%", padding: "12px 14px", border: `2px solid ${MLB_NAVY}`, fontSize: 13, outline: "none", fontFamily: FONT_STACK, fontWeight: 600, color: MLB_NAVY }}
                  />
                </div>
                {/* Search Results */}
                <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
                  {[
                    { name: "Sarah Mitchell", skill: "3.0", email: "s.mitchell@email.com", phone: "(702) 555-1234" },
                    { name: "Sarah Martinez", skill: "3.0", email: "smartinez@email.com", phone: "(702) 555-5678" },
                  ].map((p, i) => (
                    <div key={i} style={{
                      padding: "12px 16px", display: "flex", alignItems: "center", gap: 14, cursor: "pointer",
                      borderBottom: i === 0 ? "1px solid #E5E7EB" : "none",
                      background: i === 0 ? MLB_NAVY : "transparent",
                      borderLeft: i === 0 ? `4px solid ${MLB_RED}` : "4px solid transparent"
                    }}>
                      <div style={{ width: 40, height: 40, background: i === 0 ? MLB_RED : MLB_SILVER, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: "#fff", fontFamily: FONT_STACK, letterSpacing: "0.04em" }}>
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 900, color: i === 0 ? "#fff" : MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: i === 0 ? MLB_SILVER : MLB_GRAY_LIGHT, fontWeight: 600 }}>{p.email}</div>
                      </div>
                      <span style={{ background: i === 0 ? MLB_GOLD : MLB_NAVY, color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Skill {p.skill}</span>
                      {i === 0 && <span style={{ background: MLB_RED, color: "#fff", fontSize: 9, fontWeight: 900, padding: "5px 12px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Selected</span>}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 10, background: MLB_NAVY, padding: "10px 14px", borderLeft: `4px solid ${MLB_RED}` }}>
                  <span style={{ color: "#fff", fontWeight: 900, fontSize: 14 }}>&#10003;</span>
                  <span style={{ fontSize: 11, color: "#fff", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Partner Confirmed: Sarah Mitchell (3.0)</span>
                </div>
              </div>
            )}

            {partnerMode === "need" && (
              <div style={{ background: MLB_NAVY, color: "#fff", padding: 20, borderLeft: `4px solid ${MLB_RED}` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: MLB_GOLD, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6, fontFamily: FONT_STACK }}>Partner Pool</div>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#fff", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK }}>You'll be added to the partner pool</div>
                <div style={{ fontSize: 12, color: MLB_SILVER, lineHeight: 1.5, fontWeight: 500 }}>Tournament staff will match you with an available partner at your skill level. You'll be notified by email and SMS once matched.</div>
              </div>
            )}
          </div>

          {/* Event: 3.0 Mixed Doubles */}
          <div style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
              <span style={{ fontSize: 16, fontWeight: 900, color: MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK }}>3.0 Mixed Doubles</span>
              <span style={{ background: MLB_NAVY, color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Saturday</span>
              <span style={{ background: "#047857", color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK, marginLeft: "auto" }}>Partner Confirmed</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, background: MLB_CREAM, padding: "12px 16px", border: "1px solid #E5E7EB", borderLeft: `4px solid ${MLB_RED}` }}>
              <div style={{ width: 40, height: 40, background: MLB_NAVY, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 900, color: "#fff", fontFamily: FONT_STACK }}>JR</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 900, color: MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK }}>Jessica Rodriguez</div>
                <div style={{ fontSize: 11, color: MLB_GRAY_LIGHT, fontWeight: 600 }}>j.rodriguez@email.com</div>
              </div>
              <span style={{ background: MLB_NAVY, color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 10px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Skill 3.0</span>
              <button style={{ marginLeft: "auto", background: "#fff", border: `1px solid ${MLB_NAVY}`, padding: "6px 12px", fontSize: 10, cursor: "pointer", color: MLB_NAVY, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Change Partner</button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
          <button style={{ background: "#fff", border: `1px solid ${MLB_NAVY}`, padding: "12px 26px", fontSize: 12, fontWeight: 900, cursor: "pointer", color: MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Back to Events</button>
          <button style={{ background: MLB_RED, color: "#fff", border: "none", padding: "12px 28px", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Continue to Review</button>
        </div>
      </div>
    </div>
  );
}

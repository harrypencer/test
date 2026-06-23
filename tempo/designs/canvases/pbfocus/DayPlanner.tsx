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

const courts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
const timeSlots = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "1:00", "1:30"];

const brackets = [
  { name: "3.0 Men's Doubles", color: "#00205B", courts: [1, 2, 3], start: 0, end: 3, teams: 12, pools: 2 },
  { name: "3.5 Men's Doubles", color: "#00205B", courts: [4, 5, 6], start: 0, end: 4, teams: 16, pools: 2 },
  { name: "4.0 Mixed Doubles", color: "#00843D", courts: [7, 8, 9, 10], start: 0, end: 5, teams: 20, pools: 3 },
  { name: "3.0 Women's Doubles", color: "#005C2C", courts: [11, 12, 14], start: 1, end: 4, teams: 10, pools: 2 },
  { name: "4.5 Men's Doubles", color: "#B7975A", courts: [15, 16, 17], start: 2, end: 6, teams: 14, pools: 2 },
  { name: "3.5 Mixed Doubles", color: "#0040A0", courts: [18, 19, 20, 21], start: 3, end: 7, teams: 18, pools: 3 },
  { name: "Senior 50+ Doubles", color: "#29323C", courts: [22, 23, 24], start: 5, end: 9, teams: 8, pools: 1 },
];

export function DayPlanner() {
  const [selectedDay, setSelectedDay] = useState("Saturday");
  const [showWhatIf, setShowWhatIf] = useState(false);

  return (
    <div style={{ fontFamily: FONT_STACK, background: MLB_CREAM, minHeight: "100vh" }}>
      {/* Top Nav */}
      <div style={{ background: MLB_NAVY, borderBottom: `4px solid ${MLB_RED}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <img src="/logos/pbfocus-logo.png" alt="PB Focus" style={{ height: 28, filter: "brightness(0) invert(1)" }} />
        <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Day Planner</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <button style={{ background: showWhatIf ? MLB_GOLD : "transparent", border: `1px solid ${showWhatIf ? MLB_GOLD : "rgba(255,255,255,0.3)"}`, borderRadius: 2, padding: "8px 14px", fontSize: 11, cursor: "pointer", color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }} onClick={() => setShowWhatIf(!showWhatIf)}>
            What-If {showWhatIf ? "On" : "Off"}
          </button>
          <button style={{ background: MLB_RED, color: "#fff", border: "none", borderRadius: 2, padding: "8px 16px", fontSize: 11, cursor: "pointer", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>
            Auto-Optimize
          </button>
          <button style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.3)", borderRadius: 2, padding: "8px 14px", fontSize: 11, cursor: "pointer", color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>
            Export PDF
          </button>
        </div>
      </div>

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div style={{ width: 220, background: "#fff", borderRight: "1px solid #E5E7EB", padding: "20px 0", minHeight: "calc(100vh - 53px)" }}>
          <div style={{ padding: "0 16px", marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10, fontFamily: FONT_STACK }}>Tournament</div>
            <img src="/logos/excel-pickleball-alt.png" alt="Excel Pickleball" style={{ height: 32, marginBottom: 8 }} />
            <div style={{ fontSize: 14, fontWeight: 900, color: MLB_NAVY, fontFamily: FONT_STACK, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1.1 }}>6th Annual Commissioner's Cup</div>
            <div style={{ fontSize: 11, color: MLB_GRAY_LIGHT, marginTop: 4, fontWeight: 600, letterSpacing: "0.04em" }}>APR 24-25, 2026</div>
          </div>

          <div style={{ padding: "0 16px", marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10, fontFamily: FONT_STACK }}>Day</div>
            {["Friday", "Saturday"].map(day => (
              <div key={day} onClick={() => setSelectedDay(day)} style={{ padding: "10px 12px", cursor: "pointer", marginBottom: 2, background: selectedDay === day ? MLB_NAVY : "transparent", color: selectedDay === day ? "#fff" : MLB_NAVY, fontWeight: selectedDay === day ? 900 : 600, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: FONT_STACK, borderLeft: selectedDay === day ? `4px solid ${MLB_RED}` : "4px solid transparent" }}>
                {day}
              </div>
            ))}
          </div>

          <div style={{ padding: "0 16px", marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10, fontFamily: FONT_STACK }}>Brackets ({brackets.length})</div>
            {brackets.map(b => (
              <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", fontSize: 12, color: MLB_NAVY, borderBottom: "1px solid #F3F4F6", fontFamily: FONT_STACK }}>
                <div style={{ width: 4, height: 18, background: b.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontWeight: 600 }}>{b.name}</span>
                <span style={{ color: MLB_GRAY_LIGHT, fontSize: 11, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{b.teams}T</span>
              </div>
            ))}
          </div>

          <div style={{ padding: "0 16px" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 10, fontFamily: FONT_STACK }}>Summary</div>
            <div style={{ background: MLB_NAVY, color: "#fff", padding: 14, fontSize: 12, fontFamily: FONT_STACK }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ color: MLB_SILVER, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: 10, fontWeight: 600 }}>Total Courts</span><span style={{ fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>24</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ color: MLB_SILVER, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: 10, fontWeight: 600 }}>Active Brackets</span><span style={{ fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>7</span></div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ color: MLB_SILVER, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: 10, fontWeight: 600 }}>Total Teams</span><span style={{ fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>98</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: MLB_SILVER, textTransform: "uppercase", letterSpacing: "0.06em", fontSize: 10, fontWeight: 600 }}>End Time</span><span style={{ fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>1:30 PM</span></div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div style={{ flex: 1, padding: 24, overflow: "auto" }}>
          {/* Schedule Header */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6, fontFamily: FONT_STACK }}>Schedule</div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <h2 style={{ fontSize: 28, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.04em", fontFamily: FONT_STACK, lineHeight: 1 }}>{selectedDay} Schedule</h2>
              <div style={{ width: 48, height: 4, background: MLB_RED }} />
              <span style={{ background: MLB_NAVY, color: "#fff", fontSize: 10, fontWeight: 900, padding: "4px 10px", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>24 Courts</span>
              <span style={{ background: MLB_NAVY, color: "#fff", fontSize: 10, fontWeight: 900, padding: "4px 10px", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>98 Teams</span>
              {showWhatIf && <span style={{ background: MLB_RED, color: "#fff", fontSize: 10, fontWeight: 900, padding: "4px 10px", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>What-If Active</span>}
            </div>
          </div>

          {/* Grid */}
          <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
            {/* Time header */}
            <div style={{ display: "flex", borderBottom: `2px solid ${MLB_NAVY}`, background: MLB_NAVY }}>
              <div style={{ width: 70, minWidth: 70, padding: "12px 8px", fontSize: 10, fontWeight: 900, color: "#fff", textAlign: "center", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Court</div>
              {timeSlots.map(t => (
                <div key={t} style={{ flex: 1, padding: "12px 4px", fontSize: 11, fontWeight: 900, color: "#fff", textAlign: "center", borderLeft: "1px solid rgba(255,255,255,0.1)", fontVariantNumeric: "tabular-nums", fontFamily: FONT_STACK }}>{t}</div>
              ))}
            </div>

            {/* Court rows */}
            {courts.map((court, ci) => (
              <div key={court} style={{ display: "flex", borderBottom: ci < courts.length - 1 ? "1px solid #F3F4F6" : "none", background: ci % 2 === 0 ? "#fff" : MLB_CREAM }}>
                <div style={{ width: 70, minWidth: 70, padding: "8px", fontSize: 14, fontWeight: 900, color: MLB_NAVY, textAlign: "center", background: MLB_NAVY, color: "#fff", borderRight: `2px solid ${MLB_RED}`, display: "flex", alignItems: "center", justifyContent: "center", fontVariantNumeric: "tabular-nums", fontFamily: FONT_STACK }}>
                  {court}
                </div>
                <div style={{ flex: 1, display: "flex", position: "relative", height: 38 }}>
                  {timeSlots.map((_, ti) => (
                    <div key={ti} style={{ flex: 1, borderLeft: "1px solid #E5E7EB" }} />
                  ))}
                  {/* Bracket blocks */}
                  {brackets.filter(b => b.courts.includes(court)).map(b => {
                    const leftPct = (b.start / timeSlots.length) * 100;
                    const widthPct = ((b.end - b.start) / timeSlots.length) * 100;
                    return (
                      <div key={b.name} style={{
                        position: "absolute", top: 4, bottom: 4,
                        left: `${leftPct}%`, width: `${widthPct}%`,
                        background: b.color, borderLeft: `4px solid ${MLB_RED}`,
                        display: "flex", alignItems: "center", paddingLeft: 8,
                        fontSize: 10, fontWeight: 900, color: "#fff", overflow: "hidden", whiteSpace: "nowrap",
                        cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: FONT_STACK
                      }}>
                        {b.name}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Conflict Alert */}
          {showWhatIf && (
            <div style={{ marginTop: 18, background: "#fff", border: "1px solid #E5E7EB", borderTop: `4px solid ${MLB_RED}`, padding: 16, display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ background: MLB_RED, color: "#fff", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, fontFamily: FONT_STACK }}>!</div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontFamily: FONT_STACK }}>What-If Scenario</div>
                <div style={{ fontSize: 14, fontWeight: 900, color: MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK }}>Remove 1 team from 3.0 Men's Doubles</div>
                <div style={{ fontSize: 12, color: MLB_GRAY_LIGHT, marginTop: 6, lineHeight: 1.5 }}>Pool 2 drops to 5 teams (2 courts). Court 3 becomes available at 9:00 AM. 3.5 Mixed Doubles could start 30 min earlier.</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

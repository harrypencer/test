import React from "react";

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

const winnersBracket = [
  // Round 1
  [
    { t1: "Team A", t2: "Team B", s1: 15, s2: 11, round: 1, match: 1 },
    { t1: "Team C", t2: "Team D", s1: 8, s2: 15, round: 1, match: 2 },
    { t1: "Team E", t2: "Team F", s1: 15, s2: 13, round: 1, match: 3 },
    { t1: "Team G", t2: "Team H", s1: 12, s2: 15, round: 1, match: 4 },
  ],
  // Round 2
  [
    { t1: "Team A", t2: "Team D", s1: 15, s2: 9, round: 2, match: 5 },
    { t1: "Team E", t2: "Team H", s1: 11, s2: 15, round: 2, match: 6 },
  ],
  // Winners Final
  [
    { t1: "Team A", t2: "Team H", s1: null, s2: null, round: 3, match: 7 },
  ],
];

const losersBracket = [
  [
    { t1: "Team B", t2: "Team C", s1: 15, s2: 10, round: 1, match: "L1" },
    { t1: "Team F", t2: "Team G", s1: 9, s2: 15, round: 1, match: "L2" },
  ],
  [
    { t1: "Team B", t2: "Team D", s1: 15, s2: 12, round: 2, match: "L3" },
    { t1: "Team G", t2: "Team E", s1: null, s2: null, round: 2, match: "L4" },
  ],
  [
    { t1: "TBD", t2: "TBD", s1: null, s2: null, round: 3, match: "L5" },
  ],
];

function MatchCard({ t1, t2, s1, s2, match }: { t1: string; t2: string; s1: number | null; s2: number | null; match: number | string; isWinner?: boolean }) {
  const done = s1 !== null && s2 !== null;
  const w1 = done && (s1 ?? 0) > (s2 ?? 0);
  const w2 = done && (s2 ?? 0) > (s1 ?? 0);

  return (
    <div style={{
      background: "#fff", border: `1px solid ${MLB_SILVER}`, borderTop: `3px solid ${MLB_RED}`, width: 190,
      overflow: "hidden", boxShadow: "0 2px 4px rgba(4,30,66,0.08)", fontFamily: FONT_STACK
    }}>
      <div style={{ background: MLB_NAVY, padding: "5px 10px", fontSize: 9, color: "#fff", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em" }}>
        Match {match}
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px",
        borderBottom: "1px solid #F3F4F6",
        background: w1 ? MLB_NAVY : "transparent",
        borderLeft: w1 ? `4px solid ${MLB_RED}` : "4px solid transparent"
      }}>
        <span style={{ fontSize: 12, fontWeight: w1 ? 900 : 600, color: w1 ? "#fff" : MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.04em" }}>{t1}</span>
        <span style={{ fontSize: 16, fontWeight: 900, color: w1 ? "#fff" : MLB_GRAY_LIGHT, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{s1 ?? "-"}</span>
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px",
        background: w2 ? MLB_NAVY : "transparent",
        borderLeft: w2 ? `4px solid ${MLB_RED}` : "4px solid transparent"
      }}>
        <span style={{ fontSize: 12, fontWeight: w2 ? 900 : 600, color: w2 ? "#fff" : MLB_NAVY, textTransform: "uppercase", letterSpacing: "0.04em" }}>{t2}</span>
        <span style={{ fontSize: 16, fontWeight: 900, color: w2 ? "#fff" : MLB_GRAY_LIGHT, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>{s2 ?? "-"}</span>
      </div>
    </div>
  );
}

export function DoubleElimination() {
  return (
    <div style={{ fontFamily: FONT_STACK, background: MLB_CREAM, minHeight: "100vh" }}>
      {/* Top Nav */}
      <div style={{ background: MLB_NAVY, borderBottom: `4px solid ${MLB_RED}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <img src="/logos/pbfocus-logo.png" alt="PB Focus" style={{ height: 28, filter: "brightness(0) invert(1)" }} />
        <span style={{ color: MLB_SILVER, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Brackets</span>
        <span style={{ color: MLB_RED, fontSize: 13, fontWeight: 900 }}>/</span>
        <span style={{ fontSize: 11, color: "#fff", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em" }}>4.0 Men's Doubles - Double Elimination</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <select style={{ border: "1px solid rgba(255,255,255,0.3)", padding: "8px 12px", fontSize: 11, color: "#fff", background: MLB_NAVY_DARK, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>
            <option>Double Elimination</option>
            <option>Single Elimination</option>
            <option>Round Robin</option>
            <option>Compass Draw</option>
          </select>
          <button style={{ background: MLB_RED, color: "#fff", border: "none", padding: "8px 16px", fontSize: 11, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>
            Generate Bracket
          </button>
          <button style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.3)", padding: "8px 14px", fontSize: 11, cursor: "pointer", color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>
            Print
          </button>
        </div>
      </div>

      <div style={{ padding: 28 }}>
        {/* Page Header */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6, fontFamily: FONT_STACK }}>Postseason</div>
          <h1 style={{ fontSize: 36, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>4.0 Men's Doubles</h1>
          <div style={{ width: 48, height: 4, background: MLB_RED, marginTop: 10 }} />
        </div>

        {/* Bracket Info */}
        <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
          <span style={{ background: MLB_NAVY, color: "#fff", fontSize: 10, fontWeight: 900, padding: "5px 12px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>8 Teams</span>
          <span style={{ background: MLB_GOLD, color: "#fff", fontSize: 10, fontWeight: 900, padding: "5px 12px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Double Elimination</span>
          <span style={{ background: MLB_RED, color: "#fff", fontSize: 10, fontWeight: 900, padding: "5px 12px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Live - In Progress</span>
          <span style={{ background: MLB_GRAY, color: "#fff", fontSize: 10, fontWeight: 900, padding: "5px 12px", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Courts 7-10</span>
        </div>

        {/* Winners Bracket */}
        <div style={{ marginBottom: 36, background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
            <div style={{ width: 6, height: 28, background: MLB_RED }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: FONT_STACK }}>Upper Bracket</div>
              <h3 style={{ fontSize: 22, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Winners Bracket</h3>
            </div>
          </div>
          <div style={{ display: "flex", gap: 48, alignItems: "flex-start", overflow: "auto", paddingBottom: 8 }}>
            {winnersBracket.map((round, ri) => (
              <div key={ri}>
                <div style={{ fontSize: 10, fontWeight: 900, color: "#fff", background: MLB_NAVY, padding: "5px 10px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14, textAlign: "center", fontFamily: FONT_STACK }}>
                  {ri === winnersBracket.length - 1 ? "Winners Final" : `Round ${ri + 1}`}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "center", minHeight: ri === 0 ? "auto" : 220 }}>
                  {round.map((m, mi) => (
                    <MatchCard key={mi} {...m} />
                  ))}
                </div>
              </div>
            ))}

            {/* Grand Final */}
            <div>
              <div style={{ fontSize: 10, fontWeight: 900, color: "#fff", background: MLB_RED, padding: "5px 10px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14, textAlign: "center", fontFamily: FONT_STACK }}>
                Grand Final
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "center", minHeight: 220 }}>
                <div style={{
                  background: MLB_NAVY, border: `2px solid ${MLB_RED}`, width: 190,
                  overflow: "hidden", boxShadow: "0 4px 12px rgba(191,13,62,0.25)", fontFamily: FONT_STACK
                }}>
                  <div style={{ background: MLB_RED, padding: "6px 10px", fontSize: 9, color: "#fff", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "center" }}>
                    Championship Match
                  </div>
                  <div style={{ padding: "12px 12px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>Winners Final W</span>
                    <span style={{ fontSize: 16, color: MLB_GOLD, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>-</span>
                  </div>
                  <div style={{ padding: "12px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "#fff", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" }}>Losers Final W</span>
                    <span style={{ fontSize: 16, color: MLB_GOLD, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>-</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Losers Bracket */}
        <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, padding: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
            <div style={{ width: 6, height: 28, background: MLB_RED_DARK }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: FONT_STACK }}>Lower Bracket</div>
              <h3 style={{ fontSize: 22, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Losers Bracket</h3>
            </div>
          </div>
          <div style={{ display: "flex", gap: 48, alignItems: "flex-start", overflow: "auto", paddingBottom: 8 }}>
            {losersBracket.map((round, ri) => (
              <div key={ri}>
                <div style={{ fontSize: 10, fontWeight: 900, color: "#fff", background: MLB_NAVY, padding: "5px 10px", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14, textAlign: "center", fontFamily: FONT_STACK }}>
                  {ri === losersBracket.length - 1 ? "Losers Final" : `Losers Round ${ri + 1}`}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
                  {round.map((m, mi) => (
                    <MatchCard key={mi} {...m} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

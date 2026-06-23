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

const orgData = [
  { name: "Excel Pickleball, LLC", tournaments: 9, registrations: 1298, fees: "$9,065.00", perPlayer: "$6.98" },
  { name: "Vegas Paddle Club", tournaments: 4, registrations: 412, fees: "$2,884.00", perPlayer: "$7.00" },
  { name: "Desert Dinks", tournaments: 2, registrations: 156, fees: "$1,092.00", perPlayer: "$7.00" },
];

const recentTournaments = [
  { name: "6th Annual Commissioner's Cup", org: "Excel Pickleball", date: "Apr 24", players: 292, revenue: "$14,600", status: "Registration Open" },
  { name: "Paddle Palooza - 4-Player", org: "Excel Pickleball", date: "Mar 7", players: 112, revenue: "$5,600", status: "Completed" },
  { name: "MARCH MADNESS - No Frills", org: "Excel Pickleball", date: "Mar 6", players: 192, revenue: "$9,600", status: "Completed" },
  { name: "Frosty Balls 2026", org: "Excel Pickleball", date: "Jan 23", players: 119, revenue: "$5,950", status: "Completed" },
  { name: "Duel in the Desert 2025", org: "Excel Pickleball", date: "Dec 11", players: 170, revenue: "$8,500", status: "Archived" },
];

export function AdminDashboard() {
  return (
    <div style={{ fontFamily: FONT_STACK, background: MLB_CREAM, minHeight: "100vh" }}>
      {/* Top Nav */}
      <div style={{ background: MLB_NAVY, borderBottom: `4px solid ${MLB_RED}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <img src="/logos/pbfocus-logo.png" alt="PB Focus" style={{ height: 28, filter: "brightness(0) invert(1)" }} />
        <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Admin Dashboard</span>
      </div>

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div style={{ width: 200, background: MLB_NAVY, color: "#fff", minHeight: "calc(100vh - 53px)", padding: "20px 0" }}>
          <div style={{ padding: "0 16px 16px", fontSize: 10, fontWeight: 900, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", fontFamily: FONT_STACK }}>Admin</div>
          {["Overview", "Organizations", "Transactions", "Bracket Rules", "Users", "Analytics", "Settings"].map((item, i) => (
            <div key={item} style={{
              padding: "11px 16px", fontSize: 11, cursor: "pointer",
              color: i === 0 ? "#fff" : MLB_SILVER,
              fontWeight: i === 0 ? 900 : 600,
              background: i === 0 ? MLB_NAVY_DARK : "transparent",
              borderLeft: i === 0 ? `4px solid ${MLB_RED}` : "4px solid transparent",
              textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK
            }}>
              {item}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, padding: 28 }}>
          {/* Page Headline */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8, fontFamily: FONT_STACK }}>Stats Center</div>
            <h1 style={{ fontSize: 36, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Platform Overview</h1>
            <div style={{ width: 48, height: 4, background: MLB_RED, marginTop: 10 }} />
          </div>

          {/* KPI Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 28 }}>
            {[
              { label: "Total Revenue", value: "$112,050", sub: "All time" },
              { label: "Net Revenue", value: "$88,981", sub: "After fees & refunds" },
              { label: "Active Players", value: "1,298", sub: "+127 this month" },
              { label: "Organizations", value: "3", sub: "2 active" },
              { label: "Tournaments Run", value: "15", sub: "3 upcoming" },
            ].map(kpi => (
              <div key={kpi.label} style={{ background: "#fff", padding: 20, border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}` }}>
                <div style={{ fontSize: 10, color: MLB_GRAY_LIGHT, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, fontFamily: FONT_STACK }}>{kpi.label}</div>
                <div style={{ fontSize: 28, fontWeight: 900, color: MLB_NAVY, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>{kpi.value}</div>
                <div style={{ fontSize: 10, color: MLB_GRAY_LIGHT, marginTop: 8, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{kpi.sub}</div>
              </div>
            ))}
          </div>

          {/* Revenue Chart */}
          <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, padding: 24, marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 4, fontFamily: FONT_STACK }}>Performance</div>
                <h3 style={{ fontSize: 20, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Revenue Trend</h3>
              </div>
              <div style={{ display: "flex", gap: 0 }}>
                {["6M", "YTD", "1Y", "All"].map((period, i) => (
                  <button key={period} style={{
                    padding: "6px 14px", fontSize: 10, fontWeight: 900, cursor: "pointer",
                    background: i === 1 ? MLB_RED : "transparent", color: i === 1 ? "#fff" : MLB_NAVY,
                    border: `1px solid ${i === 1 ? MLB_RED : MLB_NAVY}`,
                    borderLeft: i === 0 ? `1px solid ${MLB_NAVY}` : "none",
                    textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK
                  }}>{period}</button>
                ))}
              </div>
            </div>
            {/* Bar chart */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 180, padding: "0 8px" }}>
              {[
                { month: "Oct", val: 45 }, { month: "Nov", val: 72 }, { month: "Dec", val: 85 },
                { month: "Jan", val: 60 }, { month: "Feb", val: 38 }, { month: "Mar", val: 95 },
                { month: "Apr", val: 70 },
              ].map((d, i) => (
                <div key={d.month} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 11, fontWeight: 900, color: MLB_NAVY, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", fontFamily: FONT_STACK }}>${(d.val / 10).toFixed(0)}K</div>
                  <div style={{
                    width: "100%", height: d.val * 1.4,
                    background: i === 5 ? MLB_RED : MLB_NAVY,
                    minHeight: 8
                  }} />
                  <div style={{ fontSize: 10, color: MLB_GRAY_LIGHT, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>{d.month}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Two Column Layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {/* Organizations */}
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: `2px solid ${MLB_NAVY}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 2, fontFamily: FONT_STACK }}>Standings</div>
                  <h3 style={{ fontSize: 16, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Organizations</h3>
                </div>
                <button style={{ background: MLB_RED, color: "#fff", border: "none", padding: "6px 12px", fontSize: 10, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>+ Onboard</button>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: MLB_NAVY }}>
                    {["Organization", "Tourn.", "Players", "Fees", "P/P"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 9, fontWeight: 900, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orgData.map((o, i) => (
                    <tr key={o.name} style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : MLB_CREAM }}>
                      <td style={{ padding: "11px 12px", fontWeight: 900, color: MLB_NAVY, fontFamily: FONT_STACK, textTransform: "uppercase", letterSpacing: "0.02em", fontSize: 11 }}>{o.name}</td>
                      <td style={{ padding: "11px 12px", color: MLB_NAVY, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{o.tournaments}</td>
                      <td style={{ padding: "11px 12px", color: MLB_NAVY, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{o.registrations.toLocaleString()}</td>
                      <td style={{ padding: "11px 12px", fontWeight: 900, color: MLB_RED, fontVariantNumeric: "tabular-nums", fontFamily: FONT_STACK }}>{o.fees}</td>
                      <td style={{ padding: "11px 12px", color: MLB_GRAY_LIGHT, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{o.perPlayer}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Recent Tournaments */}
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: `2px solid ${MLB_NAVY}` }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 2, fontFamily: FONT_STACK }}>Schedule</div>
                <h3 style={{ fontSize: 16, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Recent Tournaments</h3>
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: MLB_NAVY }}>
                    {["Tournament", "Date", "Players", "Status"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "10px 12px", fontSize: 9, fontWeight: 900, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentTournaments.map((t, i) => (
                    <tr key={t.name} style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : MLB_CREAM }}>
                      <td style={{ padding: "10px 12px", fontWeight: 900, color: MLB_NAVY, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: FONT_STACK, textTransform: "uppercase", letterSpacing: "0.02em", fontSize: 11 }}>{t.name}</td>
                      <td style={{ padding: "10px 12px", color: MLB_NAVY, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{t.date}</td>
                      <td style={{ padding: "10px 12px", color: MLB_NAVY, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{t.players}</td>
                      <td style={{ padding: "10px 12px" }}>
                        <span style={{
                          padding: "3px 8px", fontSize: 9, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK,
                          background: t.status === "Registration Open" ? MLB_RED : t.status === "Completed" ? MLB_NAVY : MLB_GRAY_LIGHT,
                          color: "#fff",
                        }}>{t.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

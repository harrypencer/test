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

const sidebarItems = ["Tournaments", "Leagues", "League Monitor", "Transactions", "Communication", "Users", "Settings", "Admin Dashboard"];

const autoResponders = [
  { name: "Registration Confirmation", type: "Email", status: "Active", trigger: "Player registers", lastSent: "Mar 28, 2026" },
  { name: "Bracket Finalized", type: "Email + SMS", status: "Active", trigger: "Brackets published", lastSent: "Mar 22, 2026" },
  { name: "Start Time Reminder (1hr)", type: "SMS", status: "Active", trigger: "1 hour before bracket", lastSent: "Mar 22, 2026" },
  { name: "Start Time Reminder (15min)", type: "SMS", status: "Active", trigger: "15 min before bracket", lastSent: "Mar 22, 2026" },
  { name: "Not Checked In Alert", type: "SMS", status: "Active", trigger: "At bracket start time", lastSent: "Mar 22, 2026" },
  { name: "Refund Processed", type: "Email", status: "Active", trigger: "Refund issued", lastSent: "Mar 25, 2026" },
  { name: "Division Change Notice", type: "Email", status: "Inactive", trigger: "Admin changes division", lastSent: "-" },
  { name: "Event Combined Notice", type: "Email", status: "Draft", trigger: "Brackets combined", lastSent: "-" },
];

const recentMessages = [
  { to: "All Players (192)", subject: "March Madness - Brackets Published", type: "Email", sent: "Mar 22", opened: "78%", clicked: "34%" },
  { to: "3.5 Men's Doubles (32)", subject: "Your bracket starts at 11:30 AM", type: "SMS", sent: "Mar 22", opened: "96%", clicked: "-" },
  { to: "All Players (292)", subject: "6th Annual Commissioner's Cup - Registration Confirmation", type: "Email", sent: "Mar 15", opened: "82%", clicked: "41%" },
  { to: "Pending Players (14)", subject: "Complete your registration - Partner needed", type: "Email", sent: "Mar 12", opened: "71%", clicked: "57%" },
];

export function CommunicationsDashboard() {
  const [activeTab, setActiveTab] = useState<"autoresponders" | "compose" | "history" | "templates">("autoresponders");

  return (
    <div style={{ fontFamily: FONT_STACK, background: MLB_CREAM, minHeight: "100vh" }}>
      {/* Top Nav */}
      <div style={{ background: MLB_NAVY, borderBottom: `4px solid ${MLB_RED}`, padding: "14px 24px", display: "flex", alignItems: "center", gap: 16 }}>
        <img src="/logos/pbfocus-logo.png" alt="PB Focus" style={{ height: 28, filter: "brightness(0) invert(1)" }} />
        <span style={{ color: "#fff", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>Communication</span>
      </div>

      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div style={{ width: 200, background: MLB_NAVY, color: "#fff", minHeight: "calc(100vh - 53px)" }}>
          <div style={{ padding: "16px 12px 12px", textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
            <img src="/logos/excel-pickleball-alt.png" alt="Excel Pickleball" style={{ height: 36, filter: "brightness(0) invert(1)" }} />
          </div>
          {sidebarItems.map(item => (
            <div key={item} style={{
              padding: "11px 16px", fontSize: 11, cursor: "pointer",
              color: item === "Communication" ? "#fff" : MLB_SILVER,
              fontWeight: item === "Communication" ? 900 : 600,
              background: item === "Communication" ? MLB_NAVY_DARK : "transparent",
              borderLeft: item === "Communication" ? `4px solid ${MLB_RED}` : "4px solid transparent",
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
            <div style={{ fontSize: 11, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 8, fontFamily: FONT_STACK }}>Newsroom</div>
            <h1 style={{ fontSize: 36, fontWeight: 900, color: MLB_NAVY, margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>Communications</h1>
            <div style={{ width: 48, height: 4, background: MLB_RED, marginTop: 10 }} />
          </div>

          {/* KPI Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 28 }}>
            {[
              { label: "Emails Sent", value: "1,247", sub: "This month" },
              { label: "SMS Sent", value: "834", sub: "This month" },
              { label: "Avg Open Rate", value: "78%", sub: "+5% vs last month" },
              { label: "Active Auto-Responders", value: "6", sub: "of 8 configured" },
            ].map(kpi => (
              <div key={kpi.label} style={{ background: "#fff", padding: 20, border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}` }}>
                <div style={{ fontSize: 10, color: MLB_GRAY_LIGHT, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700, fontFamily: FONT_STACK }}>{kpi.label}</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: MLB_NAVY, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em", fontFamily: FONT_STACK, lineHeight: 1 }}>{kpi.value}</div>
                <div style={{ fontSize: 10, color: MLB_GRAY_LIGHT, marginTop: 8, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{kpi.sub}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, marginBottom: 0, borderBottom: `2px solid ${MLB_NAVY}`, position: "sticky", top: 0, background: MLB_CREAM, zIndex: 10 }}>
            {(["autoresponders", "compose", "history", "templates"] as const).map(tab => (
              <div key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: "12px 22px", fontSize: 12, fontWeight: 900, cursor: "pointer",
                color: activeTab === tab ? MLB_NAVY : MLB_GRAY_LIGHT,
                borderBottom: activeTab === tab ? `4px solid ${MLB_RED}` : "4px solid transparent",
                marginBottom: -2, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK,
              }}>
                {tab === "autoresponders" ? "Auto-Responders" : tab}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
          {activeTab === "autoresponders" && (
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: MLB_NAVY }}>
                    {["Name", "Type", "Trigger", "Status", "Last Sent", ""].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 16px", fontSize: 10, fontWeight: 900, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {autoResponders.map((ar, i) => (
                    <tr key={ar.name} style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : MLB_CREAM }}>
                      <td style={{ padding: "12px 16px", fontWeight: 700, color: MLB_NAVY, fontFamily: FONT_STACK }}>{ar.name}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{
                          background: ar.type.includes("SMS") ? MLB_NAVY : MLB_SILVER,
                          color: ar.type.includes("SMS") ? "#fff" : MLB_NAVY,
                          padding: "3px 10px", fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK
                        }}>{ar.type}</span>
                      </td>
                      <td style={{ padding: "12px 16px", color: MLB_GRAY_LIGHT, fontSize: 12 }}>{ar.trigger}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{
                          padding: "4px 10px", fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK,
                          background: ar.status === "Active" ? "#047857" : ar.status === "Inactive" ? MLB_GRAY_LIGHT : MLB_GOLD,
                          color: "#fff",
                        }}>{ar.status}</span>
                      </td>
                      <td style={{ padding: "12px 16px", color: MLB_GRAY_LIGHT, fontSize: 12, fontVariantNumeric: "tabular-nums" }}>{ar.lastSent}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <button style={{ background: "transparent", border: `1px solid ${MLB_NAVY}`, padding: "5px 12px", fontSize: 10, cursor: "pointer", color: MLB_NAVY, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "history" && (
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: MLB_NAVY }}>
                    {["To", "Subject", "Type", "Sent", "Opened", "Clicked"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 16px", fontSize: 10, fontWeight: 900, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentMessages.map((m, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #F3F4F6", background: i % 2 === 0 ? "#fff" : MLB_CREAM }}>
                      <td style={{ padding: "12px 16px", fontWeight: 700, color: MLB_NAVY, fontFamily: FONT_STACK }}>{m.to}</td>
                      <td style={{ padding: "12px 16px", color: MLB_GRAY }}>{m.subject}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{ background: m.type === "SMS" ? MLB_NAVY : MLB_RED, color: "#fff", padding: "3px 10px", fontSize: 10, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>{m.type}</span>
                      </td>
                      <td style={{ padding: "12px 16px", color: MLB_GRAY_LIGHT, fontSize: 12, fontVariantNumeric: "tabular-nums" }}>{m.sent}</td>
                      <td style={{ padding: "12px 16px", fontWeight: 900, color: "#047857", fontVariantNumeric: "tabular-nums", fontFamily: FONT_STACK }}>{m.opened}</td>
                      <td style={{ padding: "12px 16px", color: MLB_GRAY_LIGHT, fontVariantNumeric: "tabular-nums", fontWeight: 700 }}>{m.clicked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "compose" && (
            <div style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, padding: 28 }}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 10, fontWeight: 900, color: MLB_NAVY, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Send Via</label>
                <div style={{ display: "flex", gap: 0 }}>
                  <button style={{ background: MLB_RED, color: "#fff", border: "none", padding: "10px 22px", fontSize: 11, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK, cursor: "pointer" }}>Email</button>
                  <button style={{ background: "#fff", color: MLB_NAVY, border: `1px solid ${MLB_NAVY}`, padding: "10px 22px", fontSize: 11, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK, cursor: "pointer" }}>SMS</button>
                  <button style={{ background: "#fff", color: MLB_NAVY, border: `1px solid ${MLB_NAVY}`, borderLeft: "none", padding: "10px 22px", fontSize: 11, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK, cursor: "pointer" }}>Both</button>
                </div>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 10, fontWeight: 900, color: MLB_NAVY, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Recipients</label>
                <select style={{ width: "100%", padding: "10px 14px", border: `1px solid ${MLB_NAVY}`, fontSize: 13, color: MLB_NAVY, fontFamily: FONT_STACK, fontWeight: 600 }}>
                  <option>All Players - 6th Annual Commissioner's Cup (292)</option>
                  <option>Confirmed Players Only (278)</option>
                  <option>Pending / Partner Needed (14)</option>
                  <option>3.0 Men's Doubles (32)</option>
                  <option>3.5 Men's Doubles (48)</option>
                </select>
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 10, fontWeight: 900, color: MLB_NAVY, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Subject</label>
                <input type="text" placeholder="Enter email subject..." style={{ width: "100%", padding: "10px 14px", border: `1px solid ${MLB_NAVY}`, fontSize: 13, fontFamily: FONT_STACK }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 10, fontWeight: 900, color: MLB_NAVY, display: "block", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: FONT_STACK }}>Message</label>
                <textarea placeholder="Write your message..." style={{ width: "100%", height: 140, padding: "12px 14px", border: `1px solid ${MLB_NAVY}`, fontSize: 13, resize: "vertical", fontFamily: FONT_STACK }} />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{ background: MLB_RED, color: "#fff", border: "none", padding: "12px 24px", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Send Now</button>
                <button style={{ background: "#fff", color: MLB_NAVY, border: `1px solid ${MLB_NAVY}`, padding: "12px 24px", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Schedule</button>
                <button style={{ background: "#fff", color: MLB_NAVY, border: `1px solid ${MLB_NAVY}`, padding: "12px 24px", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Save Draft</button>
              </div>
            </div>
          )}

          {activeTab === "templates" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {["Registration Confirmation", "Bracket Announcement", "Start Time Reminder", "Refund Notice", "Partner Needed", "Event Combined"].map(t => (
                <div key={t} style={{ background: "#fff", border: "1px solid #E5E7EB", borderTop: `3px solid ${MLB_RED}`, padding: 22 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: MLB_RED, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6, fontFamily: FONT_STACK }}>Template</div>
                  <div style={{ fontSize: 16, fontWeight: 900, color: MLB_NAVY, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.02em", fontFamily: FONT_STACK, lineHeight: 1.1 }}>{t}</div>
                  <div style={{ fontSize: 12, color: MLB_GRAY_LIGHT, marginBottom: 14, lineHeight: 1.5 }}>Auto-generated template with merge fields for player name, event, and dates.</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button style={{ background: "transparent", border: `1px solid ${MLB_NAVY}`, padding: "5px 12px", fontSize: 10, cursor: "pointer", color: MLB_NAVY, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Preview</button>
                    <button style={{ background: MLB_NAVY, border: `1px solid ${MLB_NAVY}`, padding: "5px 12px", fontSize: 10, cursor: "pointer", color: "#fff", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>Edit</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}

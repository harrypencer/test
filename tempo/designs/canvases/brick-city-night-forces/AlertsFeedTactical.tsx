export default function AlertsFeedTactical() {
  const alerts = [
    { sev: "TOR", tone: "#DC2626", title: "TORNADO WARNING", area: "Hot Springs / Garland", dist: "3.4 MI", time: "21:47", audio: true },
    { sev: "TVS", tone: "#F59E0B", title: "TORNADO VORTEX SIG", area: "Hot Springs / Garland", dist: "4.1 MI", time: "21:46", audio: true },
    { sev: "SVR", tone: "#F59E0B", title: "SEVERE THUNDERSTORM", area: "Saline County", dist: "11.0 MI", time: "21:32", audio: false },
    { sev: "HAIL", tone: "#a3a3a8", title: "LARGE HAIL CONFIRMED", area: "Malvern · ALPHA report", dist: "0.0 MI", time: "21:18", audio: true },
    { sev: "FLD", tone: "#0EA5E9", title: "FLASH FLOOD WATCH", area: "Ouachita River basin", dist: "14.6 MI", time: "20:54", audio: false },
    { sev: "WTH", tone: "#6b6b70", title: "WEATHER STATEMENT", area: "Special / Central AR", dist: "—", time: "20:31", audio: false },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-[#0A0A0B] font-mono text-[#F4F2EC]">
      <div className="border-b border-[#1f1f22] px-4 py-3">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#6b6b70]">
          <span>[ NWS · ALERT LOG ]</span>
          <span className="text-[#D4A847]">6 ACTIVE</span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[20px] font-bold tracking-[0.1em] text-[#F4F2EC]">CENTRAL AR</span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#a3a3a8]">/ Polygon scope</span>
        </div>
      </div>

      <div className="flex-1 divide-y divide-[#1f1f22] overflow-hidden">
        {alerts.map((a) => (
          <div key={a.title} className="flex items-stretch">
            <div className="w-1.5" style={{ background: a.tone }} />
            <div className="flex flex-1 items-center gap-3 px-3 py-3">
              <div className="text-center">
                <div className="text-[8px] tracking-[0.25em]" style={{ color: a.tone }}>{a.sev}</div>
                <div className="text-[10px] font-bold text-[#F4F2EC]">{a.time}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="truncate text-[12px] font-bold uppercase tracking-wide" style={{ color: a.tone }}>{a.title}</div>
                <div className="truncate text-[10px] uppercase tracking-[0.18em] text-[#a3a3a8]">{a.area}</div>
              </div>
              <div className="text-right">
                <div className="text-[8px] tracking-[0.25em] text-[#6b6b70]">DIST</div>
                <div className="text-[13px] font-bold text-[#D4A847]">{a.dist}</div>
              </div>
              <button
                className="flex h-9 w-9 items-center justify-center rounded-sm border text-[11px]"
                style={{
                  borderColor: a.audio ? "#D4A847" : "#1f1f22",
                  color: a.audio ? "#D4A847" : "#3f3f46",
                  background: a.audio ? "rgba(212,168,71,0.08)" : "transparent",
                }}
              >
                ▶
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#1f1f22] bg-black px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-[#6b6b70]">
        <div className="flex items-center justify-between">
          <span>STREAM · NWS PHI</span>
          <span className="text-[#22C55E]">LIVE · 1S</span>
        </div>
      </div>
    </div>
  );
}

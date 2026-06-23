export default function AlertsFeedOperator() {
  const alerts = [
    { level: "Tornado warning", area: "Hot Springs · Garland Co.", dist: "3.4 mi", tone: "#DC2626", voice: "Leopard · urgent", time: "21:47", pinned: true },
    { level: "Tornado vortex signature", area: "Hot Springs · Garland Co.", dist: "4.1 mi", tone: "#F59E0B", voice: "Leopard · urgent", time: "21:46" },
    { level: "Severe thunderstorm", area: "Saline County", dist: "11.0 mi", tone: "#F59E0B", voice: "Leopard · standard", time: "21:32" },
    { level: "Large hail confirmed", area: "Malvern · ALPHA report", dist: "On site", tone: "#D4A847", voice: "Leopard · standard", time: "21:18" },
    { level: "Flash flood watch", area: "Ouachita River basin", dist: "14.6 mi", tone: "#0EA5E9", voice: "System TTS", time: "20:54" },
  ];

  return (
    <div className="flex h-full w-full flex-col bg-[#0A0A0B] text-[#F4F2EC]">
      <div className="px-5 pb-2 pt-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#a3a3a8]">Active alerts</div>
            <div className="text-[22px] font-semibold">Central Arkansas</div>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#27272a] bg-[#13131a] text-[#D4A847]">☷</button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto px-5 py-3 text-[11px]">
        {["All", "Tornado", "Severe", "Hail", "Flood", "Stadium"].map((c, i) => (
          <button key={c} className={"shrink-0 rounded-full px-3 py-1.5 " + (i === 0 ? "bg-[#D4A847] text-black" : "border border-[#27272a] bg-[#13131a] text-[#a3a3a8]")}>
            {c}
          </button>
        ))}
      </div>

      <div className="flex-1 space-y-2.5 overflow-hidden px-5 pb-4">
        {alerts.map((a) => (
          <div key={a.level} className="rounded-2xl border bg-[#13131a] p-3" style={{ borderColor: a.pinned ? a.tone : "#1f1f22" }}>
            <div className="flex items-start gap-3">
              <span className="mt-1 inline-block h-2 w-2 rounded-full" style={{ background: a.tone }} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold" style={{ color: a.tone }}>{a.level}</span>
                  {a.pinned && (
                    <span className="rounded-full bg-[#DC2626]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#fca5a5]">Pinned</span>
                  )}
                </div>
                <div className="truncate text-[12px] text-[#a3a3a8]">{a.area}</div>
                <div className="mt-1.5 flex items-center gap-2 text-[11px] text-[#a3a3a8]">
                  <span>{a.time}</span>
                  <span>·</span>
                  <span>{a.dist}</span>
                  <span>·</span>
                  <span>{a.voice}</span>
                </div>
              </div>
              <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4A847] text-[14px] text-black">▶</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto border-t border-[#1f1f22] bg-[#0d0d10] px-5 py-3 text-[11px] text-[#a3a3a8]">
        <div className="flex items-center justify-between">
          <span>NWS Philadelphia · 1s refresh</span>
          <span className="flex items-center gap-1.5 text-[#22C55E]">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" />
            Live
          </span>
        </div>
      </div>
    </div>
  );
}

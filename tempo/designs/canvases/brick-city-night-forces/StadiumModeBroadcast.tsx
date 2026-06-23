function Stat({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-xl bg-[#0F1115] px-2 py-2 text-center">
      <div className="text-[9px] uppercase tracking-[0.2em] text-[#a3a3a8]">{label}</div>
      <div className="text-[14px] font-semibold" style={{ color: tone }}>{value}</div>
    </div>
  );
}

export default function StadiumModeBroadcast() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0F1115] text-[#F4F2EC]">
      <div className="flex items-center justify-between bg-[#0B0D11] px-4 py-2 text-[11px] text-[#a3a3a8]">
        <span>9:42</span>
        <span className="flex items-center gap-2">
          <span className="rounded-full bg-[#D4A847]/20 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#D4A847]">BCNF · STADIUM</span>
          7.2 LTE
        </span>
      </div>

      <div className="border-b border-[#1f2330] bg-[#0B0D11] px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#0EA5E9]">▲</div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#a3a3a8]">Venue</div>
              <div className="text-[15px] font-semibold">Razorback Stadium</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#a3a3a8]">Kickoff</div>
            <div className="text-[15px] font-semibold text-[#22C55E]">+2h 14m</div>
          </div>
        </div>
      </div>

      <div className="m-4 overflow-hidden rounded-3xl border border-[#F59E0B]/30 bg-gradient-to-br from-[#F59E0B]/10 via-[#0B0D11] to-[#0EA5E9]/10">
        <div className="flex items-center gap-2 border-b border-[#F59E0B]/25 bg-[#1a1407] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#FBBF24]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F59E0B]" />
          Sideline Alert
          <span className="ml-auto font-mono text-[10px] text-[#FBBF24]/80">UPD 9:41:55</span>
        </div>
        <div className="px-4 py-4">
          <div className="text-[26px] font-semibold leading-tight tracking-tight">
            Weather movement in <span className="text-[#FBBF24]">15 min</span>
          </div>
          <div className="mt-1.5 text-[13px] leading-snug text-[#a3a3a8]">
            Lightning detected 9.4 miles SW. NWS Watch active. Recommend pre-game pause window in 45 min.
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#0B0D11]/80 p-3">
            <Stat label="Lightning" value="9.4 mi" tone="#FBBF24" />
            <Stat label="Rain band" value="22 min" tone="#0EA5E9" />
            <Stat label="Gust" value="38 mph" tone="#a3a3a8" />
          </div>
        </div>
      </div>

      <div className="mx-4 mb-3 rounded-2xl bg-[#0B0D11] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[12px] uppercase tracking-[0.22em] text-[#a3a3a8]">Forecast window</span>
          <span className="text-[11px] text-[#D4A847]">Auto-narrate ON</span>
        </div>
        <div className="relative">
          <div className="h-1.5 w-full rounded-full bg-[#1a1f29]">
            <div className="h-1.5 w-[42%] rounded-full bg-gradient-to-r from-[#22C55E] via-[#FBBF24] to-[#DC2626]" />
          </div>
          <div className="absolute left-[42%] top-[-6px] h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#0F1115] bg-[#FBBF24]" />
          <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.18em] text-[#a3a3a8]">
            <span>Now</span>
            <span className="text-[#FBBF24]">15m · Storm</span>
            <span>1h</span>
            <span>2h · Clear</span>
          </div>
        </div>
      </div>

      <div className="mt-auto border-t border-[#1f2330] bg-[#0B0D11] px-4 py-4">
        <div className="grid grid-cols-2 gap-2.5">
          <button className="rounded-2xl bg-[#0EA5E9] py-3.5 text-[14px] font-semibold text-black shadow-md">Broadcast PA</button>
          <button className="rounded-2xl border border-[#1f2330] bg-[#13161D] py-3.5 text-[14px] font-semibold text-[#F4F2EC]">Hold game</button>
        </div>
        <div className="mt-2.5 flex items-center justify-center gap-2 text-[11px] text-[#a3a3a8]">
          <span className="h-1 w-1 rounded-full bg-[#22C55E]" />
          Connected to PA, scoreboard, Slack #ops
        </div>
      </div>
    </div>
  );
}

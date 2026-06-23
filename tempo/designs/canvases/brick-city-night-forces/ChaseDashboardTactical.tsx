export default function ChaseDashboardTactical() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A0A0B] font-mono text-[#F4F2EC]">
      <div className="flex items-center justify-between border-b border-[#1f1f22] bg-black px-3 py-1.5 text-[10px] tracking-[0.18em]">
        <span>9:42</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4A847]" />
          BCNF / 7.2 LTE / 87%
        </span>
      </div>

      <div className="border-b border-[#1f1f22] bg-[#0A0A0B] px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9px] tracking-[0.3em] text-[#6b6b70]">CALL SIGN</div>
            <div className="flex items-baseline gap-2">
              <span className="text-[22px] font-bold tracking-[0.1em] text-[#D4A847]">ALPHA</span>
              <span className="text-[10px] tracking-[0.2em] text-[#6b6b70]">[ CHASE MODE ]</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[9px] tracking-[0.3em] text-[#6b6b70]">ROTATION</div>
            <div className="text-[14px] font-bold text-[#DC2626]">EF-2 / 240°</div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 border-b-2 border-[#DC2626] bg-[#DC2626]/15 px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-[#fca5a5]">
        <span className="inline-block h-2 w-2 animate-pulse bg-[#DC2626]" />
        <span className="font-bold">TORNADO WARNING</span>
        <span className="ml-auto text-[10px] text-[#fca5a5]/70">EXP 22:08</span>
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#0d1116]">
        <svg className="absolute inset-0 h-full w-full opacity-25" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cdtgrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1f2937" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cdtgrid)" />
        </svg>

        <div className="absolute left-1/2 top-[42%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D4A847]/30">
          <div className="absolute inset-3 rounded-full border border-[#D4A847]/20" />
          <div className="absolute inset-9 rounded-full border border-[#D4A847]/10" />
        </div>

        <div className="absolute left-[58%] top-[28%] h-44 w-44 -translate-x-1/2 -translate-y-1/2">
          <div className="absolute inset-0 rounded-full bg-[#DC2626]/45 blur-md" />
          <div className="absolute inset-6 rounded-full bg-[#DC2626]/65 blur" />
          <div className="absolute inset-12 rounded-full bg-[#F59E0B]/70" />
        </div>

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 600" preserveAspectRatio="none">
          <polygon
            points="80,420 220,140 320,180 340,360 240,500 110,500"
            fill="rgba(220,38,38,0.12)"
            stroke="#DC2626"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
        </svg>

        <div className="absolute left-[44%] top-[58%] flex flex-col items-center">
          <div className="rounded border border-[#D4A847]/60 bg-black/85 px-1.5 py-0.5 text-[8px] font-bold tracking-[0.18em] text-[#D4A847]">
            ALPHA · 47MPH
          </div>
          <div className="-mt-0.5 h-0 w-0 border-x-[4px] border-t-[6px] border-x-transparent border-t-[#D4A847]" />
          <div className="-mt-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#D4A847] bg-black text-[14px] text-[#D4A847]">◬</div>
        </div>

        <div className="absolute left-[68%] top-[48%] flex flex-col items-center">
          <div className="rounded border border-[#0EA5E9]/60 bg-black/85 px-1.5 py-0.5 text-[8px] font-bold tracking-[0.18em] text-[#0EA5E9]">
            BRAVO · 52MPH
          </div>
          <div className="-mt-0.5 h-0 w-0 border-x-[4px] border-t-[6px] border-x-transparent border-t-[#0EA5E9]" />
          <div className="-mt-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0EA5E9] bg-black text-[14px] text-[#0EA5E9]">◬</div>
        </div>

        <div className="absolute bottom-3 left-3 rounded border border-[#1f1f22] bg-black/80 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-[#6b6b70]">
          34.3614° N · 92.8092° W
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          {["RADAR", "NWS", "GRID"].map((k) => (
            <button key={k} className="rounded border border-[#1f1f22] bg-black/85 px-2 py-1 text-[9px] font-bold tracking-[0.18em] text-[#D4A847]">
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t-2 border-[#D4A847]/30 bg-black px-3 py-3">
        <div className="mb-2 flex items-center justify-between text-[9px] uppercase tracking-[0.25em] text-[#6b6b70]">
          <span>[ REPORT ]</span>
          <span className="text-[#D4A847]">TAP TO LOG</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className="flex flex-col items-start gap-0.5 rounded-sm border border-[#DC2626]/60 bg-[#DC2626]/15 px-3 py-3 text-left">
            <span className="text-[9px] tracking-[0.2em] text-[#fca5a5]">F-01</span>
            <span className="text-[14px] font-bold uppercase tracking-wide text-[#fca5a5]">Funnel</span>
          </button>
          <button className="flex flex-col items-start gap-0.5 rounded-sm border border-[#F59E0B]/60 bg-[#F59E0B]/15 px-3 py-3 text-left">
            <span className="text-[9px] tracking-[0.2em] text-[#fcd34d]">W-01</span>
            <span className="text-[14px] font-bold uppercase tracking-wide text-[#fcd34d]">Wall Cloud</span>
          </button>
          <button className="flex flex-col items-start gap-0.5 rounded-sm border border-[#1f1f22] bg-[#0f0f12] px-3 py-3 text-left">
            <span className="text-[9px] tracking-[0.2em] text-[#6b6b70]">H-01</span>
            <span className="text-[14px] font-bold uppercase tracking-wide text-[#F4F2EC]">Hail Size</span>
          </button>
          <button className="flex flex-col items-start gap-0.5 rounded-sm border border-[#1f1f22] bg-[#0f0f12] px-3 py-3 text-left">
            <span className="text-[9px] tracking-[0.2em] text-[#6b6b70]">C-01</span>
            <span className="text-[14px] font-bold uppercase tracking-wide text-[#F4F2EC]">Custom</span>
          </button>
        </div>
      </div>
    </div>
  );
}

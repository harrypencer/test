export default function ChaseDashboardOperator() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#0A0A0B] text-[#F4F2EC]">
      <div className="flex items-center justify-between bg-black/60 px-4 pb-2 pt-2 text-[11px] text-[#D4A847]">
        <span>9:42</span>
        <span className="flex items-center gap-2 text-[#a3a3a8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
          7.2 LTE
        </span>
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D4A847] text-[20px] font-black text-black">B</div>
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#a3a3a8]">Brick City · Alpha</div>
            <div className="text-[16px] font-semibold">Chase Mode</div>
          </div>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-[#27272a] bg-[#141416] text-[#D4A847]">⌕</button>
      </div>

      <div className="mx-4 mb-3 overflow-hidden rounded-2xl border border-[#DC2626]/40 bg-gradient-to-br from-[#7f1d1d]/40 to-[#DC2626]/15">
        <div className="flex items-center gap-2 border-b border-[#DC2626]/30 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#fca5a5]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#DC2626]" />
          Tornado Warning
          <span className="ml-auto text-[10px] text-[#fca5a5]/70">until 22:08</span>
        </div>
        <div className="flex items-end justify-between px-4 py-3">
          <div>
            <div className="text-[20px] font-semibold text-[#F4F2EC]">EF-2 rotation</div>
            <div className="text-[12px] text-[#fca5a5]/80">Hot Springs County · moving NE 240°</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#fca5a5]/80">Distance</div>
            <div className="text-[22px] font-semibold text-[#F4F2EC]">3.4 mi</div>
          </div>
        </div>
      </div>

      <div className="relative mx-4 mb-3 flex-1 overflow-hidden rounded-3xl border border-[#27272a] bg-[#11151b]">
        <svg className="absolute inset-0 h-full w-full opacity-30">
          <defs>
            <pattern id="cdotopo" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="20" stroke="#1f2937" strokeWidth="0.5" fill="none" />
              <circle cx="25" cy="25" r="12" stroke="#1f2937" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cdotopo)" />
        </svg>

        <div className="absolute right-12 top-16 h-44 w-44">
          <div className="absolute inset-0 rounded-full bg-[#DC2626]/35 blur-md" />
          <div className="absolute inset-6 rounded-full bg-[#F59E0B]/55 blur-sm" />
          <div className="absolute inset-14 rounded-full bg-[#FBBF24]/70" />
        </div>

        <svg className="absolute inset-0 h-full w-full">
          <path d="M 60 380 C 140 320, 200 280, 280 200" stroke="#D4A847" strokeWidth="2" strokeDasharray="6 4" fill="none" />
        </svg>

        <div className="absolute left-10 top-[58%] flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#D4A847] text-[16px] font-black text-black ring-4 ring-[#D4A847]/30">A</div>
          <div className="rounded-xl bg-black/70 px-2.5 py-1 text-[11px]">
            <div className="text-[#D4A847]">ALPHA</div>
            <div className="text-[#a3a3a8]">47 mph · NE</div>
          </div>
        </div>

        <div className="absolute right-14 bottom-32 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0EA5E9] text-[16px] font-black text-black ring-4 ring-[#0EA5E9]/30">B</div>
          <div className="rounded-xl bg-black/70 px-2.5 py-1 text-[11px]">
            <div className="text-[#0EA5E9]">BRAVO</div>
            <div className="text-[#a3a3a8]">52 mph · NE</div>
          </div>
        </div>

        <div className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1.5 text-[10px] text-[#a3a3a8]">
          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#D4A847] align-middle" />
          Live · 1s refresh
        </div>
      </div>

      <div className="px-4 pb-5">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#a3a3a8]">Quick report</span>
          <span className="text-[11px] text-[#D4A847]">Auto-tagged ALPHA</span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <button className="rounded-2xl bg-[#DC2626] py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-[#DC2626]/30">Funnel</button>
          <button className="rounded-2xl bg-[#F59E0B] py-3.5 text-[15px] font-semibold text-black shadow-lg shadow-[#F59E0B]/30">Wall Cloud</button>
          <button className="rounded-2xl border border-[#27272a] bg-[#17171a] py-3.5 text-[15px] font-semibold text-[#F4F2EC]">Hail Size</button>
          <button className="rounded-2xl border border-[#27272a] bg-[#17171a] py-3.5 text-[15px] font-semibold text-[#F4F2EC]">Custom</button>
        </div>
      </div>
    </div>
  );
}

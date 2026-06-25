export default function MachineDetailOperator() {
  return (
    <div className="flex h-full w-full flex-col bg-[#F7F5F0] font-mono text-[#1A1814]">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="border-b border-black/10 px-4 pb-2 pt-3 text-[11px] tabular-nums text-[#6B6256]">
        9:42 · MADISON · MAIN FLOOR
      </div>

      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
        <button className="rounded-md border border-black/10 bg-white px-2.5 py-1 text-[12px] text-[#1A1814]">←</button>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B6256]">M·4287 · Detail</span>
        <button className="rounded-md border border-[#C8962F]/40 bg-[#C8962F]/10 px-2.5 py-1 text-[11px] text-[#B8862F]">★</button>
      </div>

      <div className="border-b border-[#C8962F]/30 px-4 py-4">
        <div className="text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">Machine</div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="bg-gradient-to-b from-[#C8962F] to-[#B8862F] bg-clip-text text-[34px] font-bold tracking-tight tabular-nums text-transparent">4287</span>
          <span className="text-[12px] text-[#6B6256]">DIAMOND REELS</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-md border border-black/10 bg-white p-3 text-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          {[
            ["TYPE", "3-REEL SLOT"],
            ["MFG", "IGT"],
            ["MIN BET", "$1.00"],
            ["MAX BET", "$15.00"],
            ["ZONE", "HIGH STAKES"],
            ["INSTALLED", "MAR 2026"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span className="uppercase tracking-[0.18em] text-[#9A9081]">{k}</span>
              <span className="font-semibold tabular-nums text-[#1A1814]">{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-black/10 px-4 py-3">
        <div className="flex items-center gap-2 rounded-md border border-[#C8962F]/50 bg-[#C8962F]/[0.08] px-3 py-2.5">
          <span className="rounded-sm bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-1.5 py-0.5 text-[9px] font-bold text-black">REPLACES</span>
          <span className="text-[12px] font-semibold tabular-nums text-[#1A1814]">4101</span>
          <span className="ml-auto text-[10px] uppercase tracking-[0.18em] text-[#0E9F6E]">Lookup OK</span>
        </div>
      </div>

      <div className="relative h-44 border-b border-black/10 bg-[#F2EFE8]">
        <svg className="absolute inset-0 h-full w-full">
          <defs>
            <pattern id="mdop" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D8D2C6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mdop)" />
        </svg>
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 176">
          <path d="M 70 150 L 170 110 L 270 70 L 320 50" stroke="#C8962F" strokeWidth="2" strokeDasharray="5 4" fill="none" />
        </svg>
        <div className="absolute left-[18%] top-[82%] -translate-x-1/2 -translate-y-1/2 flex h-3 w-3 items-center justify-center rounded-full border-2 border-white bg-[#1A1814] shadow-[0_2px_6px_rgba(0,0,0,0.2)]" />
        <div className="absolute right-[18%] top-[26%] -translate-x-1/2 -translate-y-1/2 flex h-6 w-12 items-center justify-center rounded-md border border-[#C8962F] bg-white text-[10px] font-bold tabular-nums text-[#B8862F] shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
          M·4287
        </div>
        <div className="absolute bottom-1 left-2 rounded-sm border border-black/10 bg-white/70 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#9A9081]">
          ROUTE · 3 STEPS · 220ft
        </div>
      </div>

      <div className="flex-1 divide-y divide-black/10">
        {[
          ["01", "Head north past Maya's Cantina (FOOD-MX)", "80 ft"],
          ["02", "Turn right at the High Stakes archway", "65 ft"],
          ["03", "Slot 4287 is on your left, second row", "75 ft"],
        ].map(([n, step, dist]) => (
          <div key={n} className="flex items-start gap-3 px-4 py-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#C8962F] bg-[#C8962F]/10 text-[10px] font-bold tabular-nums text-[#B8862F]">
              {n}
            </span>
            <div className="flex-1 text-[12px] text-[#1A1814]">{step}</div>
            <span className="text-[10px] uppercase tracking-[0.18em] tabular-nums text-[#6B6256]">{dist}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#C8962F]/30 px-4 py-3">
        <button className="w-full rounded-md bg-gradient-to-b from-[#F4D58D] to-[#C8962F] py-3 text-[12px] font-bold uppercase tracking-[0.18em] text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
          ▶ Start Route
        </button>
      </div>
    </div>
  );
}

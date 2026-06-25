function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white px-3 py-3 text-center shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
      <div className="text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">{label}</div>
      <div className="mt-0.5 text-[15px] font-semibold tabular-nums text-[#1A1814]">{value}</div>
    </div>
  );
}

export default function MachineDetailModern() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#F7F5F0] text-[#1A1814]">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[12px] text-[#6B6256]">
        <span className="text-[#1A1814] tabular-nums">9:42</span>
        <span>Madison Casino</span>
      </div>

      <div className="flex items-center justify-between px-5 py-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">←</button>
        <span className="text-[12px] uppercase tracking-[0.2em] text-[#6B6256]">Machine</span>
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#B8862F] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">☆</button>
      </div>

      <div className="relative mx-5 overflow-hidden rounded-3xl border border-[#C8962F]/40 bg-gradient-to-br from-white via-[#F7F5F0] to-[#F2EFE8] shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(200,150,47,0.12),transparent_70%)]" />
        <div className="relative px-5 pt-5 pb-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-[#C8962F]/30 bg-[#C8962F]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8862F]">
              Slot Machine
            </span>
            <span className="rounded-full border border-black/10 bg-[#F2EFE8] px-2.5 py-0.5 text-[10px] text-[#6B6256]">High Stakes</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="bg-gradient-to-b from-[#C8962F] to-[#B8862F] bg-clip-text text-[42px] font-semibold tracking-tight tabular-nums text-transparent">4287</span>
            <span className="text-[14px] text-[#6B6256]">· Diamond Reels</span>
          </div>
          <div className="mt-1 text-[13px] text-[#6B6256]">$1 minimum · 3-reel · IGT</div>
        </div>

        <div className="relative mx-4 mb-4 flex items-center gap-3 rounded-2xl border border-[#C8962F]/40 bg-[#C8962F]/[0.08] px-4 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8962F]/15 text-[#B8862F]">↻</div>
          <div className="flex-1">
            <div className="text-[12px] font-semibold text-[#B8862F]">Replaced Machine 4101</div>
            <div className="text-[11px] text-[#6B6256]">Looking for the old one? You're in the right spot.</div>
          </div>
        </div>
      </div>

      <div className="mx-5 mt-3 overflow-hidden rounded-3xl border border-black/10 bg-[#F2EFE8] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
        <div className="relative h-44">
          <svg className="absolute inset-0 h-full w-full">
            <defs>
              <pattern id="mdm" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#D8D2C6" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#mdm)" />
          </svg>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 340 176">
            <path
              d="M 60 150 C 100 130, 140 110, 180 90 S 260 60, 280 50"
              stroke="#C8962F"
              strokeWidth="3"
              strokeDasharray="6 4"
              fill="none"
            />
          </svg>
          <div className="absolute left-[18%] top-[82%] -translate-x-1/2 -translate-y-1/2">
            <span className="block h-3 w-3 rounded-full border-2 border-white bg-[#1A1814] shadow-[0_2px_6px_rgba(0,0,0,0.2)]" />
          </div>
          <div className="absolute right-[16%] top-[26%] -translate-x-1/2 -translate-y-1/2">
            <div className="flex flex-col items-center">
              <div className="rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-2 py-0.5 text-[10px] font-bold tabular-nums text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">4287</div>
              <div className="-mt-0.5 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-[#C8962F]" />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-5 mt-3 grid grid-cols-3 gap-2">
        <Stat label="Walking" value="1 min" />
        <Stat label="Distance" value="220 ft" />
        <Stat label="Floor" value="Main" />
      </div>

      <div className="px-5 pt-4">
        <div className="text-[12px] uppercase tracking-[0.2em] text-[#6B6256]">Route</div>
        <ol className="mt-2 space-y-2 text-[13px] text-[#1A1814]">
          {[
            "Head north past Maya's Cantina",
            "Turn right at the High Stakes archway",
            "Slot 4287 is on your left",
          ].map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#C8962F]/40 bg-[#C8962F]/10 text-[11px] font-semibold tabular-nums text-[#B8862F]">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-auto px-5 py-5">
        <button className="w-full rounded-2xl bg-gradient-to-b from-[#F4D58D] to-[#C8962F] py-4 text-[15px] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
          Start walking directions
        </button>
        <button className="mt-2 w-full rounded-2xl border border-black/10 bg-white py-3 text-[13px] font-medium text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          Save for later
        </button>
      </div>
    </div>
  );
}

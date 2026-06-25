export default function FloorMapModern() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F7F5F0] text-[#1A1814]">
      {/* gold accent strip */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      {/* status bar */}
      <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[12px] tracking-tight text-[#6B6256]">
        <span className="font-semibold tabular-nums text-[#1A1814]">9:42</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8962F] shadow-[0_0_8px_rgba(200,150,47,0.5)]" />
          Madison Casino
        </span>
      </div>

      {/* search */}
      <div className="px-5 pb-3 pt-3">
        <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <span className="text-[16px] text-[#B8862F]">⌕</span>
          <input
            placeholder="Search machines, food, restrooms…"
            className="flex-1 bg-transparent text-[14px] text-[#1A1814] placeholder-[#9A9081] outline-none"
          />
          <span className="rounded-lg bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-2 py-1 text-[10px] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">B12</span>
        </div>
      </div>

      {/* map */}
      <div className="relative mx-5 flex-1 overflow-hidden rounded-3xl border border-black/10 bg-[#FFFFFF] shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        {/* radial gold focal glow */}
        <div className="pointer-events-none absolute left-1/2 top-[64%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(200,150,47,0.10),transparent_70%)]" />
        {/* layout grid */}
        <svg className="absolute inset-0 h-full w-full opacity-70">
          <defs>
            <pattern id="floor" width="44" height="44" patternUnits="userSpaceOnUse">
              <rect width="44" height="44" fill="#F2EFE8" />
              <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#E5DFD3" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#floor)" />
        </svg>

        {/* zone shapes */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 360 600" preserveAspectRatio="none">
          <rect x="20" y="40" width="120" height="180" rx="10" fill="#FFFFFF" stroke="#D8D0C0" />
          <rect x="160" y="40" width="180" height="100" rx="10" fill="#FFFFFF" stroke="#D8D0C0" />
          <rect x="160" y="160" width="180" height="180" rx="10" fill="#FFFFFF" stroke="#D8D0C0" />
          <rect x="20" y="240" width="320" height="120" rx="10" fill="#FFFFFF" stroke="#D8D0C0" />
          <rect x="20" y="380" width="200" height="160" rx="10" fill="#F2EFE8" stroke="#B8862F" strokeOpacity="0.5" />
          <rect x="240" y="380" width="100" height="160" rx="10" fill="#FFFFFF" stroke="#D8D0C0" />
          <path d="M 20 600 L 340 600" stroke="#D8D0C0" strokeWidth="1" />
        </svg>

        {/* labels */}
        <div className="absolute left-[7%] top-[10%] text-[9px] uppercase tracking-[0.2em] text-[#9A9081]">North Bank</div>
        <div className="absolute left-[55%] top-[10%] text-[9px] uppercase tracking-[0.2em] text-[#9A9081]">Food Court</div>
        <div className="absolute left-[55%] top-[36%] text-[9px] uppercase tracking-[0.2em] text-[#9A9081]">Main Floor</div>
        <div className="absolute left-[10%] top-[60%] text-[9px] uppercase tracking-[0.2em] text-[#B8862F]">High Stakes</div>
        <div className="absolute right-[10%] top-[60%] text-[9px] uppercase tracking-[0.2em] text-[#9A9081]">Lounge</div>

        {/* pins */}
        <Pin top="22%" left="32%" tone="#0E9F6E" label="Mexican" />
        <Pin top="20%" left="68%" tone="#0E9F6E" label="Buffet" />
        <Pin top="44%" left="46%" tone="#3AA8B8" label="Restroom" />
        <Pin top="42%" left="80%" tone="#3AA8B8" label="Restroom" />
        <Pin top="62%" left="22%" tone="#B8862F" label="HS A14" />
        <Pin top="71%" left="32%" tone="#B8862F" label="HS B07" />
        <Pin top="55%" left="64%" tone="#DC4C3E" label="Exit 3" />

        {/* user dot */}
        <div className="absolute left-[48%] top-[68%] flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center ring-2 ring-[#C8962F]/40 rounded-full">
          <span className="absolute h-6 w-6 animate-ping rounded-full bg-[#C8962F]/40" />
          <span className="h-3.5 w-3.5 rounded-full border-2 border-white bg-gradient-to-b from-[#F4D58D] to-[#C8962F] shadow-[0_6px_20px_rgba(200,150,47,0.30)]" />
        </div>

        {/* zoom controls */}
        <div className="absolute right-3 bottom-3 flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white text-[#1A1814] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <button className="border-b border-black/10 px-3 py-2 text-[14px] hover:bg-[#F2EFE8]">＋</button>
          <button className="border-b border-black/10 px-3 py-2 text-[14px] hover:bg-[#F2EFE8]">－</button>
          <button className="px-3 py-2 text-[14px] text-[#B8862F] hover:bg-[#F2EFE8]">◎</button>
        </div>
      </div>

      {/* category strip */}
      <div className="px-5 pt-4">
        <div className="flex gap-2 overflow-x-auto pb-1 text-[11px] uppercase tracking-[0.12em]">
          {[
            { label: "All", active: true },
            { label: "Machines" },
            { label: "Food" },
            { label: "Restrooms" },
            { label: "High Stakes" },
            { label: "Exits" },
          ].map((c) => (
            <button
              key={c.label}
              className={
                "shrink-0 rounded-full px-3 py-2 " +
                (c.active
                  ? "bg-gradient-to-b from-[#F4D58D] to-[#C8962F] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]"
                  : "border border-black/10 bg-white text-[#6B6256] hover:bg-[#F2EFE8]")
              }
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* bottom sheet */}
      <div className="mx-5 mb-4 mt-3 rounded-3xl border border-black/10 bg-[#FFFFFF] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#C8962F]/30" />
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#B8862F]">Nearby</div>
            <div className="text-[17px] font-semibold tracking-tight tabular-nums">8 places within 2 minutes</div>
          </div>
          <span className="rounded-full border border-black/10 bg-[#F7F5F0] px-2.5 py-1 text-[10px] text-[#6B6256]">Walking</span>
        </div>

        <div className="mt-4 space-y-2">
          {[
            { title: "Restroom · Main floor", meta: "0:38 walk · 110 ft", tone: "#3AA8B8" },
            { title: "High Stakes · Machine A14", meta: "1:05 walk · 220 ft", tone: "#B8862F" },
            { title: "Maya's Cantina (Mexican)", meta: "1:42 walk · 360 ft · Open", tone: "#0E9F6E" },
          ].map((row) => (
            <div key={row.title} className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#F7F5F0] px-3 py-2.5">
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: row.tone, boxShadow: `0 0 8px ${row.tone}` }} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold tracking-tight">{row.title}</div>
                <div className="text-[11px] tabular-nums text-[#6B6256]">{row.meta}</div>
              </div>
              <button className="rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-3 py-1.5 text-[11px] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">Go</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Pin({ top, left, tone, label }: { top: string; left: string; tone: string; label: string }) {
  return (
    <div className="absolute -translate-x-1/2 -translate-y-full" style={{ top, left }}>
      <div className="flex flex-col items-center">
        <div className="rounded-full border border-black/10 bg-white px-2 py-0.5 text-[9px] font-semibold text-[#1A1814] shadow-[0_4px_20px_rgba(0,0,0,0.06)]" style={{ color: tone }}>
          {label}
        </div>
        <div className="-mt-0.5 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent" style={{ borderTopColor: tone }} />
        <div className="-mt-2 h-2 w-2 rounded-full" style={{ background: tone, boxShadow: `0 0 12px ${tone}` }} />
      </div>
    </div>
  );
}

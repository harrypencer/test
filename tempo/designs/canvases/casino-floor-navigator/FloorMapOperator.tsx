export default function FloorMapOperator() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F7F5F0] font-mono text-[#1A1814]">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="flex items-center justify-between border-b border-black/10 bg-[#F2EFE8] px-4 py-2 text-[11px] text-[#6B6256]">
        <span className="tabular-nums text-[#1A1814]">9:42</span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C8962F] shadow-[0_0_8px_rgba(200,150,47,0.5)]" />
          MADISON · ZONE C
        </span>
      </div>

      <div className="flex items-center justify-between border-b border-[#C8962F]/30 px-4 py-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#B8862F]">Venue</div>
          <div className="text-[16px] font-semibold tracking-tight">Madison Casino · Floor 1</div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#C8962F]/30 bg-white text-[#B8862F] shadow-[0_4px_20px_rgba(200,150,47,0.15)]">⊕</div>
      </div>

      <div className="border-b border-black/10 px-4 py-3">
        <div className="flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2.5">
          <span className="text-[12px] text-[#B8862F]">⌕</span>
          <input
            placeholder="Machine number, food, restroom"
            className="flex-1 bg-transparent text-[12px] text-[#1A1814] placeholder-[#9A9081] outline-none"
          />
        </div>
      </div>

      <div className="flex gap-1.5 overflow-x-auto border-b border-black/10 px-4 py-2 text-[10px] uppercase tracking-[0.18em] tabular-nums">
        {["All · 412", "Machines · 287", "Food · 8", "Restrooms · 12", "Exits · 5"].map((c, i) => (
          <button
            key={c}
            className={
              "shrink-0 rounded-md border px-2 py-1.5 " +
              (i === 0 ? "border-[#C8962F] bg-[#C8962F]/10 text-[#B8862F] shadow-[0_4px_16px_rgba(200,150,47,0.20)]" : "border-black/10 bg-white text-[#6B6256] hover:bg-[#F2EFE8]")
            }
          >
            {c}
          </button>
        ))}
      </div>

      <div className="relative flex-1 overflow-hidden bg-[#FFFFFF]">
        <div className="pointer-events-none absolute left-1/2 top-[64%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(200,150,47,0.08),transparent_70%)]" />
        <svg className="absolute inset-0 h-full w-full">
          <defs>
            <pattern id="floorop" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5DFD3" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#floorop)" />
        </svg>

        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 390 460" preserveAspectRatio="none">
          <rect x="14" y="20" width="170" height="180" fill="#F2EFE8" stroke="#D8D0C0" />
          <rect x="200" y="20" width="176" height="80" fill="#F2EFE8" stroke="#D8D0C0" />
          <rect x="200" y="118" width="176" height="180" fill="#F2EFE8" stroke="#D8D0C0" />
          <rect x="14" y="220" width="170" height="78" fill="#FFFFFF" stroke="#B8862F" strokeOpacity="0.5" />
          <rect x="14" y="316" width="362" height="130" fill="#F2EFE8" stroke="#D8D0C0" />
          <text x="22" y="38" fill="#9A9081" fontSize="8" fontFamily="monospace">ZONE A · SLOTS</text>
          <text x="208" y="38" fill="#9A9081" fontSize="8" fontFamily="monospace">FOOD COURT</text>
          <text x="208" y="136" fill="#9A9081" fontSize="8" fontFamily="monospace">MAIN FLOOR · SLOTS</text>
          <text x="22" y="238" fill="#B8862F" fontSize="8" fontFamily="monospace">HIGH STAKES</text>
          <text x="22" y="334" fill="#9A9081" fontSize="8" fontFamily="monospace">LOUNGE · EVENTS</text>
        </svg>

        {[
          { top: 22, left: 16, label: "A12", tone: "#B8862F" },
          { top: 30, left: 35, label: "A14", tone: "#B8862F" },
          { top: 26, left: 65, label: "F1", tone: "#0E9F6E" },
          { top: 14, left: 80, label: "F2", tone: "#0E9F6E" },
          { top: 50, left: 70, label: "R3", tone: "#3AA8B8" },
          { top: 56, left: 88, label: "R4", tone: "#3AA8B8" },
          { top: 58, left: 20, label: "HSA", tone: "#B8862F" },
          { top: 62, left: 36, label: "HSB", tone: "#B8862F" },
          { top: 76, left: 50, label: "E1", tone: "#DC4C3E" },
          { top: 80, left: 84, label: "E2", tone: "#DC4C3E" },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border text-[8px] font-bold tracking-wider"
            style={{
              top: `${p.top}%`,
              left: `${p.left}%`,
              borderColor: p.tone,
              color: p.tone,
              backgroundColor: `${p.tone}1F`,
            }}
          >
            {p.label}
          </div>
        ))}

        <div className="absolute left-[48%] top-[68%] -translate-x-1/2 -translate-y-1/2">
          <div className="relative ring-2 ring-[#C8962F]/40 rounded-full">
            <span className="absolute -inset-2 animate-ping rounded-full bg-[#C8962F]/30" />
            <span className="block h-3 w-3 rounded-full border-2 border-white bg-gradient-to-b from-[#F4D58D] to-[#C8962F] shadow-[0_6px_20px_rgba(200,150,47,0.30)]" />
          </div>
        </div>

        <div className="absolute bottom-2 left-2 rounded-md border border-black/10 bg-white px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          GRID 14·B · MAIN FLOOR
        </div>
        <div className="absolute bottom-2 right-2 flex flex-col overflow-hidden rounded-md border border-black/10 bg-white text-[11px] text-[#1A1814] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <button className="border-b border-black/10 px-2 py-1 hover:bg-[#F2EFE8]">＋</button>
          <button className="border-b border-black/10 px-2 py-1 hover:bg-[#F2EFE8]">－</button>
          <button className="px-2 py-1 text-[#B8862F] hover:bg-[#F2EFE8]">◎</button>
        </div>
      </div>

      <div className="border-t border-[#C8962F]/30 bg-[#FFFFFF]">
        <div className="flex items-center justify-between px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#6B6256]">
          <span>Nearest</span>
          <span className="text-[#B8862F]">By walking time ▾</span>
        </div>
        <div className="divide-y divide-black/5">
          {[
            { code: "RST·12", title: "Restroom · Main floor", meta: "0:38 · 110ft", tone: "#3AA8B8" },
            { code: "HS·A14", title: "Slot A14 · High Stakes", meta: "1:05 · 220ft", tone: "#B8862F" },
            { code: "FOOD·MX", title: "Maya's Cantina · Mexican", meta: "1:42 · 360ft · open", tone: "#0E9F6E" },
          ].map((row) => (
            <div key={row.code} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F7F5F0]">
              <span
                className="rounded-md border px-1.5 py-0.5 text-[9px] font-bold tracking-wider"
                style={{ color: row.tone, borderColor: row.tone }}
              >
                {row.code}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[12px] font-semibold">{row.title}</div>
                <div className="text-[10px] tabular-nums text-[#6B6256]">{row.meta}</div>
              </div>
              <button className="rounded-md border border-[#C8962F] bg-[#C8962F]/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#B8862F] shadow-[0_4px_16px_rgba(200,150,47,0.20)]">
                Go
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

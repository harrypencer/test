export default function SearchOperator() {
  return (
    <div className="flex h-full w-full flex-col bg-[#F7F5F0] font-mono text-[#1A1814]">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="px-4 pb-1 pt-3 text-[11px] tabular-nums text-[#6B6256]">9:42 · MADISON CASINO</div>

      <div className="flex items-center gap-2 border-b border-black/10 px-4 py-3">
        <button className="rounded-md border border-black/10 bg-white px-2.5 py-1.5 text-[12px] text-[#1A1814] hover:bg-[#F2EFE8]">←</button>
        <div className="flex flex-1 items-center gap-2 rounded-md border border-[#C8962F]/60 bg-[#C8962F]/10 px-3 py-2 shadow-[0_4px_16px_rgba(200,150,47,0.15)]">
          <span className="text-[12px] text-[#B8862F]">⌕</span>
          <span className="text-[12px] tracking-tight text-[#1A1814]">QUERY: "machine 4287"</span>
        </div>
      </div>

      <div className="flex border-b border-black/10 text-[10px] uppercase tracking-[0.2em] tabular-nums">
        {["All · 4", "Machines · 4", "Food · 0", "Other · 0"].map((t, i) => (
          <button
            key={t}
            className={
              "flex-1 px-2 py-2.5 " +
              (i === 0 ? "border-b-2 border-[#C8962F] text-[#B8862F]" : "text-[#9A9081]")
            }
          >
            {t}
          </button>
        ))}
      </div>

      <div className="relative h-40 border-b border-black/10 bg-[#FFFFFF]">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(200,150,47,0.08),transparent_70%)]" />
        <svg className="absolute inset-0 h-full w-full">
          <defs>
            <pattern id="srop" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5DFD3" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#srop)" />
        </svg>
        {[
          { x: 22, y: 30, label: "1" },
          { x: 68, y: 36, label: "2" },
          { x: 30, y: 70, label: "3" },
          { x: 76, y: 74, label: "4" },
        ].map((p) => (
          <div
            key={p.label}
            className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border-2 border-[#C8962F] bg-white text-[10px] font-bold tabular-nums text-[#B8862F] shadow-[0_4px_12px_rgba(200,150,47,0.25)]"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            {p.label}
          </div>
        ))}
        <div className="absolute bottom-1 left-2 rounded-sm border border-black/10 bg-white px-1.5 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          4 matches · grid view
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-[#C8962F]/30 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#6B6256]">
        <span>Result list</span>
        <span className="text-[#B8862F]">Sort: distance ▾</span>
      </div>

      <div className="flex-1 divide-y divide-black/5">
        {[
          { n: 1, code: "M·4287", title: "Slot 4287 · Diamond Reels", meta: "Main · 220ft · Replaced 4101", tone: "#B8862F" },
          { n: 2, code: "M·4287B", title: "Slot 4287B · Diamond Reels Deluxe", meta: "High Stakes · 340ft", tone: "#B8862F" },
          { n: 3, code: "M·4288", title: "Slot 4288 · Buffalo Gold", meta: "Main · 240ft", tone: "#B8862F" },
          { n: 4, code: "M·4290", title: "Slot 4290 · Lightning Link", meta: "Main · 260ft", tone: "#B8862F" },
        ].map((r) => (
          <div key={r.n} className="flex items-center gap-3 px-4 py-3 hover:bg-[#F7F5F0]">
            <div className="flex h-7 w-7 items-center justify-center rounded-md border border-[#C8962F] bg-[#C8962F]/10 text-[11px] font-bold tabular-nums text-[#B8862F] shadow-[0_4px_12px_rgba(200,150,47,0.20)]">
              {r.n}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#6B6256]">{r.code}</span>
              </div>
              <div className="truncate text-[12px] font-semibold text-[#1A1814]">{r.title}</div>
              <div className="text-[10px] tabular-nums text-[#6B6256]">{r.meta}</div>
            </div>
            <button className="rounded-md border border-[#C8962F] bg-[#C8962F]/10 px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#B8862F] shadow-[0_4px_16px_rgba(200,150,47,0.20)]">
              Route
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-[#C8962F]/30 px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-[#6B6256]">
        Tip: try old machine number 4101 → replaced by 4287
      </div>
    </div>
  );
}

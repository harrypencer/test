export default function FoodModern() {
  const food = [
    { name: "Maya's Cantina", cuisine: "Mexican", meta: "Open · 0.8 min · 360 ft", tone: "#0E9F6E", note: "Today: $5 tacos" },
    { name: "Northside Grill", cuisine: "Burgers", meta: "Open · 1.2 min · 510 ft", tone: "#DC4C3E" },
    { name: "Harvest Buffet", cuisine: "All-you-can-eat", meta: "Open · 2.0 min · 720 ft", tone: "#C8962F", note: "Seating 15 min" },
    { name: "Eastern Star", cuisine: "Asian fusion", meta: "Closed · opens 4pm", tone: "#7C6FD6", closed: true },
    { name: "Lobby Bar", cuisine: "Drinks · light bites", meta: "Open · 1.5 min · 600 ft", tone: "#3AA8B8" },
  ];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-[#F7F5F0] text-[#1A1814]">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="px-5 pt-3 pb-1 text-[12px] tabular-nums text-[#6B6256]">9:42</div>

      <div className="flex items-center gap-3 px-5 py-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">←</button>
        <div className="flex-1">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#6B6256]">Browse</div>
          <div className="text-[20px] font-semibold tracking-tight">Food & drink</div>
        </div>
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">⌕</button>
      </div>

      <div className="flex gap-2 overflow-x-auto px-5 pb-3 text-[11px]">
        {[
          { label: "All", on: true },
          { label: "Open now" },
          { label: "Mexican" },
          { label: "Buffet" },
          { label: "Burgers" },
          { label: "Drinks" },
        ].map((c) => (
          <button
            key={c.label}
            className={
              "shrink-0 rounded-full px-3 py-1.5 " +
              (c.on
                ? "bg-gradient-to-b from-[#F4D58D] to-[#C8962F] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]"
                : "border border-black/10 bg-white text-[#6B6256] shadow-[0_4px_20px_rgba(0,0,0,0.06)]")
            }
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mx-5 mb-3 overflow-hidden rounded-3xl border border-black/10 bg-[#F2EFE8] shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
        <div className="relative h-40">
          <svg className="absolute inset-0 h-full w-full">
            <defs>
              <pattern id="fdm" width="28" height="28" patternUnits="userSpaceOnUse">
                <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#D8D2C6" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#fdm)" />
          </svg>
          {[
            { top: "28%", left: "22%", tone: "#0E9F6E", label: "MX" },
            { top: "30%", left: "55%", tone: "#DC4C3E", label: "BG" },
            { top: "65%", left: "40%", tone: "#C8962F", label: "BF" },
            { top: "70%", left: "78%", tone: "#3AA8B8", label: "BAR" },
          ].map((p) => (
            <div key={p.label} className="absolute -translate-x-1/2 -translate-y-full" style={{ top: p.top, left: p.left }}>
              <div className="flex flex-col items-center">
                <div className="rounded-full px-2.5 py-1 text-[10px] font-bold text-white" style={{ background: p.tone }}>
                  {p.label}
                </div>
                <div className="-mt-0.5 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent" style={{ borderTopColor: p.tone }} />
              </div>
            </div>
          ))}
          <div className="absolute left-[48%] top-[88%] -translate-x-1/2 -translate-y-1/2">
            <span className="block h-3 w-3 rounded-full border-2 border-white bg-[#1A1814] shadow-[0_2px_6px_rgba(0,0,0,0.2)]" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-5 pb-2 text-[11px] uppercase tracking-[0.2em] text-[#6B6256]">
        <span className="tabular-nums">5 spots</span>
        <span className="text-[#B8862F]">Distance ▾</span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto px-5 pb-5">
        {food.map((f) => (
          <div
            key={f.name}
            className={"rounded-2xl border bg-white p-4 shadow-[0_4px_20px_rgba(0,0,0,0.06)] " + (f.closed ? "border-black/10 opacity-60" : "border-black/10")}
          >
            <div className="flex items-start gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full text-[11px] font-bold text-white"
                style={{ background: f.tone }}
              >
                {f.cuisine.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[14px] font-semibold text-[#1A1814]">{f.name}</span>
                  {f.note && !f.closed && (
                    <span className="rounded-full border border-[#C8962F]/30 bg-[#C8962F]/10 px-2 py-0.5 text-[10px] font-semibold text-[#B8862F]">
                      {f.note}
                    </span>
                  )}
                </div>
                <div className="text-[12px] text-[#6B6256]">{f.cuisine}</div>
                <div className="mt-0.5 text-[11px] tabular-nums text-[#6B6256]">{f.meta}</div>
              </div>
              {!f.closed && (
                <button className="rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-3 py-1.5 text-[11px] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">Go</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

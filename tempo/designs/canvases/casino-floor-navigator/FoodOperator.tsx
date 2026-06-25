export default function FoodOperator() {
  return (
    <div className="flex h-full w-full flex-col bg-[#F7F5F0] font-mono text-[#1A1814]">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="border-b border-black/10 px-4 pb-2 pt-3 text-[11px] tabular-nums text-[#6B6256]">
        9:42 · MADISON · FOOD CATALOG
      </div>

      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
        <button className="rounded-md border border-black/10 bg-white px-2.5 py-1 text-[12px] text-[#1A1814]">←</button>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B6256]">Food & drink · 5</span>
        <button className="rounded-md border border-[#C8962F]/40 bg-[#C8962F]/10 px-2.5 py-1 text-[12px] text-[#B8862F]">⌕</button>
      </div>

      <div className="flex flex-wrap gap-1 border-b border-black/10 px-4 py-2 text-[10px] uppercase tracking-[0.18em]">
        {[
          { label: "All · 5", on: true },
          { label: "Open · 4" },
          { label: "MX" },
          { label: "BG" },
          { label: "BF" },
          { label: "BAR" },
          { label: "ASN" },
        ].map((c) => (
          <button
            key={c.label}
            className={
              "rounded-sm border px-2 py-1 " +
              (c.on ? "border-[#C8962F] bg-[#C8962F]/10 text-[#B8862F]" : "border-black/10 bg-white text-[#6B6256]")
            }
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="border-b border-black/10 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
        <div className="flex">
          <div className="w-12">Code</div>
          <div className="flex-1">Spot</div>
          <div className="w-20 text-right">Dist</div>
          <div className="w-14 text-right">Status</div>
        </div>
      </div>

      <div className="flex-1 divide-y divide-black/10">
        {[
          { code: "MX·01", name: "Maya's Cantina", cuisine: "Mexican · taco specials", dist: "360 ft", status: "OPEN", tone: "#0E9F6E" },
          { code: "BG·01", name: "Northside Grill", cuisine: "Burgers · house fries", dist: "510 ft", status: "OPEN", tone: "#DC4C3E" },
          { code: "BF·01", name: "Harvest Buffet", cuisine: "All-you-can-eat · 15min wait", dist: "720 ft", status: "OPEN", tone: "#C8962F" },
          { code: "ASN·01", name: "Eastern Star", cuisine: "Asian fusion", dist: "—", status: "4PM", tone: "#7C6FD6" },
          { code: "BAR·01", name: "Lobby Bar", cuisine: "Drinks · light bites", dist: "600 ft", status: "OPEN", tone: "#3AA8B8" },
        ].map((r) => (
          <div key={r.code} className="flex items-center gap-2 px-4 py-3">
            <span
              className="w-12 rounded-md border px-1 py-1 text-center text-[9px] font-bold tracking-wider"
              style={{ color: r.tone, borderColor: r.tone }}
            >
              {r.code}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12px] font-semibold text-[#1A1814]">{r.name}</div>
              <div className="text-[10px] text-[#6B6256]">{r.cuisine}</div>
            </div>
            <div className="w-20 text-right text-[11px] font-semibold tabular-nums text-[#1A1814]">{r.dist}</div>
            <span
              className="w-14 rounded-md px-1 py-0.5 text-center text-[9px] font-bold tracking-wider"
              style={{ color: r.status === "OPEN" ? "#0E9F6E" : "#6B6256", background: r.status === "OPEN" ? "#0E9F6E1A" : "#6B625615" }}
            >
              {r.status}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-[#C8962F]/30 bg-[#F2EFE8] px-4 py-2 text-[10px] uppercase tracking-[0.2em] tabular-nums text-[#9A9081]">
        Updated by casino ops 12 min ago
      </div>
    </div>
  );
}

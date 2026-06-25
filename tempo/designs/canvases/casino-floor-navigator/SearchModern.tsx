export default function SearchModern() {
  const results = [
    { kind: "Machine", code: "4287", title: "Slot 4287 · Diamond Reels", meta: "Main floor · 220 ft", tone: "#B8862F", note: "Replaced 4101" },
    { kind: "Machine", code: "4287B", title: "Slot 4287B · Diamond Reels Deluxe", meta: "High Stakes · 340 ft", tone: "#B8862F" },
    { kind: "Machine", code: "4288", title: "Slot 4288 · Buffalo Gold", meta: "Main floor · 240 ft", tone: "#B8862F" },
    { kind: "Machine", code: "4290", title: "Slot 4290 · Lightning Link", meta: "Main floor · 260 ft", tone: "#B8862F" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F7F5F0] text-[#1A1814]">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#B8862F] via-[#F4D58D] to-[#B8862F]" />
      <div className="px-5 pb-1 pt-3 text-[12px] tabular-nums text-[#6B6256]">9:42</div>

      <div className="flex items-center gap-3 px-5 py-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#6B6256] hover:bg-[#F2EFE8]">←</button>
        <div className="flex flex-1 items-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-2.5 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
          <span className="text-[14px] text-[#B8862F]">⌕</span>
          <input
            value="machine 4287"
            readOnly
            className="flex-1 bg-transparent text-[14px] text-[#1A1814] outline-none"
          />
          <button className="text-[16px] text-[#6B6256]">✕</button>
        </div>
      </div>

      <div className="mx-5 mb-3 overflow-hidden rounded-3xl border border-black/10 bg-[#FFFFFF] shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <div className="relative h-44">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(200,150,47,0.10),transparent_70%)]" />
          <svg className="absolute inset-0 h-full w-full">
            <defs>
              <pattern id="srm" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#E5DFD3" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#srm)" />
          </svg>
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 340 176" preserveAspectRatio="none">
            <rect x="20" y="20" width="120" height="60" rx="6" fill="#F2EFE8" stroke="#D8D0C0" />
            <rect x="160" y="20" width="160" height="60" rx="6" fill="#F2EFE8" stroke="#D8D0C0" />
            <rect x="20" y="100" width="300" height="60" rx="6" fill="#F2EFE8" stroke="#D8D0C0" />
          </svg>

          {[
            { top: "32%", left: "22%" },
            { top: "36%", left: "68%" },
            { top: "72%", left: "30%" },
            { top: "76%", left: "76%" },
          ].map((p, i) => (
            <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={p}>
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] text-[11px] font-bold tabular-nums text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
                {i + 1}
              </div>
            </div>
          ))}
          <div className="absolute left-[48%] top-[88%] -translate-x-1/2 -translate-y-1/2 ring-2 ring-[#C8962F]/40 rounded-full">
            <span className="block h-3 w-3 rounded-full border-2 border-white bg-[#C8962F]" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-5 pb-2 text-[11px] uppercase tracking-[0.2em] text-[#6B6256]">
        <span className="tabular-nums">4 results</span>
        <span className="text-[#B8862F]">Distance ▾</span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto px-5 pb-5">
        {results.map((r, i) => (
          <div key={r.code} className="rounded-2xl border border-black/10 bg-[#FFFFFF] p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] text-[12px] font-bold tabular-nums text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
                {i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#C8962F]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B8862F]">
                    {r.kind}
                  </span>
                  {r.note && (
                    <span className="rounded-full border border-black/10 bg-[#F7F5F0] px-2 py-0.5 text-[10px] text-[#6B6256]">{r.note}</span>
                  )}
                </div>
                <div className="mt-1.5 text-[14px] font-semibold tracking-tight text-[#1A1814]">{r.title}</div>
                <div className="text-[12px] tabular-nums text-[#6B6256]">{r.meta}</div>
              </div>
              <button className="rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-3 py-1.5 text-[11px] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">Navigate</button>
            </div>
          </div>
        ))}

        <div className="pt-2 text-center text-[11px] text-[#9A9081]">
          Looking for an old machine number? Try 4101 (replaced by 4287)
        </div>
      </div>
    </div>
  );
}

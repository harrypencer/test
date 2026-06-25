function Kpi({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: string }) {
  return (
    <div className="rounded-3xl border border-black/5 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
      <div className="text-[11px] uppercase tracking-[0.2em] text-[#6B6256]">{label}</div>
      <div className="mt-1 text-[26px] font-semibold tabular-nums tracking-tight" style={{ color: tone }}>
        {value}
      </div>
      <div className="text-[11px] text-[#9A9081]">{sub}</div>
    </div>
  );
}

export default function AdminDashboardModern() {
  return (
    <div className="relative flex h-full w-full bg-[#F7F5F0] text-[#1A1814]">
      <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#C8962F]/70 to-transparent" />
      <aside className="flex w-60 flex-col border-r border-black/5 bg-white px-4 py-5">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-[#F4D58D] to-[#C8962F] text-[14px] font-black text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">M</div>
          <div>
            <div className="text-[13px] font-semibold text-[#1A1814]">Madison Casino</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#B8862F]">Floor ops</div>
          </div>
        </div>

        <nav className="flex flex-col gap-1 text-[13px]">
          {[
            ["Overview", true],
            ["Machines", false],
            ["Food & amenities", false],
            ["Floor plan editor", false],
            ["Analytics", false],
            ["Team", false],
            ["Settings", false],
          ].map(([label, active]) => (
            <button
              key={label as string}
              className={
                "flex items-center justify-between rounded-xl px-3 py-2 text-left " +
                (active
                  ? "border border-[#C8962F]/30 bg-[#C8962F]/[0.12] font-semibold text-[#B8862F]"
                  : "text-[#6B6256] hover:bg-black/[0.04] hover:text-[#1A1814]")
              }
            >
              {label as string}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-[#C8962F]/30 bg-gradient-to-b from-[#C8962F]/[0.10] to-transparent p-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#B8862F]">App preview</div>
          <div className="mt-1 text-[12px] font-semibold text-[#1A1814]">76% of patrons opened the app this week</div>
        </div>
      </aside>

      <section className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-black/5 bg-white px-7 py-4">
          <div>
            <div className="text-[12px] uppercase tracking-[0.22em] text-[#B8862F]">Floor ops · today</div>
            <div className="text-[22px] font-semibold tracking-tight text-[#1A1814]">Madison · Main Floor</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-xl border border-black/10 bg-white px-3 py-2 text-[12px] text-[#6B6256] hover:bg-[#F2EFE8]">Export</button>
            <button className="rounded-xl bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-4 py-2 text-[13px] font-semibold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">+ Add machine</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 px-7 py-4">
          <Kpi label="Machines on floor" value="412" sub="+6 this week" tone="#1A1814" />
          <Kpi label="Food spots open" value="4 / 5" sub="Eastern Star opens 4pm" tone="#0E9F6E" />
          <Kpi label="Searches today" value="3,420" sub="↑ 18% vs avg" tone="#B8862F" />
          <Kpi label="Pending replacements" value="3" sub="2 require photo" tone="#DC4C3E" />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-3 px-7 pb-6">
          <div className="col-span-2 flex flex-col rounded-3xl border border-black/5 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-semibold text-[#1A1814]">Floor plan editor</div>
                <div className="text-[11px] text-[#6B6256]">Drag machines to update their position. Live in patron app within 60 seconds.</div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-black/10 bg-[#F2EFE8] p-0.5 text-[11px]">
                {["All", "Slots", "Food", "Amenities"].map((t, i) => (
                  <button key={t} className={"rounded-full px-3 py-1 " + (i === 0 ? "bg-gradient-to-b from-[#F4D58D] to-[#C8962F] font-semibold text-black" : "text-[#6B6256]")}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden rounded-2xl border border-black/10 bg-[#F2EFE8]">
              <svg className="absolute inset-0 h-full w-full opacity-60">
                <defs>
                  <pattern id="adm" width="32" height="32" patternUnits="userSpaceOnUse">
                    <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1A1814" strokeOpacity="0.06" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#adm)" />
              </svg>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 500">
                <rect x="30" y="40" width="240" height="180" rx="10" fill="#FFFFFF" stroke="#1A1814" strokeOpacity="0.08" />
                <rect x="290" y="40" width="300" height="80" rx="10" fill="#FFFFFF" stroke="#1A1814" strokeOpacity="0.08" />
                <rect x="290" y="140" width="300" height="200" rx="10" fill="#FFFFFF" stroke="#1A1814" strokeOpacity="0.08" />
                <rect x="30" y="240" width="240" height="100" rx="10" fill="#C8962F" fillOpacity="0.12" stroke="#C8962F" strokeOpacity="0.4" />
                <rect x="30" y="360" width="560" height="100" rx="10" fill="#FFFFFF" stroke="#1A1814" strokeOpacity="0.08" />
                <text x="40" y="58" fill="#6B6256" fontSize="10" fontFamily="sans-serif">Zone A · Slots</text>
                <text x="298" y="58" fill="#6B6256" fontSize="10" fontFamily="sans-serif">Food Court</text>
                <text x="298" y="158" fill="#6B6256" fontSize="10" fontFamily="sans-serif">Main Floor · Slots</text>
                <text x="40" y="258" fill="#B8862F" fontSize="10" fontFamily="sans-serif">High Stakes</text>
                <text x="40" y="378" fill="#6B6256" fontSize="10" fontFamily="sans-serif">Lounge</text>
              </svg>

              {[
                { x: 12, y: 20, label: "A12", tone: "#C8962F" },
                { x: 28, y: 28, label: "A14", tone: "#C8962F" },
                { x: 48, y: 16, label: "F1", tone: "#0E9F6E" },
                { x: 66, y: 14, label: "F2", tone: "#0E9F6E" },
                { x: 56, y: 50, label: "R3", tone: "#3AA8B8" },
                { x: 78, y: 56, label: "R4", tone: "#3AA8B8" },
                { x: 14, y: 58, label: "HSA", tone: "#C8962F" },
                { x: 28, y: 64, label: "HSB", tone: "#C8962F" },
                { x: 50, y: 80, label: "E1", tone: "#DC4C3E" },
                { x: 78, y: 80, label: "E2", tone: "#DC4C3E" },
              ].map((p, i) => (
                <div
                  key={i}
                  className="absolute flex h-7 w-9 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-md text-[10px] font-bold text-black shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
                  style={{ left: `${p.x}%`, top: `${p.y}%`, background: p.tone }}
                >
                  {p.label}
                </div>
              ))}

              <div className="absolute bottom-3 left-3 rounded-md border border-black/10 bg-white/80 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[#6B6256] backdrop-blur-xl">
                Floor plan v3.2 · Updated 12 min ago
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-black/5 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-semibold text-[#1A1814]">Replacement queue</div>
              <button className="text-[11px] text-[#B8862F]">View all</button>
            </div>
            <div className="space-y-2.5">
              {[
                { old: "4101", neu: "4287", status: "Linked · live", tone: "#0E9F6E" },
                { old: "3022", neu: "3022B", status: "Linked · needs photo", tone: "#B8862F" },
                { old: "2887", neu: "—", status: "Awaiting new SKU", tone: "#DC4C3E" },
              ].map((r) => (
                <div key={r.old} className="rounded-2xl border border-black/5 bg-[#F7F5F0] p-3">
                  <div className="flex items-center gap-2 text-[13px] font-semibold">
                    <span className="rounded-md bg-black/5 px-2 py-0.5 tabular-nums text-[#6B6256] line-through">{r.old}</span>
                    <span className="text-[#9A9081]">→</span>
                    <span className="rounded-md bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-2 py-0.5 tabular-nums font-bold text-black">{r.neu}</span>
                  </div>
                  <div className="mt-1.5 text-[11px]" style={{ color: r.tone }}>{r.status}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-2 rounded-3xl border border-black/5 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-semibold text-[#1A1814]">Top patron searches · today</div>
              <span className="text-[11px] tabular-nums text-[#6B6256]">3,420 searches</span>
            </div>
            <div className="space-y-3 text-[12px]">
              {[
                { term: "machine 4287", count: 412, bar: "82%" },
                { term: "restroom", count: 380, bar: "76%" },
                { term: "Mexican food", count: 318, bar: "63%" },
                { term: "high stakes", count: 286, bar: "57%" },
                { term: "machine 4101", count: 197, bar: "39%" },
              ].map((row) => (
                <div key={row.term}>
                  <div className="mb-1 flex items-center justify-between text-[#6B6256]">
                    <span>{row.term}</span>
                    <span className="font-semibold tabular-nums text-[#1A1814]">{row.count}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-black/5">
                    <div className="h-1.5 rounded-full bg-gradient-to-r from-[#C8962F] to-[#F4D58D] shadow-[0_0_10px_rgba(200,150,47,0.4)]" style={{ width: row.bar }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-black/5 bg-white p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
            <div className="mb-3 text-[15px] font-semibold text-[#1A1814]">Recent activity</div>
            <div className="space-y-2.5 text-[12px]">
              {[
                ["Carla M.", "moved A14 → new coords", "2m"],
                ["Eric B.", "marked Eastern Star closed", "14m"],
                ["Carla M.", "added Maya's Cantina special", "1h"],
                ["System", "synced floor plan v3.2", "12m"],
              ].map(([who, what, when]) => (
                <div key={what} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C8962F] shadow-[0_0_8px_rgba(200,150,47,0.5)]" />
                  <div className="flex-1">
                    <div className="text-[#6B6256]">
                      <span className="font-semibold text-[#1A1814]">{who}</span> {what}
                    </div>
                    <div className="text-[11px] tabular-nums text-[#9A9081]">{when} ago</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

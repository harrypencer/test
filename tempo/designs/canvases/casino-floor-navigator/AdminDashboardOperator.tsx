function Kpi({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: string }) {
  return (
    <div className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2.5 backdrop-blur-xl">
      <div className="text-[9px] uppercase tracking-[0.25em] text-[#9CA3AF]">{label}</div>
      <div className="mt-0.5 text-[22px] font-bold tabular-nums tracking-tight" style={{ color: tone }}>
        {value}
      </div>
      <div className="text-[9px] uppercase tracking-[0.22em] text-[#6B7280]">{sub}</div>
    </div>
  );
}

export default function AdminDashboardOperator() {
  return (
    <div className="relative flex h-full w-full bg-[#08090C] font-mono text-[#E5E7EB]">
      <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#E5B45B]/70 to-transparent" />
      <aside className="flex w-56 flex-col border-r border-white/10 bg-[#101218] px-3 py-4">
        <div className="mb-4 px-2">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#E5B45B]">Casino Ops</div>
          <div className="text-[16px] font-bold tracking-tight text-white">MAYWOOD GAMING</div>
        </div>
        <div className="mb-3 rounded-md border border-[#E5B45B]/20 bg-white/[0.04] px-3 py-2 text-[11px]">
          <div className="text-[9px] uppercase tracking-[0.22em] text-[#9CA3AF]">Active venue</div>
          <div className="font-bold text-[#F4D58D]">MADISON · FLOOR 1</div>
        </div>

        <nav className="space-y-0.5 text-[10px] uppercase tracking-[0.22em]">
          {[
            ["[ ▣ ]", "Overview", true],
            ["[ ⊙ ]", "Machines", false],
            ["[ ⌘ ]", "Floor plan", false],
            ["[ ⊞ ]", "Food / Amenities", false],
            ["[ ⌗ ]", "Replacements", false],
            ["[ ≡ ]", "Analytics", false],
            ["[ ☷ ]", "Patrons", false],
            ["[ ⚙ ]", "Settings", false],
          ].map(([g, label, active]) => (
            <button
              key={label as string}
              className={
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left " +
                (active ? "border border-[#E5B45B]/25 bg-white/[0.06] text-[#F4D58D]" : "text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white")
              }
            >
              <span className="text-[9px]">{g as string}</span>
              {label as string}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-md border border-[#E5B45B]/25 bg-gradient-to-b from-[#E5B45B]/[0.12] to-transparent px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[#F4D58D]">
          ▶ SYNC TO PATRON APP · 12m
        </div>
      </aside>

      <section className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#101218] px-6 py-3">
          <div>
            <div className="text-[9px] uppercase tracking-[0.26em] text-[#E5B45B]">SHIFT 06·25 · DAY</div>
            <div className="text-[18px] font-bold tracking-tight text-white">MADISON · MAIN FLOOR · ZONE C</div>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em]">
            <span className="rounded-md border border-[#10B981]/50 bg-[#10B981]/15 px-2 py-1 text-[#10B981]">● PUBLISHED</span>
            <button className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[#D1D5DB] hover:bg-white/[0.06]">EXPORT CSV</button>
            <button className="rounded-md bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-3 py-1 font-semibold text-black shadow-[0_0_16px_rgba(229,180,91,0.35)]">+ NEW MACHINE</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 border-b border-white/10 bg-[#0B0D12] px-6 py-3">
          <Kpi label="MACHINES" value="412" sub="+6 / WK" tone="#F4F4F5" />
          <Kpi label="FOOD OPEN" value="4/5" sub="EAST·STAR · 4PM" tone="#10B981" />
          <Kpi label="SEARCHES" value="3420" sub="↑18% AVG" tone="#E5B45B" />
          <Kpi label="REPLACEMENTS" value="3" sub="2 NEED PHOTO" tone="#E0524A" />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-2 p-2">
          <div className="col-span-2 flex flex-col rounded-md border border-white/10 bg-white/[0.04] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[#9CA3AF]">
              <span>[ MACHINE INVENTORY · 412 ]</span>
              <div className="flex gap-1.5">
                {["ALL", "ZONE A", "MAIN", "HIGH STAKES"].map((t, i) => (
                  <button
                    key={t}
                    className={
                      "rounded-sm border px-1.5 py-0.5 text-[9px] " +
                      (i === 0 ? "border-[#E5B45B]/50 bg-[#E5B45B]/10 text-[#F4D58D]" : "border-white/10 text-[#9CA3AF]")
                    }
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <table className="w-full text-[10px]">
              <thead className="bg-white/[0.03] text-[9px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                <tr>
                  <th className="px-3 py-1.5 text-left">CODE</th>
                  <th className="px-3 py-1.5 text-left">MACHINE</th>
                  <th className="px-3 py-1.5 text-left">ZONE</th>
                  <th className="px-3 py-1.5 text-left">REPLACES</th>
                  <th className="px-3 py-1.5 text-left">INSTALLED</th>
                  <th className="px-3 py-1.5 text-left">STATUS</th>
                </tr>
              </thead>
              <tbody className="text-[#D1D5DB]">
                {[
                  { code: "M·4287", name: "Diamond Reels", zone: "HIGH STAKES", repl: "4101", inst: "MAR 2026", status: "LIVE", color: "#10B981" },
                  { code: "M·4287B", name: "Diamond Reels Deluxe", zone: "HIGH STAKES", repl: "—", inst: "MAR 2026", status: "LIVE", color: "#10B981" },
                  { code: "M·4288", name: "Buffalo Gold", zone: "MAIN", repl: "—", inst: "FEB 2026", status: "LIVE", color: "#10B981" },
                  { code: "M·4290", name: "Lightning Link", zone: "MAIN", repl: "—", inst: "FEB 2026", status: "LIVE", color: "#10B981" },
                  { code: "M·3022B", name: "Wheel of Fortune", zone: "MAIN", repl: "3022", inst: "JUN 2026", status: "NEEDS PHOTO", color: "#E5B45B" },
                  { code: "M·2887", name: "(awaiting new SKU)", zone: "ZONE A", repl: "—", inst: "—", status: "PENDING", color: "#E0524A" },
                  { code: "M·1102", name: "Cleopatra II", zone: "ZONE A", repl: "—", inst: "JAN 2024", status: "LIVE", color: "#10B981" },
                ].map((r) => (
                  <tr key={r.code} className="border-t border-white/[0.06]">
                    <td className="px-3 py-2 font-bold tabular-nums text-white">{r.code}</td>
                    <td className="px-3 py-2">{r.name}</td>
                    <td className="px-3 py-2 uppercase tracking-wider text-[#9CA3AF]">{r.zone}</td>
                    <td className="px-3 py-2 tabular-nums text-[#9CA3AF]">{r.repl}</td>
                    <td className="px-3 py-2 text-[#9CA3AF]">{r.inst}</td>
                    <td className="px-3 py-2">
                      <span
                        className="rounded-sm px-1.5 py-0.5 text-[9px] font-bold tracking-wider"
                        style={{ color: r.color, background: `${r.color}15`, border: `1px solid ${r.color}40` }}
                      >
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-auto flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#9CA3AF]">
              <span className="tabular-nums">Showing 1–7 of 412</span>
              <span className="text-[#E5B45B]">⇣ EXPORT FULL · 412 ROWS</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="rounded-md border border-white/10 bg-white/[0.04] backdrop-blur-xl">
              <div className="border-b border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                [ REPLACEMENT QUEUE · 3 ]
              </div>
              <div className="divide-y divide-white/[0.06] text-[11px]">
                {[
                  { old: "4101", neu: "4287", status: "LIVE", color: "#10B981" },
                  { old: "3022", neu: "3022B", status: "NEEDS PHOTO", color: "#E5B45B" },
                  { old: "2887", neu: "—", status: "AWAITING SKU", color: "#E0524A" },
                ].map((r) => (
                  <div key={r.old} className="flex items-center gap-2 px-3 py-2.5">
                    <span className="rounded-sm bg-white/10 px-1.5 py-0.5 tabular-nums text-[#9CA3AF] line-through">{r.old}</span>
                    <span className="text-[#6B7280]">→</span>
                    <span className="rounded-sm bg-gradient-to-b from-[#F4D58D] to-[#C8962F] px-1.5 py-0.5 font-bold tabular-nums text-black">{r.neu}</span>
                    <span
                      className="ml-auto rounded-sm px-1.5 py-0.5 text-[9px] font-bold tracking-wider"
                      style={{ color: r.color, background: `${r.color}15`, border: `1px solid ${r.color}40` }}
                    >
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 rounded-md border border-white/10 bg-white/[0.04] backdrop-blur-xl">
              <div className="border-b border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                [ TOP PATRON SEARCHES · TODAY ]
              </div>
              <div className="space-y-2 px-3 py-3 text-[11px]">
                {[
                  { term: "machine 4287", count: 412, bar: 82 },
                  { term: "restroom", count: 380, bar: 76 },
                  { term: "Mexican food", count: 318, bar: 63 },
                  { term: "high stakes", count: 286, bar: 57 },
                  { term: "machine 4101", count: 197, bar: 39 },
                ].map((row) => (
                  <div key={row.term}>
                    <div className="mb-0.5 flex items-center justify-between">
                      <span className="text-[#D1D5DB]">{row.term}</span>
                      <span className="font-bold tabular-nums text-white">{row.count}</span>
                    </div>
                    <div className="h-1 w-full bg-white/10">
                      <div className="h-1 bg-gradient-to-r from-[#C8962F] to-[#F4D58D]" style={{ width: `${row.bar}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-white/10 bg-white/[0.04] backdrop-blur-xl">
              <div className="border-b border-white/10 bg-white/[0.03] px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#9CA3AF]">
                [ ACTIVITY LOG ]
              </div>
              <div className="divide-y divide-white/[0.06] text-[10px]">
                {[
                  ["CARLA M.", "MOVED A14 → 14·B", "2M"],
                  ["ERIC B.", "MARKED EAST·STAR CLOSED", "14M"],
                  ["SYSTEM", "FLOOR PLAN v3.2 PUBLISHED", "12M"],
                ].map(([who, what, when]) => (
                  <div key={what} className="flex items-center justify-between px-3 py-1.5">
                    <span className="font-bold text-[#F4D58D]">{who}</span>
                    <span className="flex-1 px-2 text-[#D1D5DB]">{what}</span>
                    <span className="tabular-nums text-[#6B7280]">{when}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

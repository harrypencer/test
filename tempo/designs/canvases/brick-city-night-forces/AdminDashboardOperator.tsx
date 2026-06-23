function KpiO({ label, value, sub, tone }: { label: string; value: string; sub: string; tone: string }) {
  return (
    <div className="rounded-3xl border border-[#1f1f22] bg-[#13131a] p-4">
      <div className="text-[11px] uppercase tracking-[0.22em] text-[#a3a3a8]">{label}</div>
      <div className="mt-1 text-[26px] font-semibold" style={{ color: tone }}>{value}</div>
      <div className="text-[11px] text-[#a3a3a8]">{sub}</div>
    </div>
  );
}

export default function AdminDashboardOperator() {
  return (
    <div className="flex h-full w-full bg-[#0A0A0B] text-[#F4F2EC]">
      <aside className="flex w-64 flex-col border-r border-[#1f1f22] bg-[#0d0d10] px-4 py-5">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D4A847] text-[14px] font-black text-black">B</div>
          <div>
            <div className="text-[13px] font-semibold">Brick City</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#a3a3a8]">Command</div>
          </div>
        </div>

        <div className="mb-4 rounded-2xl border border-[#1f1f22] bg-[#13131a] px-3 py-2.5">
          <div className="text-[10px] uppercase tracking-[0.22em] text-[#a3a3a8]">Active org</div>
          <div className="mt-0.5 flex items-center justify-between">
            <span className="text-[13px] font-semibold">Brick City Night Forces</span>
            <span className="text-[#D4A847]">▾</span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 text-[13px]">
          {[
            ["Overview", true],
            ["Fleet", false],
            ["Reports", false],
            ["Alerts", false],
            ["Stadium clients", false],
            ["Personas & voice", false],
            ["Billing", false],
          ].map(([label, active]) => (
            <button
              key={label as string}
              className={"flex items-center justify-between rounded-xl px-3 py-2 text-left " + (active ? "bg-[#D4A847]/15 text-[#D4A847]" : "text-[#a3a3a8] hover:bg-[#13131a]")}
            >
              {label as string}
              {label === "Stadium clients" && (
                <span className="rounded-full bg-[#22C55E]/15 px-2 py-0.5 text-[10px] font-semibold text-[#22C55E]">3</span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-[#1f1f22] bg-[#13131a] p-3">
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#a3a3a8]">Watch window</div>
          <div className="mt-0.5 text-[13px] font-semibold">22:00 – 02:00 CST</div>
          <div className="mt-2 h-1.5 rounded-full bg-[#1f1f22]">
            <div className="h-1.5 w-[42%] rounded-full bg-[#D4A847]" />
          </div>
        </div>
      </aside>

      <section className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-[#1f1f22] px-7 py-4">
          <div>
            <div className="text-[12px] uppercase tracking-[0.22em] text-[#a3a3a8]">Tonight's shift</div>
            <div className="text-[22px] font-semibold">Active operations</div>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-xl border border-[#1f1f22] bg-[#13131a] px-3 py-2 text-[12px] text-[#a3a3a8]">Export</button>
            <button className="rounded-xl bg-[#D4A847] px-4 py-2 text-[13px] font-semibold text-black">New report</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 px-7 py-4">
          <KpiO label="Active vehicles" value="2 / 2" sub="Alpha + Bravo" tone="#D4A847" />
          <KpiO label="Reports tonight" value="14" sub="+4 vs last shift" tone="#F4F2EC" />
          <KpiO label="NWS watches" value="6" sub="2 tornado · 4 severe" tone="#DC2626" />
          <KpiO label="Stadium clients" value="3" sub="Razorback live" tone="#22C55E" />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-3 px-7 pb-6">
          <div className="col-span-2 flex flex-col rounded-3xl border border-[#1f1f22] bg-[#13131a] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-[15px] font-semibold">Fleet trails</div>
                <div className="text-[11px] text-[#a3a3a8]">Last 6 hours · Central Arkansas</div>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#1f1f22] bg-[#0A0A0B] p-0.5 text-[11px]">
                {["6h", "24h", "7d"].map((t, i) => (
                  <button key={t} className={"rounded-full px-3 py-1 " + (i === 0 ? "bg-[#D4A847] text-black" : "text-[#a3a3a8]")}>{t}</button>
                ))}
              </div>
            </div>
            <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#0A0A0B]">
              <svg className="absolute inset-0 h-full w-full opacity-30">
                <defs>
                  <pattern id="adogrid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <circle cx="25" cy="25" r="20" stroke="#1f2937" strokeWidth="0.5" fill="none" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#adogrid)" />
              </svg>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="none">
                <path d="M 80 400 C 220 320, 360 320, 480 220 S 700 130, 740 100" stroke="#D4A847" strokeWidth="2.5" fill="none" />
                <path d="M 720 460 C 560 400, 460 320, 340 260 S 200 200, 120 130" stroke="#0EA5E9" strokeWidth="2.5" fill="none" />
                <ellipse cx="540" cy="180" rx="140" ry="90" fill="rgba(220,38,38,0.18)" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="6 4" />
              </svg>

              <div className="absolute right-12 top-12 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#D4A847] text-[16px] font-black text-black ring-4 ring-[#D4A847]/30">A</div>
                <div className="rounded-xl bg-black/70 px-2.5 py-1 text-[11px]">
                  <div className="text-[#D4A847]">ALPHA · 47 mph</div>
                  <div className="text-[#a3a3a8]">2.8 mi from cell</div>
                </div>
              </div>
              <div className="absolute bottom-16 left-16 flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0EA5E9] text-[16px] font-black text-black ring-4 ring-[#0EA5E9]/30">B</div>
                <div className="rounded-xl bg-black/70 px-2.5 py-1 text-[11px]">
                  <div className="text-[#0EA5E9]">BRAVO · 52 mph</div>
                  <div className="text-[#a3a3a8]">4.1 mi from cell</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-3xl border border-[#1f1f22] bg-[#13131a] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-semibold">Report log</div>
              <button className="text-[11px] text-[#D4A847]">View all</button>
            </div>
            <div className="space-y-2.5 overflow-hidden">
              {[
                { title: "Funnel observed", c: "ALPHA", t: "21:47", tone: "#DC2626" },
                { title: "Wall cloud", c: "BRAVO", t: "21:42", tone: "#F59E0B" },
                { title: "Hail · 2.0 in", c: "ALPHA", t: "21:18", tone: "#D4A847" },
                { title: "Power flash", c: "BRAVO", t: "20:54", tone: "#0EA5E9" },
              ].map((r) => (
                <div key={r.title + r.t} className="flex items-center gap-3 rounded-2xl bg-[#0A0A0B] p-3">
                  <span className="mt-1 inline-block h-2 w-2 rounded-full" style={{ background: r.tone }} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-semibold">{r.title}</div>
                    <div className="text-[11px] text-[#a3a3a8]">{r.c} · {r.t}</div>
                  </div>
                  <span className="text-[11px] text-[#D4A847]">PHI-184</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-2 rounded-3xl border border-[#1f1f22] bg-[#13131a] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-semibold">Vehicle assignment</div>
              <span className="text-[11px] text-[#22C55E]">All units checked in</span>
            </div>
            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-[0.2em] text-[#a3a3a8]">
                  <th className="px-2 py-2">Call sign</th>
                  <th className="px-2 py-2">Operator</th>
                  <th className="px-2 py-2">Persona</th>
                  <th className="px-2 py-2">Last report</th>
                  <th className="px-2 py-2 text-right">Distance to cell</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-[#1f1f22]">
                  <td className="px-2 py-2">
                    <span className="rounded-md bg-[#D4A847] px-2 py-0.5 text-[12px] font-bold text-black">ALPHA</span>
                  </td>
                  <td className="px-2 py-2 text-[#a3a3a8]">Johnny Edwards</td>
                  <td className="px-2 py-2">Leopard · Tactical</td>
                  <td className="px-2 py-2">21:47 · Funnel</td>
                  <td className="px-2 py-2 text-right text-[#fca5a5]">2.8 mi</td>
                </tr>
                <tr className="border-t border-[#1f1f22]">
                  <td className="px-2 py-2">
                    <span className="rounded-md bg-[#0EA5E9] px-2 py-0.5 text-[12px] font-bold text-black">BRAVO</span>
                  </td>
                  <td className="px-2 py-2 text-[#a3a3a8]">Marcus Harris</td>
                  <td className="px-2 py-2">Leopard · Tactical</td>
                  <td className="px-2 py-2">21:42 · Wall cloud</td>
                  <td className="px-2 py-2 text-right text-[#fcd34d]">4.1 mi</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-3xl border border-[#1f1f22] bg-[#13131a] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-[15px] font-semibold">Stadium clients</div>
              <span className="text-[11px] text-[#D4A847]">+ Add org</span>
            </div>
            <div className="space-y-2">
              {[
                ["Razorback Stadium", "Game · +2h", "#22C55E"],
                ["Catholic HS · Little Rock", "Practice", "#D4A847"],
                ["Hot Springs HS", "Standby", "#a3a3a8"],
              ].map(([name, status, tone]) => (
                <div key={name} className="flex items-center justify-between rounded-2xl bg-[#0A0A0B] p-3">
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-semibold">{name}</div>
                    <div className="text-[11px]" style={{ color: tone }}>{status}</div>
                  </div>
                  <span className="text-[#D4A847]">→</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

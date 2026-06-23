function KpiT({ k, v, sub, tone }: { k: string; v: string; sub: string; tone: string }) {
  return (
    <div className="rounded-sm border border-[#1f1f22] bg-[#0f0f12] px-3 py-2.5">
      <div className="text-[9px] uppercase tracking-[0.25em] text-[#6b6b70]">{k}</div>
      <div className="mt-0.5 text-[20px] font-bold tracking-[0.05em]" style={{ color: tone }}>{v}</div>
      <div className="text-[10px] uppercase tracking-[0.22em] text-[#a3a3a8]">{sub}</div>
    </div>
  );
}

export default function AdminDashboardTactical() {
  return (
    <div className="flex h-full w-full bg-[#06070a] font-mono text-[#F4F2EC]">
      <div className="flex w-60 flex-col border-r border-[#1f1f22] bg-[#0A0A0B] px-4 py-5">
        <div className="mb-6">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#6b6b70]">BCNF · OPS</div>
          <div className="mt-1 text-[18px] font-bold tracking-[0.1em] text-[#D4A847]">COMMAND</div>
        </div>

        <div className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#6b6b70]">Org switcher</div>
        <div className="mb-5 rounded-sm border border-[#1f1f22] bg-[#0f0f12] px-3 py-2.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#D4A847]">Brick City</div>
              <div className="text-[10px] text-[#a3a3a8]">Owner · 2 vehicles</div>
            </div>
            <span className="text-[#D4A847]">▾</span>
          </div>
        </div>

        <nav className="space-y-1 text-[11px] uppercase tracking-[0.22em]">
          {[
            ["▣", "Overview", true],
            ["⊙", "Fleet", false],
            ["≡", "Reports", false],
            ["⌗", "Alerts", false],
            ["⤧", "Stadium B2B", false],
            ["⚙", "Settings", false],
          ].map(([g, label, active]) => (
            <button
              key={label as string}
              className={"flex w-full items-center gap-3 rounded-sm border px-3 py-2 text-left " + (active ? "border-[#D4A847]/50 bg-[#D4A847]/10 text-[#D4A847]" : "border-transparent text-[#a3a3a8] hover:border-[#1f1f22]")}
            >
              <span className="text-[14px]">{g as string}</span>
              {label as string}
            </button>
          ))}
        </nav>

        <div className="mt-auto rounded-sm border border-[#1f1f22] bg-[#0f0f12] px-3 py-2.5 text-[10px] uppercase tracking-[0.22em]">
          <div className="text-[#6b6b70]">Watch window</div>
          <div className="mt-0.5 text-[#D4A847]">22:00 – 02:00 CST</div>
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-[#1f1f22] bg-[#0A0A0B] px-6 py-3">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#6b6b70]">SHIFT OVERVIEW</div>
            <div className="text-[18px] font-bold tracking-[0.1em] text-[#F4F2EC]">2026-06-23 / NIGHT</div>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#a3a3a8]">
            <span className="flex items-center gap-1.5 rounded-sm border border-[#22C55E]/50 bg-[#22C55E]/10 px-2 py-1 text-[#22C55E]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#22C55E]" /> LIVE
            </span>
            <span className="rounded-sm border border-[#1f1f22] px-2 py-1">SYNC OK · 7s</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3 border-b border-[#1f1f22] bg-[#0A0A0B] px-6 py-4">
          <KpiT k="ACTIVE UNITS" v="2 / 2" tone="#D4A847" sub="Alpha · Bravo" />
          <KpiT k="REPORTS · 24H" v="14" tone="#F4F2EC" sub="↑ 4 vs last shift" />
          <KpiT k="NWS WATCHES" v="6" tone="#DC2626" sub="2 tornado · 4 svr" />
          <KpiT k="STADIUM ORGS" v="3" tone="#22C55E" sub="Razorback live" />
        </div>

        <div className="grid flex-1 grid-cols-3 gap-3 p-3">
          <div className="col-span-2 flex flex-col rounded-sm border border-[#1f1f22] bg-[#0d1116]">
            <div className="flex items-center justify-between border-b border-[#1f1f22] px-3 py-2 text-[10px] uppercase tracking-[0.22em]">
              <span className="text-[#6b6b70]">[ FLEET MAP · TRAILS · 6H ]</span>
              <div className="flex gap-1.5">
                {["6H", "24H", "7D"].map((t, i) => (
                  <button key={t} className={"rounded-sm border px-2 py-1 text-[9px] " + (i === 0 ? "border-[#D4A847] bg-[#D4A847]/10 text-[#D4A847]" : "border-[#1f1f22] text-[#a3a3a8]")}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <svg className="absolute inset-0 h-full w-full opacity-25">
                <defs>
                  <pattern id="adtgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#374151" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#adtgrid)" />
              </svg>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="none">
                <path d="M 80 400 C 200 320, 320 360, 460 240 S 700 140, 740 110" stroke="#D4A847" strokeWidth="2.5" fill="none" />
                <path d="M 720 460 C 580 420, 480 360, 360 280 S 220 220, 110 150" stroke="#0EA5E9" strokeWidth="2.5" fill="none" />
                <polygon points="380,160 580,80 720,140 700,260 540,320" fill="rgba(220,38,38,0.18)" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="6 4" />
              </svg>
              <div className="absolute right-16 top-16 flex flex-col items-center">
                <div className="rounded-sm border border-[#D4A847] bg-black/85 px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] text-[#D4A847]">ALPHA · 47</div>
                <div className="-mt-0.5 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-[#D4A847]" />
              </div>
              <div className="absolute left-12 top-44 flex flex-col items-center">
                <div className="rounded-sm border border-[#0EA5E9] bg-black/85 px-2 py-0.5 text-[9px] font-bold tracking-[0.18em] text-[#0EA5E9]">BRAVO · 52</div>
                <div className="-mt-0.5 h-0 w-0 border-x-[5px] border-t-[7px] border-x-transparent border-t-[#0EA5E9]" />
              </div>
            </div>
          </div>

          <div className="flex flex-col rounded-sm border border-[#1f1f22] bg-[#0A0A0B]">
            <div className="flex items-center justify-between border-b border-[#1f1f22] px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[#6b6b70]">
              <span>[ REPORT LOG ]</span>
              <span className="text-[#D4A847]">14 total</span>
            </div>
            <div className="flex-1 divide-y divide-[#1f1f22] overflow-hidden">
              {[
                { tag: "F-01", c: "ALPHA", t: "21:47", title: "Funnel observed", tone: "#DC2626" },
                { tag: "W-02", c: "BRAVO", t: "21:42", title: "Wall cloud", tone: "#F59E0B" },
                { tag: "H-01", c: "ALPHA", t: "21:18", title: "Hail · 2.0 in", tone: "#D4A847" },
                { tag: "C-01", c: "BRAVO", t: "20:54", title: "Power flash", tone: "#0EA5E9" },
                { tag: "W-01", c: "ALPHA", t: "20:31", title: "Wall cloud", tone: "#F59E0B" },
              ].map((r) => (
                <div key={r.tag + r.t} className="flex items-center gap-2 px-3 py-2.5">
                  <span className="rounded-sm border px-1.5 py-0.5 text-[9px] tracking-[0.22em]" style={{ color: r.tone, borderColor: r.tone }}>{r.tag}</span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[11px] font-bold uppercase tracking-wide text-[#F4F2EC]">{r.title}</div>
                    <div className="text-[9px] uppercase tracking-[0.22em] text-[#a3a3a8]">{r.c} · {r.t}</div>
                  </div>
                  <span className="text-[10px] text-[#6b6b70]">PHI-184</span>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-2 rounded-sm border border-[#1f1f22] bg-[#0A0A0B]">
            <div className="flex items-center justify-between border-b border-[#1f1f22] px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[#6b6b70]">
              <span>[ FLEET STATUS ]</span>
              <span>RT · 1s</span>
            </div>
            <table className="w-full text-[11px]">
              <thead className="text-[9px] uppercase tracking-[0.22em] text-[#6b6b70]">
                <tr>
                  <th className="px-3 py-2 text-left">CALLSIGN</th>
                  <th className="px-3 py-2 text-left">OP</th>
                  <th className="px-3 py-2 text-left">SPD</th>
                  <th className="px-3 py-2 text-left">HDG</th>
                  <th className="px-3 py-2 text-left">DIST · CELL</th>
                  <th className="px-3 py-2 text-left">LAST REPORT</th>
                </tr>
              </thead>
              <tbody className="text-[#F4F2EC]">
                <tr className="border-t border-[#1f1f22]">
                  <td className="px-3 py-2 font-bold text-[#D4A847]">ALPHA</td>
                  <td className="px-3 py-2 text-[#a3a3a8]">J. EDWARDS</td>
                  <td className="px-3 py-2">47 MPH</td>
                  <td className="px-3 py-2">042°</td>
                  <td className="px-3 py-2 text-[#fca5a5]">2.8 MI</td>
                  <td className="px-3 py-2">21:47 · Funnel</td>
                </tr>
                <tr className="border-t border-[#1f1f22]">
                  <td className="px-3 py-2 font-bold text-[#0EA5E9]">BRAVO</td>
                  <td className="px-3 py-2 text-[#a3a3a8]">M. HARRIS</td>
                  <td className="px-3 py-2">52 MPH</td>
                  <td className="px-3 py-2">038°</td>
                  <td className="px-3 py-2 text-[#fcd34d]">4.1 MI</td>
                  <td className="px-3 py-2">21:42 · Wall cloud</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-sm border border-[#1f1f22] bg-[#0A0A0B]">
            <div className="flex items-center justify-between border-b border-[#1f1f22] px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-[#6b6b70]">
              <span>[ STADIUM ORGS ]</span>
              <span className="text-[#22C55E]">3 ACTIVE</span>
            </div>
            <div className="divide-y divide-[#1f1f22] text-[11px]">
              {[
                ["Razorback Stadium", "GAME · 2h"],
                ["Catholic HS · Little Rock", "PRACTICE"],
                ["Hot Springs HS", "STANDBY"],
              ].map(([name, status]) => (
                <div key={name} className="flex items-center justify-between px-3 py-2.5">
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold tracking-wide">{name}</div>
                    <div className="text-[9px] uppercase tracking-[0.22em] text-[#a3a3a8]">{status}</div>
                  </div>
                  <span className="text-[10px] text-[#D4A847]">VIEW →</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

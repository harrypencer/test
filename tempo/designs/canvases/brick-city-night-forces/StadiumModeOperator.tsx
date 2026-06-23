function OpStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white px-2 py-2 text-center">
      <div className="text-[9px] uppercase tracking-[0.18em] text-[#7c7560]">{label}</div>
      <div className="text-[15px] font-semibold">{value}</div>
    </div>
  );
}

export default function StadiumModeOperator() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#F4F2EC] text-[#0A0A0B]">
      <div className="flex items-center justify-between bg-[#0A0A0B] px-4 py-3 text-[12px] text-[#F4F2EC]">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-[#D4A847] px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-black">Stadium</span>
          <span className="text-[#a3a3a8]">Brick City Night Forces</span>
        </div>
        <span className="text-[#a3a3a8]">9:42</span>
      </div>

      <div className="border-b border-[#e5e2d6] bg-white px-5 py-4">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#7c7560]">Active venue</div>
        <div className="mt-0.5 flex items-end justify-between">
          <div>
            <div className="text-[20px] font-semibold">Razorback Stadium</div>
            <div className="text-[12px] text-[#7c7560]">Fayetteville, AR · Capacity 76,212</div>
          </div>
          <div className="rounded-full bg-[#22C55E]/15 px-3 py-1 text-[11px] font-semibold text-[#15803D]">All clear · 2h</div>
        </div>
      </div>

      <div className="mx-4 mt-4 overflow-hidden rounded-3xl border border-[#F59E0B]/40 bg-white shadow-sm">
        <div className="flex items-center gap-2 bg-[#FEF3C7] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#92400E]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F59E0B]" />
          Sideline Alert · 15 minutes
        </div>
        <div className="px-4 py-4">
          <div className="text-[22px] font-semibold leading-tight">Lightning band approaching from the southwest</div>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[#3f3f46]">
            Detected 9.4 mi out. NWS storm watch active. Suggested 45-minute pre-kickoff pause window.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-[#F4F2EC] p-3">
            <OpStat label="Lightning" value="9.4 mi" />
            <OpStat label="Rain band" value="22 min" />
            <OpStat label="Peak gust" value="38 mph" />
          </div>

          <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#e5e2d6] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4A847] text-[14px] text-black">▶</span>
              <div className="text-[12px]">
                <div className="font-semibold">Leopard voice preview</div>
                <div className="text-[#7c7560]">"Sideline alert. Weather movement in fifteen minutes."</div>
              </div>
            </div>
            <span className="text-[11px] text-[#7c7560]">0:09</span>
          </div>
        </div>
      </div>

      <div className="mx-4 mt-3 rounded-3xl bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#7c7560]">Pre-pause checklist</span>
          <span className="text-[11px] text-[#22C55E]">2 of 4 done</span>
        </div>
        <ul className="space-y-2 text-[13px]">
          {[
            ["Notify head official", true],
            ["Alert PA booth", true],
            ["Stage shelter signage", false],
            ["Sync with security ops", false],
          ].map(([label, done]) => (
            <li key={label as string} className="flex items-center gap-3">
              <span className={"flex h-5 w-5 items-center justify-center rounded-md " + (done ? "bg-[#22C55E] text-white" : "border border-[#e5e2d6] bg-[#F4F2EC]")}>
                {done ? "✓" : ""}
              </span>
              <span className={done ? "text-[#a8a194] line-through" : "text-[#0A0A0B]"}>{label as string}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto bg-white px-4 py-4">
        <button className="w-full rounded-2xl bg-[#0A0A0B] py-3.5 text-[15px] font-semibold text-[#F4F2EC]">
          Trigger pre-pause sequence
        </button>
        <div className="mt-2 text-center text-[11px] text-[#7c7560]">
          Plays Leopard voice on PA · Logs to ops report
        </div>
      </div>
    </div>
  );
}

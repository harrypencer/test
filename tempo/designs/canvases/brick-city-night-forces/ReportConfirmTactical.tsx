export default function ReportConfirmTactical() {
  return (
    <div className="relative flex h-full w-full flex-col bg-black/85 font-mono text-[#F4F2EC]">
      <div className="absolute inset-0 bg-[#0d1116]">
        <svg className="absolute inset-0 h-full w-full opacity-15">
          <defs>
            <pattern id="rctgrid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#374151" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#rctgrid)" />
        </svg>
      </div>

      <div className="mt-auto rounded-t-md border-t-2 border-[#DC2626] bg-[#0A0A0B] px-4 pb-4 pt-4">
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#6b6b70]">
          <span>[ REPORT · LOG #4827 ]</span>
          <span className="text-[#DC2626]">UNCONFIRMED</span>
        </div>

        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-[10px] tracking-[0.3em] text-[#6b6b70]">F-01</span>
          <span className="text-[26px] font-bold uppercase tracking-wide text-[#fca5a5]">Funnel Observed</span>
        </div>

        <div className="mb-4 divide-y divide-[#1f1f22] rounded border border-[#1f1f22] bg-[#0f0f12]">
          {[
            ["TIMESTAMP", "21:47:03 CST"],
            ["VEHICLE", "ALPHA"],
            ["COORDINATES", "34.3614° N · 92.8092° W"],
            ["DISTANCE TO CORE", "2.8 MI · NE"],
            ["NWS POLYGON", "PHI-184 · TOR"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between px-3 py-2.5">
              <span className="text-[9px] tracking-[0.22em] text-[#6b6b70]">{k}</span>
              <span className="text-[12px] font-bold tracking-wide text-[#F4F2EC]">{v}</span>
            </div>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between rounded border border-[#1f1f22] bg-[#0f0f12] px-3 py-2.5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#D4A847]">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4A847]/15 text-[#D4A847]">●</span>
            Voice Memo
          </div>
          <div className="flex items-center gap-1 font-mono text-[11px] text-[#a3a3a8]">
            {[2, 6, 10, 14, 9, 11, 5, 13, 8, 4, 12, 7].map((h, i) => (
              <span key={i} className="block w-[2px] bg-[#D4A847]/80" style={{ height: `${h}px` }} />
            ))}
            <span className="ml-1.5 text-[#D4A847]">0:08</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button className="col-span-2 rounded-sm border-2 border-[#DC2626] bg-[#DC2626] py-3.5 text-[13px] font-bold uppercase tracking-[0.2em] text-white">
            [ CONFIRM &amp; TRANSMIT ]
          </button>
          <button className="rounded-sm border border-[#1f1f22] bg-[#0f0f12] py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#a3a3a8]">
            CANCEL
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] uppercase tracking-[0.25em] text-[#6b6b70]">
          <span className="h-1 w-1 animate-pulse bg-[#D4A847]" />
          auto-transmit in 5s
        </div>
      </div>
    </div>
  );
}

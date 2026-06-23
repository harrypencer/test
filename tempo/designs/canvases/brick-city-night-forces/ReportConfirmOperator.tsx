export default function ReportConfirmOperator() {
  return (
    <div className="relative flex h-full w-full flex-col bg-black/70 text-[#F4F2EC]">
      <div className="absolute inset-0 bg-[#0A0A0B]" />

      <div className="mt-auto rounded-t-[28px] bg-[#101013] px-5 pb-7 pt-5 shadow-[0_-12px_40px_rgba(220,38,38,0.18)]">
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#27272a]" />

        <div className="mb-5 flex items-start gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DC2626] text-[22px] font-black text-white">!</div>
          <div className="flex-1">
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#fca5a5]">Logging report</div>
            <div className="text-[20px] font-semibold">Funnel observed</div>
          </div>
          <span className="rounded-full bg-[#D4A847]/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#D4A847]">Alpha</span>
        </div>

        <div className="mb-5 space-y-2.5 rounded-2xl bg-[#17171a] p-4">
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#a3a3a8]">Captured</span>
            <span className="text-[13px] font-medium">21:47:03 CST · today</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#a3a3a8]">Coordinates</span>
            <span className="text-[13px] font-medium">34.3614°, -92.8092°</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#a3a3a8]">Distance to cell</span>
            <span className="text-[13px] font-medium text-[#F59E0B]">2.8 mi · NE</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-[#a3a3a8]">NWS polygon</span>
            <span className="text-[13px] font-medium">PHI-184 TOR</span>
          </div>
        </div>

        <button className="mb-5 flex w-full items-center gap-3 rounded-2xl border border-[#27272a] bg-[#17171a] px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4A847] text-black">●</span>
          <div className="flex-1 text-left">
            <div className="text-[12px] text-[#a3a3a8]">Voice memo</div>
            <div className="text-[13px] font-medium">Tap to record (optional)</div>
          </div>
          <div className="flex items-center gap-0.5">
            {[3, 7, 11, 14, 9, 12, 6, 14, 9, 5].map((h, i) => (
              <span key={i} className="block w-[2px] rounded-full bg-[#D4A847]/60" style={{ height: `${h}px` }} />
            ))}
          </div>
        </button>

        <button className="mb-3 w-full rounded-2xl bg-[#DC2626] py-4 text-[15px] font-semibold text-white shadow-lg shadow-[#DC2626]/30">
          Confirm &amp; transmit
        </button>
        <button className="w-full rounded-2xl border border-[#27272a] bg-transparent py-3 text-[14px] font-medium text-[#a3a3a8]">
          Cancel
        </button>

        <div className="mt-3 text-center text-[11px] text-[#6b6b70]">
          Auto-transmits in 5s · Slack channel #chase-ops
        </div>
      </div>
    </div>
  );
}

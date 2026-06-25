function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 px-5">
      <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-[#B8862F]">{title}</div>
      <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)]">{children}</div>
    </div>
  );
}

function Toggle({ on }: { on?: boolean }) {
  return (
    <div
      className={
        "flex h-6 w-11 items-center rounded-full p-0.5 transition " +
        (on
          ? "bg-gradient-to-b from-[#F4D58D] to-[#C8962F] shadow-[0_6px_20px_rgba(200,150,47,0.30)]"
          : "bg-black/10")
      }
    >
      <span className={"h-5 w-5 rounded-full bg-white shadow transition " + (on ? "translate-x-5" : "translate-x-0")} />
    </div>
  );
}

function Choice({ value }: { value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[13px] text-[#B8862F]">{value}</span>
      <span className="text-[#B8862F]/60">›</span>
    </div>
  );
}

function Row({ label, hint, trailing }: { label: string; hint?: string; trailing: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 px-4 py-3 last:border-b-0">
      <div>
        <div className="text-[14px] text-[#1A1814]">{label}</div>
        {hint && <div className="text-[11px] text-[#6B6256]">{hint}</div>}
      </div>
      <div>{trailing}</div>
    </div>
  );
}

export default function SettingsModern() {
  return (
    <div className="relative flex h-full w-full flex-col bg-[#F7F5F0] text-[#1A1814]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8962F]/70 to-transparent" />
      <div className="px-5 pt-3 pb-1 text-[12px] tabular-nums text-[#6B6256]">9:42</div>

      <div className="flex items-center gap-3 px-5 py-3">
        <button className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-[#B8862F]">←</button>
        <div className="text-[20px] font-semibold tracking-tight">Settings</div>
      </div>

      <div className="mx-5 mt-2 rounded-3xl bg-gradient-to-b from-[#F4D58D] to-[#C8962F] p-px shadow-[0_6px_20px_rgba(200,150,47,0.30)]">
        <div className="flex items-center gap-3 rounded-[calc(1.5rem-1px)] bg-white p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-b from-[#F4D58D] to-[#C8962F] text-[18px] font-bold text-black shadow-[0_6px_20px_rgba(200,150,47,0.30)]">DM</div>
          <div className="flex-1">
            <div className="text-[14px] font-semibold">Donald</div>
            <div className="text-[12px] text-[#6B6256]">Madison Casino · <span className="uppercase tracking-[0.16em] text-[#B8862F]">regular</span></div>
          </div>
          <span className="rounded-full border border-[#C8962F]/30 bg-[#F7F5F0] px-2.5 py-1 text-[10px] text-[#B8862F]">Edit</span>
        </div>
      </div>

      <Section title="Display">
        <Row label="Larger text" hint="Better for reading at a glance" trailing={<Toggle on />} />
        <Row label="High contrast" hint="Boost colors and edges" trailing={<Toggle />} />
        <Row label="Theme" hint="Dark, light, or auto" trailing={<Choice value="Dark" />} />
      </Section>

      <Section title="Map">
        <Row label="Always show current location" trailing={<Toggle on />} />
        <Row label="Highlight favorite machines" trailing={<Toggle on />} />
        <Row label="Show closed amenities" trailing={<Toggle />} />
      </Section>

      <Section title="Support">
        <Row label="Help & FAQ" trailing={<span className="text-[#B8862F]/60">›</span>} />
        <Row label="Contact casino concierge" trailing={<span className="text-[#B8862F]/60">›</span>} />
        <Row label="Report a missing machine" trailing={<span className="text-[#B8862F]/60">›</span>} />
      </Section>

      <div className="mt-auto px-5 pb-5 text-center text-[11px] tracking-[0.15em] text-[#9A9081]">
        Casino Floor Navigator · v1.0 · Madison
      </div>
    </div>
  );
}

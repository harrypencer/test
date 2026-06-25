function Pill({ on, children }: { on?: boolean; children: React.ReactNode }) {
  return (
    <span
      className="rounded-sm px-2 py-1 text-[9px] font-bold tracking-wider"
      style={{
        color: on ? "#B8862F" : "#9A9081",
        border: `1px solid ${on ? "#C8962F" : "rgba(0,0,0,0.15)"}`,
        background: on ? "rgba(200,150,47,0.12)" : "transparent",
      }}
    >
      {children}
    </span>
  );
}

function Row({ label, hint, right }: { label: string; hint?: string; right: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-black/5 px-4 py-2.5 last:border-b-0">
      <div>
        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1A1814]">{label}</div>
        {hint && <div className="text-[10px] text-[#6B6256]">{hint}</div>}
      </div>
      <div className="text-right">{right}</div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-black/5">
      <div className="border-b border-[#C8962F]/30 bg-[#F2EFE8] px-4 py-1.5 text-[9px] font-bold uppercase tracking-[0.25em] text-[#B8862F]">
        {title}
      </div>
      <div>{children}</div>
    </div>
  );
}

export default function SettingsOperator() {
  return (
    <div className="relative flex h-full w-full flex-col bg-[#F7F5F0] font-mono text-[#1A1814]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C8962F]/70 to-transparent" />
      <div className="border-b border-black/5 px-4 pb-2 pt-3 text-[11px] tabular-nums text-[#6B6256]">
        9:42 · MADISON · SETTINGS
      </div>

      <div className="border-b border-[#C8962F]/30 bg-gradient-to-b from-[#C8962F]/[0.10] to-transparent px-4 py-3">
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#B8862F]">Account</div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-[18px] font-bold tracking-tight text-[#1A1814]">DONALD M.</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#B8862F]">REGULAR</span>
        </div>
        <div className="text-[10px] tabular-nums uppercase tracking-[0.18em] text-[#6B6256]">Member since Jan 2024 · 47 visits</div>
      </div>

      <Group title="DISPLAY">
        <Row label="LARGER TEXT" right={<Pill on>ON</Pill>} hint="Boosted to 18pt baseline" />
        <Row label="HIGH CONTRAST" right={<Pill>OFF</Pill>} />
        <Row label="THEME" right={<span className="text-[11px] text-[#B8862F]">DARK ▾</span>} />
      </Group>

      <Group title="MAP">
        <Row label="ALWAYS SHOW LOCATION" right={<Pill on>ON</Pill>} />
        <Row label="HIGHLIGHT FAVORITES" right={<Pill on>ON</Pill>} />
        <Row label="SHOW CLOSED AMENITIES" right={<Pill>OFF</Pill>} />
      </Group>

      <Group title="DATA">
        <Row label="OFFLINE FLOOR PLAN" right={<Pill on>CACHED</Pill>} hint="Last sync: 6 min ago" />
        <Row label="ANONYMOUS USAGE STATS" right={<Pill on>ON</Pill>} />
      </Group>

      <Group title="SUPPORT">
        <Row label="HELP & FAQ" right={<span className="text-[#9A9081]">›</span>} />
        <Row label="CONCIERGE · EXT 4500" right={<span className="text-[#B8862F]">📞</span>} />
        <Row label="REPORT MISSING MACHINE" right={<span className="text-[#9A9081]">›</span>} />
      </Group>

      <div className="mt-auto border-t border-[#C8962F]/30 bg-[#F2EFE8] px-4 py-3 text-[10px] uppercase tracking-[0.2em] text-[#9A9081]">
        BUILD 1.0.0 · MADISON · LICENSED TO MAYWOOD GAMING LLC
      </div>
    </div>
  );
}

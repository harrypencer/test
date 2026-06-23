function Meta({ k, v, toneDot }: { k: string; v: string; toneDot?: string }) {
  return (
    <div className="rounded-sm border border-[#1f1f22] bg-black/40 px-2 py-1.5">
      <div className="text-[8px] tracking-[0.25em] text-[#6b6b70]">{k}</div>
      <div className="mt-0.5 flex items-center gap-1 text-[#F4F2EC]">
        {toneDot && <span className="inline-block h-2 w-2 rounded-full" style={{ background: toneDot }} />}
        {v}
      </div>
    </div>
  );
}

function PersonaCardT({
  tag, name, tone, status, voice, cue, active,
}: { tag: string; name: string; tone: string; status: string; voice: string; cue: string; active?: boolean }) {
  return (
    <div className="rounded-sm border bg-[#0f0f12] p-3" style={{ borderColor: active ? tone : "#1f1f22" }}>
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="rounded-sm border border-current px-1.5 py-0.5 text-[9px] tracking-[0.22em]" style={{ color: tone }}>{tag}</span>
          <span className="text-[13px] font-bold uppercase tracking-wide">{name}</span>
        </div>
        <span className="text-[9px] tracking-[0.25em]" style={{ color: tone }}>{status}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.18em]">
        <Meta k="VOICE" v={voice} />
        <Meta k="CUE" v={cue} />
        <Meta k="COLOR" v="primary" toneDot={tone} />
        <Meta k="ALERT TONE" v={active ? "URGENT" : "STANDBY"} />
      </div>
      <button
        className="mt-3 w-full rounded-sm border py-2 text-[10px] font-bold uppercase tracking-[0.25em]"
        style={{ borderColor: tone, color: active ? "#0A0A0B" : tone, backgroundColor: active ? tone : "transparent" }}
      >
        {active ? "▶ PREVIEW LEOPARD CUE" : "ACTIVATE PERSONA"}
      </button>
    </div>
  );
}

export default function ModeSwitcherTactical() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0A0A0B] font-mono text-[#F4F2EC]">
      <div className="flex items-center justify-between border-b border-[#1f1f22] px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-[#6b6b70]">
        <span>[ PERSONA · SELECT ]</span>
        <span className="text-[#D4A847]">BCNF v0.4.1</span>
      </div>

      <div className="px-4 pb-4 pt-5">
        <div className="text-[9px] uppercase tracking-[0.3em] text-[#6b6b70]">Active</div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-[26px] font-bold tracking-[0.1em] text-[#D4A847]">ALPHA</span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#a3a3a8]">/ Chase Mode</span>
        </div>
      </div>

      <div className="space-y-3 px-4">
        <PersonaCardT tag="A-01" name="Chase · Alpha" tone="#D4A847" status="ACTIVE" voice="LEOPARD / TACTICAL" cue="Radio chirp + growl" active />
        <PersonaCardT tag="B-01" name="Chase · Bravo" tone="#0EA5E9" status="STANDBY" voice="LEOPARD / TACTICAL" cue="Radio chirp + growl" />
        <PersonaCardT tag="S-01" name="Stadium · Broadcast" tone="#22C55E" status="STANDBY" voice="LEOPARD / BROADCAST" cue="Subtle chirp" />
        <PersonaCardT tag="DEV" name="Field test · Dry run" tone="#a3a3a8" status="TRAINING" voice="SYSTEM TTS" cue="None" />
      </div>

      <div className="mt-auto border-t border-[#1f1f22] bg-black px-4 py-3 text-[10px] uppercase tracking-[0.25em] text-[#6b6b70]">
        <div className="flex items-center justify-between">
          <span>NEXT WATCH · 22:00 CST</span>
          <span className="text-[#D4A847]">SYNC OK</span>
        </div>
      </div>
    </div>
  );
}

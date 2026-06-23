function PersonaCardO({
  tone, letter, name, mode, voiceName, quote, active,
}: { tone: string; letter: string; name: string; mode: string; voiceName: string; quote: string; active?: boolean }) {
  return (
    <div className="rounded-3xl border bg-[#13131a] p-4" style={{ borderColor: active ? tone : "#1f1f22" }}>
      <div className="flex items-start gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-[20px] font-black" style={{ background: tone, color: "#0A0A0B" }}>
          {letter}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-semibold">{name}</span>
            {active && (
              <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em]" style={{ background: `${tone}22`, color: tone }}>
                Active
              </span>
            )}
          </div>
          <div className="text-[11px] text-[#a3a3a8]">{mode}</div>
        </div>
        <span className="text-[18px] text-[#D4A847]">▶</span>
      </div>

      <div className="mt-3 rounded-2xl border border-[#1f1f22] bg-[#0A0A0B] p-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#a3a3a8]">{voiceName}</span>
          <div className="flex items-center gap-0.5">
            {[3, 7, 11, 14, 9, 12, 6, 10, 14, 9, 5, 11, 7].map((h, i) => (
              <span key={i} className="block w-[2px] rounded-full" style={{ height: `${h}px`, background: tone, opacity: active ? 1 : 0.55 }} />
            ))}
          </div>
        </div>
        <p className="mt-2 text-[12px] italic text-[#d4d4d8]">"{quote}"</p>
      </div>
    </div>
  );
}

export default function ModeSwitcherOperator() {
  return (
    <div className="flex h-full w-full flex-col bg-[#0A0A0B] text-[#F4F2EC]">
      <div className="px-5 pb-2 pt-5">
        <div className="text-[11px] uppercase tracking-[0.22em] text-[#a3a3a8]">Persona</div>
        <div className="mt-0.5 text-[22px] font-semibold">Pick your call sign</div>
        <div className="mt-1 text-[13px] text-[#a3a3a8]">Switch the app's identity, voice, and alert tone.</div>
      </div>

      <div className="space-y-3 px-5 pb-5 pt-2">
        <PersonaCardO
          tone="#D4A847" letter="A" name="Chase Mode · Alpha" mode="Tactical, in-vehicle"
          voiceName="Leopard · Tactical"
          quote="Rotation detected at coordinates 34.36 north, 92.80 west."
          active
        />
        <PersonaCardO
          tone="#0EA5E9" letter="B" name="Chase Mode · Bravo" mode="Tactical, in-vehicle"
          voiceName="Leopard · Tactical"
          quote="Bravo on station. Eyes on the wall cloud."
        />
        <PersonaCardO
          tone="#22C55E" letter="S" name="Stadium Mode" mode="Broadcast, sideline ops"
          voiceName="Leopard · Broadcast"
          quote="Sideline alert. Weather movement in fifteen minutes."
        />
      </div>

      <div className="mt-auto border-t border-[#1f1f22] bg-[#0d0d10] px-5 py-4">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#a3a3a8]">
          <span>Audio cue</span>
          <span className="text-[#D4A847]">Radio chirp + growl</span>
        </div>
        <button className="mt-3 w-full rounded-2xl bg-[#D4A847] py-3.5 text-[14px] font-semibold text-black">Preview Leopard cue</button>
      </div>
    </div>
  );
}

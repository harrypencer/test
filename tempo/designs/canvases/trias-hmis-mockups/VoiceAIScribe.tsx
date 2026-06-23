export function VoiceAIScribe() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#001138" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4, borderRight: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 3 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 3 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 3 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Left - Clinical Notes */}
        <div style={{ flex: 1, padding: 24, overflow: "auto" }}>
          {/* Patient Header */}
          <div style={{ background: "#00205B", borderTop: "3px solid #00843D", padding: "16px 20px", marginBottom: 20, display: "flex", alignItems: "center", gap: 14, color: "white" }}>
            <div style={{ width: 48, height: 48, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "white", fontFamily: font }}>AK</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.02em" }}>Arun Kumar <span style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,0.6)", marginLeft: 8, letterSpacing: "0.08em" }}>P-20458 | M, 41 | OPD</span></div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 600 }}>Visit: General Medicine - Dr. Rajesh Kumar</div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ padding: "5px 10px", fontSize: 10, fontWeight: 900, background: "#f59e0b", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>Penicillin Allergy</span>
              <span style={{ padding: "5px 10px", fontSize: 10, fontWeight: 900, background: "#00843D", color: "white", textTransform: "uppercase", letterSpacing: "0.1em" }}>Diabetes II</span>
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 6, textTransform: "uppercase" }}>Live Capture</div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: "0 0 20px", textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>AI Scribe - Clinical Notes</h2>

          {/* Live Transcript */}
          <div style={{ background: "white", borderTop: "3px solid #00843D", padding: 20, marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, paddingBottom: 12, borderBottom: "1px solid #E5E7EB" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#00843D" }} />
              <span style={{ fontSize: 13, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em" }}>Live Transcription</span>
              <span style={{ fontSize: 11, color: "#6B7280", marginLeft: "auto", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>Duration: 4:32</span>
            </div>
            <div style={{ maxHeight: 180, overflow: "auto" }}>
              {[
                { speaker: "Dr. Rajesh", text: "So Arun, you mentioned the fever started about three days ago. Can you tell me more about it?", time: "0:12" },
                { speaker: "Patient", text: "Yes doctor, it's been coming and going. High in the evenings, around 101-102. I also have body pain.", time: "0:28" },
                { speaker: "Dr. Rajesh", text: "Are you still taking your Metformin regularly?", time: "0:45" },
                { speaker: "Patient", text: "Yes doctor, morning and evening after food. But my sugar reading this morning was 186.", time: "0:58" },
                { speaker: "Dr. Rajesh", text: "That's elevated. The fever could be causing that spike. Let me examine you and we'll order some blood work.", time: "1:15" },
              ].map((msg, i) => (
                <div key={i} style={{ display: "flex", gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 48, flexShrink: 0 }}>
                    <span style={{ fontSize: 10, color: "#6B7280", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{msg.time}</span>
                  </div>
                  <div>
                    <span style={{ fontSize: 11, fontWeight: 900, color: msg.speaker === "Patient" ? "#00843D" : "#00205B", textTransform: "uppercase", letterSpacing: "0.1em" }}>{msg.speaker}</span>
                    <p style={{ fontSize: 13, color: "#00205B", margin: "4px 0 0", lineHeight: 1.5 }}>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Structured Output */}
          <div style={{ background: "white", borderTop: "3px solid #00843D", padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, paddingBottom: 12, borderBottom: "1px solid #E5E7EB" }}>
              <div style={{ width: 26, height: 26, background: "#00205B", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 11, color: "white", fontWeight: 900 }}>AI</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 900, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.06em" }}>Structured Clinical Note (Auto-generated)</span>
              <span style={{ fontSize: 10, color: "white", marginLeft: "auto", padding: "3px 10px", background: "#00843D", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 900 }}>Draft - Needs Review</span>
            </div>

            {[
              { section: "Chief Complaint", content: "Fever for 3 days with body aches and elevated blood sugar" },
              { section: "History of Present Illness", content: "41-year-old male, known Type II diabetic on Metformin, presenting with intermittent fever (101-102F) for 3 days, more pronounced in evenings. Associated body aches and general malaise. Fasting blood sugar elevated at 186 mg/dL despite regular Metformin use." },
              { section: "Assessment", content: "1. Pyrexia of unknown origin - likely infectious\n2. Uncontrolled diabetes secondary to acute illness" },
              { section: "Plan", content: "1. CBC, HbA1c, Blood Culture, Urine Routine ordered\n2. Continue Metformin 500mg BD\n3. Add Paracetamol 650mg TDS PRN\n4. Start Ceftriaxone 1g IV OD (empirical - avoiding penicillin per allergy)\n5. Review with lab results in 24 hours" },
            ].map((s) => (
              <div key={s.section} style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 900, color: "#00843D", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>{s.section}</div>
                <div style={{ fontSize: 13, color: "#00205B", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{s.content}</div>
              </div>
            ))}

            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button style={{ flex: 1, padding: "12px 0", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font, cursor: "pointer" }}>Approve & Save</button>
              <button style={{ padding: "12px 24px", background: "white", color: "#00205B", border: "1.5px solid #00205B", fontSize: 12, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font, cursor: "pointer" }}>Edit</button>
            </div>
          </div>
        </div>

        {/* Right - Controls */}
        <div style={{ width: 300, background: "#00205B", borderLeft: "1px solid rgba(255,255,255,0.08)", padding: 24, display: "flex", flexDirection: "column", color: "white" }}>
          {/* Voice Control */}
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(191,13,62,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", border: "3px solid #00843D" }}>
              <div style={{ width: 50, height: 50, borderRadius: "50%", background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/></svg>
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 900, color: "#00843D", textTransform: "uppercase", letterSpacing: "0.1em" }}>Recording...</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 6, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 700 }}>Tap to pause</div>

            {/* Waveform visualization */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 40, marginTop: 16 }}>
              {[20, 35, 15, 40, 25, 38, 20, 30, 18, 42, 22, 35, 28, 15, 38, 20].map((h, i) => (
                <div key={i} style={{ width: 3, height: h, background: `rgba(191, 13, 62, ${0.3 + (h / 60)})` }} />
              ))}
            </div>
          </div>

          {/* Language */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: "#00843D", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.15em" }}>Language Detection</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["English", "Tamil", "Hindi"].map((lang, i) => (
                <span key={lang} style={{ padding: "6px 14px", fontSize: 11, fontWeight: 900, background: i === 0 ? "#00843D" : "rgba(255,255,255,0.08)", color: "white", textTransform: "uppercase", letterSpacing: "0.08em" }}>{lang}</span>
              ))}
            </div>
          </div>

          {/* Quick Commands */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: "#00843D", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.15em" }}>Voice Commands</div>
            {[
              "\"Order a CBC\"",
              "\"Prescribe Paracetamol 650\"",
              "\"Schedule follow-up in 3 days\"",
              "\"Add vitals: BP 130/85\"",
            ].map((cmd) => (
              <div key={cmd} style={{ padding: "8px 12px", background: "rgba(255,255,255,0.06)", marginBottom: 6, fontSize: 12, color: "rgba(255,255,255,0.7)", fontStyle: "italic", borderLeft: "2px solid #00843D" }}>{cmd}</div>
            ))}
          </div>

          {/* Model Info */}
          <div style={{ marginTop: "auto", padding: 16, background: "rgba(255,255,255,0.04)", borderTop: "3px solid #00843D" }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: "#00843D", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.15em" }}>AI Engine</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", lineHeight: 1.5 }}>
              Whisper ASR (local) + RAG Pipeline<br />
              Running on-device - No internet required<br />
              Model: whisper-large-v3
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

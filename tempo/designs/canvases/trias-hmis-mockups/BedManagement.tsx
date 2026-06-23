export function BedManagement() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 2 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 2 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 2 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: "#00205B", padding: "20px 24px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Inpatient Operations</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Bed Management</h1>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", margin: "6px 0 0", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>124 of 160 beds occupied (78%)</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "8px 16px", background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Discharge</button>
            <button style={{ padding: "8px 16px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>+ Admit</button>
          </div>
        </div>

        <div style={{ padding: 24 }}>

        {/* Legend */}
        <div style={{ display: "flex", gap: 24, marginBottom: 16, padding: "12px 20px", background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
          {[
            { label: "Available", color: "#10b981", count: 36 },
            { label: "Occupied", color: "#00205B", count: 104 },
            { label: "Critical", color: "#00843D", count: 8 },
            { label: "Reserved", color: "#f59e0b", count: 6 },
            { label: "Maintenance", color: "#6B7280", count: 6 },
          ].map((item) => (
            <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 14, height: 14, background: item.color }} />
              <span style={{ fontSize: 11, color: "#00205B", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 900 }}>{item.label} ({item.count})</span>
            </div>
          ))}
        </div>

        {/* Ward Sections */}
        {[
          { name: "Ward A - General", beds: [
            { id: "A1", status: "occupied", patient: "Arun K." }, { id: "A2", status: "occupied", patient: "Priya D." },
            { id: "A3", status: "available" }, { id: "A4", status: "occupied", patient: "Suresh P." },
            { id: "A5", status: "critical", patient: "Lakshmi R." }, { id: "A6", status: "available" },
            { id: "A7", status: "occupied", patient: "Deepa S." }, { id: "A8", status: "reserved" },
            { id: "A9", status: "maintenance" }, { id: "A10", status: "occupied", patient: "Ravi M." },
          ]},
          { name: "Ward B - Surgical", beds: [
            { id: "B1", status: "occupied", patient: "Iqbal M." }, { id: "B2", status: "critical", patient: "Anita R." },
            { id: "B3", status: "occupied", patient: "Kumar V." }, { id: "B4", status: "available" },
            { id: "B5", status: "occupied", patient: "Geetha P." }, { id: "B6", status: "occupied", patient: "Devi K." },
            { id: "B7", status: "reserved" }, { id: "B8", status: "available" },
          ]},
          { name: "ICU", beds: [
            { id: "ICU-1", status: "critical", patient: "Mohan S." }, { id: "ICU-2", status: "occupied", patient: "Rani T." },
            { id: "ICU-3", status: "critical", patient: "Joseph A." }, { id: "ICU-4", status: "available" },
            { id: "ICU-5", status: "occupied", patient: "Sita N." }, { id: "ICU-6", status: "critical", patient: "Babu R." },
          ]},
        ].map((ward) => (
          <div key={ward.name} style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", marginBottom: 16 }}>
            <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "14px 20px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>{ward.name}</h3>
            <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 10 }}>
              {ward.beds.map((bed) => {
                const colors: Record<string, { bg: string; border: string; text: string }> = {
                  available: { bg: "#f0fdf4", border: "#10b981", text: "#15803d" },
                  occupied: { bg: "white", border: "#00205B", text: "#00205B" },
                  critical: { bg: "#fef2f2", border: "#00843D", text: "#00843D" },
                  reserved: { bg: "#fffbeb", border: "#f59e0b", text: "#d97706" },
                  maintenance: { bg: "#F4F4F2", border: "#6B7280", text: "#6B7280" },
                };
                const c = colors[bed.status];
                return (
                  <div key={bed.id} style={{ padding: "14px 10px", background: c.bg, borderTop: `4px solid ${c.border}`, border: `1px solid ${c.border}`, borderTopWidth: 4, textAlign: "center", cursor: "pointer", minHeight: 76, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <div style={{ fontSize: 15, fontWeight: 900, color: c.text, letterSpacing: "0.04em", fontFamily: font }}>{bed.id}</div>
                    {bed.patient && <div style={{ fontSize: 10, color: c.text, opacity: 0.8, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 700 }}>{bed.patient}</div>}
                    {!bed.patient && <div style={{ fontSize: 9, color: c.text, opacity: 0.7, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 900 }}>{bed.status}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}

export default function PatientView() {
  const procedures = [
    { code: "D2740", desc: "Crown - porcelain/ceramic", tooth: "#14", fee: 1480, ins: 740, oop: 740, status: "Diagnosed" },
    { code: "D2392", desc: "Resin composite - 2 surfaces", tooth: "#19", fee: 285, ins: 228, oop: 57, status: "Diagnosed" },
    { code: "D1110", desc: "Prophylaxis - adult", tooth: "—", fee: 110, ins: 110, oop: 0, status: "Completed" },
    { code: "D0274", desc: "Bitewings - four films", tooth: "—", fee: 75, ins: 75, oop: 0, status: "Completed" },
  ];

  return (
    <div className="min-h-screen bg-mlb-cream font-display">
      <header className="mlb-nav">
        <div className="h-1 bg-mlb-red w-full" />
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-mlb-navy font-black text-lg" style={{ fontFamily: "Georgia, serif" }}>R</div>
            <span className="mlb-headline text-white text-xl">Remy</span>
          </div>
          <div className="mlb-eyebrow text-white/80">Bennett Family Dentistry</div>
        </div>
      </header>

      <div className="border-b border-mlb-silver/60 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-8 flex items-center gap-6 text-sm">
          <a className="mlb-eyebrow text-mlb-navy py-3 border-b-2 border-mlb-red">Patient</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">History</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Imaging</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Ledger</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Documents</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="mlb-eyebrow text-mlb-gray-light mb-4"><span className="text-mlb-red">Patients</span> / Maria Chen</div>

        <div className="mlb-card p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-full bg-mlb-navy flex items-center justify-center text-white font-black text-xl border-4 border-mlb-red">MC</div>
              <div>
                <div className="mlb-eyebrow text-mlb-red mb-1">Patient Profile</div>
                <h1 className="mlb-headline text-mlb-navy text-3xl">Maria Chen</h1>
                <div className="text-sm text-mlb-gray-light mt-2 tracking-wide">DOB 03/14/1987 · Patient since 2019 · Last visit Mar 12, 2026</div>
                <div className="flex gap-2 mt-3">
                  <span className="px-2 py-1 bg-emerald-700 text-white mlb-eyebrow">Insurance Verified</span>
                  <span className="px-2 py-1 bg-mlb-navy text-white mlb-eyebrow">Delta Dental PPO</span>
                  <span className="px-2 py-1 bg-mlb-silver text-mlb-navy mlb-eyebrow">Recare Due Sep 12</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 mlb-eyebrow border border-mlb-navy/20 text-mlb-navy bg-white hover:bg-mlb-cream">Message</button>
              <button className="px-4 py-2 mlb-eyebrow bg-mlb-red text-white hover:bg-mlb-red-dark">Schedule</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 mlb-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="mlb-eyebrow text-mlb-red mb-1">Treatment</div>
                <h2 className="mlb-headline text-mlb-navy text-xl">Treatment Plan</h2>
              </div>
              <span className="text-sm text-mlb-gray-light tracking-wide">Plan #2 · Created Mar 12, 2026</span>
            </div>

            <table className="w-full text-sm">
              <thead>
                <tr className="text-left mlb-eyebrow text-white bg-mlb-navy">
                  <th className="px-3 py-3">Code</th>
                  <th className="px-3 py-3">Procedure</th>
                  <th className="px-3 py-3">Tooth</th>
                  <th className="px-3 py-3 text-right">Fee</th>
                  <th className="px-3 py-3 text-right">Insurance</th>
                  <th className="px-3 py-3 text-right">Patient</th>
                  <th className="px-3 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {procedures.map((p, idx) => (
                  <tr key={p.code + p.tooth} className={`border-b border-mlb-silver/40 ${idx % 2 === 1 ? "bg-mlb-cream" : "bg-white"}`}>
                    <td className="px-3 py-3 font-mono text-xs font-bold text-mlb-navy">{p.code}</td>
                    <td className="px-3 py-3 text-mlb-gray">{p.desc}</td>
                    <td className="px-3 py-3 text-mlb-gray-light">{p.tooth}</td>
                    <td className="px-3 py-3 text-right mlb-stat-value text-mlb-navy">${p.fee}</td>
                    <td className="px-3 py-3 text-right mlb-stat-value text-emerald-700">${p.ins}</td>
                    <td className="px-3 py-3 text-right mlb-stat-value text-mlb-navy">${p.oop}</td>
                    <td className="px-3 py-3"><span className={`px-2 py-1 mlb-eyebrow ${p.status === "Completed" ? "bg-emerald-700 text-white" : "bg-mlb-red text-white"}`}>{p.status}</span></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-4 border-mlb-navy bg-mlb-cream">
                  <td colSpan={3} className="pt-3 px-3 mlb-eyebrow text-mlb-navy">Diagnosed Total</td>
                  <td className="pt-3 px-3 text-right mlb-stat-value text-mlb-navy text-lg">$1,765</td>
                  <td className="pt-3 px-3 text-right mlb-stat-value text-emerald-700 text-lg">$968</td>
                  <td className="pt-3 px-3 text-right mlb-stat-value text-mlb-red text-lg">$797</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>

            <div className="mt-6 flex gap-2">
              <button className="px-4 py-2 mlb-eyebrow bg-mlb-red text-white hover:bg-mlb-red-dark">Send to Patient</button>
              <button className="px-4 py-2 mlb-eyebrow border border-mlb-navy/20 text-mlb-navy bg-white hover:bg-mlb-cream">Open Financing</button>
              <button className="px-4 py-2 mlb-eyebrow border border-mlb-navy/20 text-mlb-navy bg-white hover:bg-mlb-cream">Print Estimate</button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="mlb-card p-5">
              <div className="mlb-eyebrow text-mlb-red mb-1">Coverage</div>
              <h3 className="mlb-headline text-mlb-navy text-lg mb-4">Insurance Benefits</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="mlb-eyebrow text-mlb-gray-light">Annual Maximum</span><span className="mlb-stat-value text-mlb-navy">$2,000</span></div>
                <div className="flex justify-between"><span className="mlb-eyebrow text-mlb-gray-light">Used YTD</span><span className="mlb-stat-value text-mlb-navy">$485</span></div>
                <div className="flex justify-between pb-3 border-b-2 border-mlb-navy"><span className="mlb-eyebrow text-mlb-gray-light">Remaining</span><span className="mlb-stat-value text-emerald-700">$1,515</span></div>
                <div className="flex justify-between"><span className="mlb-eyebrow text-mlb-gray-light">Deductible</span><span className="mlb-stat-value text-mlb-navy">$50 / met</span></div>
                <div className="flex justify-between"><span className="mlb-eyebrow text-mlb-gray-light">Preventive</span><span className="mlb-stat-value text-mlb-navy">100%</span></div>
                <div className="flex justify-between"><span className="mlb-eyebrow text-mlb-gray-light">Basic</span><span className="mlb-stat-value text-mlb-navy">80%</span></div>
                <div className="flex justify-between"><span className="mlb-eyebrow text-mlb-gray-light">Major</span><span className="mlb-stat-value text-mlb-navy">50%</span></div>
              </div>
            </div>

            <div className="mlb-card p-5">
              <div className="mlb-eyebrow text-mlb-red mb-1">Updates</div>
              <h3 className="mlb-headline text-mlb-navy text-lg mb-3">Recent Activity</h3>
              <div className="space-y-3 text-sm">
                <div className="border-l-2 border-mlb-red pl-3"><div className="font-bold text-mlb-navy">Treatment plan sent</div><div className="text-xs text-mlb-gray-light tracking-wide">Mar 12 · via SMS</div></div>
                <div className="border-l-2 border-mlb-navy pl-3"><div className="font-bold text-mlb-navy">X-rays uploaded</div><div className="text-xs text-mlb-gray-light tracking-wide">Mar 12 · 4 bitewings</div></div>
                <div className="border-l-2 border-mlb-silver pl-3"><div className="font-bold text-mlb-navy">Intake completed</div><div className="text-xs text-mlb-gray-light tracking-wide">Mar 11 · Pre-filled</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

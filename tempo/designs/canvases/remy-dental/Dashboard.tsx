export default function Dashboard() {
  const kpis = [
    { label: "Treatment Acceptance", value: "68%", delta: "+4.2%", positive: true },
    { label: "Unscheduled Treatment", value: "$184,520", delta: "-$12k", positive: true },
    { label: "AR > 90 Days", value: "$42,180", delta: "+$3.1k", positive: false },
    { label: "Recare Reactivation", value: "31%", delta: "+6.8%", positive: true },
  ];

  const aging = [
    { bucket: "0-30", amount: 86420, pct: 52 },
    { bucket: "31-60", amount: 38110, pct: 23 },
    { bucket: "61-90", amount: 18290, pct: 11 },
    { bucket: "90+", amount: 42180, pct: 26 },
  ];

  const treatments = [
    { patient: "Maria Chen", plan: "Crown #14, Filling #19", value: "$2,840", status: "Pending", days: 12 },
    { patient: "James Walker", plan: "Root Canal #30", value: "$1,420", status: "Scheduled", days: 3 },
    { patient: "Priya Patel", plan: "Implant #8", value: "$4,950", status: "Pending", days: 28 },
    { patient: "David Liu", plan: "Perio Scaling 4QD", value: "$960", status: "Pending", days: 45 },
    { patient: "Sarah Bennett", plan: "Veneers x6", value: "$8,400", status: "Quoted", days: 7 },
  ];

  return (
    <div className="min-h-screen bg-mlb-cream font-display">
      <header className="mlb-nav">
        <div className="h-1 bg-mlb-red w-full" />
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-mlb-navy font-black text-lg" style={{ fontFamily: "Georgia, serif" }}>R</div>
            <span className="mlb-headline text-white text-xl">Remy</span>
            <span className="ml-3 mlb-eyebrow text-white/80 px-2 py-1 border border-white/20 rounded">Bennett Family Dentistry</span>
          </div>
          <nav className="flex items-center gap-7 text-sm">
            <a className="mlb-eyebrow text-white border-b-2 border-mlb-red pb-1">Dashboard</a>
            <a className="mlb-eyebrow text-white/70 hover:text-white">Patients</a>
            <a className="mlb-eyebrow text-white/70 hover:text-white">Treatment</a>
            <a className="mlb-eyebrow text-white/70 hover:text-white">Recare</a>
            <a className="mlb-eyebrow text-white/70 hover:text-white">AR</a>
            <a className="mlb-eyebrow text-white/70 hover:text-white">Reports</a>
          </nav>
          <div className="w-9 h-9 rounded-full bg-mlb-red flex items-center justify-center text-white text-sm font-black">DH</div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="mlb-red-bar mb-3" />
            <div className="mlb-eyebrow text-mlb-red mb-2">Practice Overview</div>
            <h1 className="mlb-headline text-mlb-navy text-4xl">Bennett Family Dentistry</h1>
            <p className="text-sm text-mlb-gray-light mt-2 tracking-wide">Last 30 days · Synced with Open Dental 4 minutes ago</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 mlb-eyebrow border border-mlb-navy/20 text-mlb-navy bg-white hover:bg-mlb-cream">Last 30 Days</button>
            <button className="px-4 py-2 mlb-eyebrow bg-mlb-red text-white hover:bg-mlb-red-dark">Export</button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          {kpis.map((k) => (
            <div key={k.label} className="mlb-card p-5">
              <div className="mlb-eyebrow text-mlb-gray-light">{k.label}</div>
              <div className="mlb-stat-value text-mlb-navy text-3xl mt-3">{k.value}</div>
              <div className={`mt-2 mlb-eyebrow ${k.positive ? "text-emerald-700" : "text-rose-700"}`}>{k.delta} vs prior period</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="col-span-2 mlb-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="mlb-eyebrow text-mlb-red mb-1">Receivables</div>
                <h2 className="mlb-headline text-mlb-navy text-xl">AR Aging</h2>
              </div>
              <span className="text-sm text-mlb-gray-light tracking-wide">Total: <span className="mlb-stat-value text-mlb-navy">$185,000</span></span>
            </div>
            <div className="space-y-3">
              {aging.map((a) => (
                <div key={a.bucket}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="mlb-eyebrow text-mlb-navy">{a.bucket} Days</span>
                    <span className="mlb-stat-value text-mlb-navy">${a.amount.toLocaleString()}</span>
                  </div>
                  <div className="h-2.5 bg-mlb-cream rounded-none overflow-hidden border border-mlb-silver/40">
                    <div className={`h-full ${a.bucket === "90+" ? "bg-mlb-red" : a.bucket === "61-90" ? "bg-mlb-gold" : "bg-mlb-navy"}`} style={{ width: `${a.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mlb-card p-6">
            <div className="mlb-eyebrow text-mlb-red mb-1">Schedule</div>
            <h2 className="mlb-headline text-mlb-navy text-xl mb-4">Today</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm"><span className="mlb-eyebrow text-mlb-gray-light">Appointments</span><span className="mlb-stat-value text-mlb-navy text-lg">28</span></div>
              <div className="flex items-center justify-between text-sm"><span className="mlb-eyebrow text-mlb-gray-light">Confirmed</span><span className="mlb-stat-value text-emerald-700 text-lg">22</span></div>
              <div className="flex items-center justify-between text-sm"><span className="mlb-eyebrow text-mlb-gray-light">Unconfirmed</span><span className="mlb-stat-value text-mlb-gold text-lg">4</span></div>
              <div className="flex items-center justify-between text-sm"><span className="mlb-eyebrow text-mlb-gray-light">Open Slots</span><span className="mlb-stat-value text-mlb-navy text-lg">2</span></div>
              <div className="pt-3 border-t-2 border-mlb-navy flex items-center justify-between text-sm"><span className="mlb-eyebrow text-mlb-gray-light">Production Goal</span><span className="mlb-stat-value text-mlb-navy text-lg">$8,400</span></div>
              <div className="flex items-center justify-between text-sm"><span className="mlb-eyebrow text-mlb-gray-light">Booked</span><span className="mlb-stat-value text-mlb-red text-lg">$7,210</span></div>
            </div>
          </div>
        </div>

        <div className="mlb-card p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="mlb-eyebrow text-mlb-red mb-1">Pipeline</div>
              <h2 className="mlb-headline text-mlb-navy text-xl">Outstanding Treatment Plans</h2>
            </div>
            <a className="mlb-eyebrow text-mlb-red hover:text-mlb-red-dark">View All 142 →</a>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left mlb-eyebrow text-white bg-mlb-navy">
                <th className="px-3 py-3">Patient</th>
                <th className="px-3 py-3">Plan</th>
                <th className="px-3 py-3">Value</th>
                <th className="px-3 py-3">Status</th>
                <th className="px-3 py-3">Days</th>
                <th className="px-3 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {treatments.map((t, idx) => (
                <tr key={t.patient} className={`border-b border-mlb-silver/40 ${idx % 2 === 1 ? "bg-mlb-cream" : "bg-white"}`}>
                  <td className="px-3 py-3 font-bold text-mlb-navy">{t.patient}</td>
                  <td className="px-3 py-3 text-mlb-gray">{t.plan}</td>
                  <td className="px-3 py-3 mlb-stat-value text-mlb-navy">{t.value}</td>
                  <td className="px-3 py-3"><span className={`px-2 py-1 mlb-eyebrow ${t.status === "Scheduled" ? "bg-emerald-700 text-white" : t.status === "Quoted" ? "bg-mlb-navy text-white" : "bg-mlb-red text-white"}`}>{t.status}</span></td>
                  <td className="px-3 py-3 mlb-stat-value text-mlb-gray">{t.days}d</td>
                  <td className="px-3 py-3 text-right"><button className="mlb-eyebrow text-mlb-red hover:text-mlb-red-dark">Follow Up →</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

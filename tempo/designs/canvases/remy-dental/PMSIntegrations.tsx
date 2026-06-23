export default function PMSIntegrations() {
  const integrations = [
    { name: "Open Dental", method: "Direct FHIR API", status: "Connected", health: "Healthy", lastSync: "4 min ago", offices: 18, color: "emerald" },
    { name: "Dentrix", method: "Henry Schein One", status: "Connected", health: "Healthy", lastSync: "12 min ago", offices: 11, color: "emerald" },
    { name: "Eaglesoft", method: "Patterson Innovation Connection", status: "Connected", health: "Degraded", lastSync: "47 min ago", offices: 6, color: "amber" },
    { name: "Curve Dental", method: "Sikka Aggregator", status: "Pending", health: "Awaiting Activation", lastSync: "—", offices: 3, color: "slate" },
    { name: "Carestream", method: "Kolla Aggregator", status: "Available", health: "Not Configured", lastSync: "—", offices: 0, color: "slate" },
  ];

  return (
    <div className="min-h-screen bg-mlb-cream font-display">
      <header className="mlb-nav">
        <div className="h-1 bg-mlb-red w-full" />
        <div className="max-w-6xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-[136px] h-[0px] rounded-full bg-white flex items-center justify-center text-mlb-navy font-black text-lg" style={{ fontFamily: "Georgia, serif" }}>R</div>
            <span className="mlb-headline text-white text-xl">Remy</span>
          </div>
          <div className="mlb-eyebrow text-white/80">Multi-Practice Admin</div>
        </div>
      </header>

      <div className="border-b border-mlb-silver/60 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-8 flex items-center gap-6 text-sm">
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Overview</a>
          <a className="mlb-eyebrow text-mlb-navy py-3 border-b-2 border-mlb-red">Integrations</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Users</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Billing</a>
          <a className="mlb-eyebrow text-mlb-gray-light py-3 hover:text-mlb-navy">Audit Log</a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="mlb-red-bar mb-3" />
            <div className="mlb-eyebrow text-mlb-red mb-2">Admin Console</div>
            <h1 className="mlb-headline text-mlb-navy text-4xl">PMS Integrations</h1>
            <p className="text-sm text-mlb-gray-light mt-2 tracking-wide">Manage data flow between Remy and your practice management systems.</p>
          </div>
          <button className="px-4 py-2 mlb-eyebrow bg-mlb-red text-white hover:bg-mlb-red-dark">Add Integration</button>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <div className="mlb-card p-5">
            <div className="mlb-eyebrow text-mlb-gray-light">Active</div>
            <div className="mlb-stat-value text-mlb-navy text-3xl mt-3">3</div>
            <div className="mlb-eyebrow text-emerald-700 mt-2">35 Offices Syncing</div>
          </div>
          <div className="mlb-card p-5">
            <div className="mlb-eyebrow text-mlb-gray-light">Pending</div>
            <div className="mlb-stat-value text-mlb-navy text-3xl mt-3">1</div>
            <div className="mlb-eyebrow text-mlb-gold mt-2">3 Offices Awaiting</div>
          </div>
          <div className="mlb-card p-5">
            <div className="mlb-eyebrow text-mlb-gray-light">Sync Volume</div>
            <div className="mlb-stat-value text-mlb-navy text-3xl mt-3">182k</div>
            <div className="mlb-eyebrow text-mlb-gray-light mt-2">Records This Month</div>
          </div>
          <div className="mlb-card p-5">
            <div className="mlb-eyebrow text-mlb-gray-light">Uptime</div>
            <div className="mlb-stat-value text-mlb-navy text-3xl mt-3">99.7%</div>
            <div className="mlb-eyebrow text-mlb-gray-light mt-2">Trailing 30 Days</div>
          </div>
        </div>

        <div className="mlb-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-mlb-navy">
              <tr className="text-left mlb-eyebrow text-white">
                <th className="px-6 py-3">System</th>
                <th className="px-6 py-3">Connection Method</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Health</th>
                <th className="px-6 py-3">Last Sync</th>
                <th className="px-6 py-3">Offices</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {integrations.map((i, idx) => (
                <tr key={i.name} className={`border-t border-mlb-silver/40 ${idx % 2 === 1 ? "bg-mlb-cream" : "bg-white"}`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-mlb-navy text-white flex items-center justify-center font-black text-sm">{i.name[0]}</div>
                      <div className="font-bold text-mlb-navy uppercase tracking-wide">{i.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-mlb-gray">{i.method}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 mlb-eyebrow ${i.status === "Connected" ? "bg-emerald-700 text-white" : i.status === "Pending" ? "bg-mlb-red text-white" : "bg-mlb-silver text-mlb-navy"}`}>{i.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2.5 h-2.5 rounded-full ${i.color === "emerald" ? "bg-emerald-600" : i.color === "amber" ? "bg-mlb-red" : "bg-mlb-silver"}`} />
                      <span className="text-mlb-navy font-medium">{i.health}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-mlb-gray-light tracking-wide">{i.lastSync}</td>
                  <td className="px-6 py-4 mlb-stat-value text-mlb-navy">{i.offices}</td>
                  <td className="px-6 py-4 text-right"><button className="mlb-eyebrow text-mlb-red hover:text-mlb-red-dark">Manage →</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="mlb-card p-6">
            <div className="mlb-eyebrow text-mlb-red mb-1">Schema</div>
            <h3 className="mlb-headline text-mlb-navy text-lg mb-3">Data Mapping</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-mlb-gray-light">Patient demographics</span><span className="mlb-eyebrow text-emerald-700">Mapped</span></div>
              <div className="flex justify-between"><span className="text-mlb-gray-light">Treatment plans</span><span className="mlb-eyebrow text-emerald-700">Mapped</span></div>
              <div className="flex justify-between"><span className="text-mlb-gray-light">Insurance benefits</span><span className="mlb-eyebrow text-emerald-700">Mapped</span></div>
              <div className="flex justify-between"><span className="text-mlb-gray-light">AR / Ledger</span><span className="mlb-eyebrow text-mlb-red">Partial</span></div>
              <div className="flex justify-between"><span className="text-mlb-gray-light">Imaging</span><span className="mlb-eyebrow text-mlb-gray-light">Optional</span></div>
            </div>
          </div>
          <div className="mlb-card p-6">
            <div className="mlb-eyebrow text-mlb-red mb-1">Live Feed</div>
            <h3 className="mlb-headline text-mlb-navy text-lg mb-3">Recent Sync Events</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3 border-l-2 border-emerald-600 pl-3"><div><div className="font-bold text-mlb-navy">Open Dental sync completed</div><div className="text-xs text-mlb-gray-light tracking-wide">4 min ago · 1,247 records</div></div></div>
              <div className="flex items-start gap-3 border-l-2 border-mlb-red pl-3"><div><div className="font-bold text-mlb-navy">Eaglesoft retrying connection</div><div className="text-xs text-mlb-gray-light tracking-wide">12 min ago · Office #4</div></div></div>
              <div className="flex items-start gap-3 border-l-2 border-emerald-600 pl-3"><div><div className="font-bold text-mlb-navy">Dentrix sync completed</div><div className="text-xs text-mlb-gray-light tracking-wide">12 min ago · 682 records</div></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

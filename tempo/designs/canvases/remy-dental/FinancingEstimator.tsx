export default function FinancingEstimator() {
  const plans = [
    { provider: "CareCredit", term: "12 months", apr: "0% promo", monthly: 66, total: 797, recommended: true },
    { provider: "Sunbit", term: "24 months", apr: "9.99%", monthly: 37, total: 880 },
    { provider: "Practice Plan", term: "6 months in-house", apr: "0%", monthly: 133, total: 797 },
    { provider: "LendingClub", term: "36 months", apr: "12.5%", monthly: 27, total: 956 },
  ];

  return (
    <div className="min-h-screen bg-mlb-cream font-display">
      <header className="mlb-nav">
        <div className="h-1 bg-mlb-red w-full" />
        <div className="max-w-5xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-mlb-navy font-black text-lg" style={{ fontFamily: "Georgia, serif" }}>R</div>
            <span className="mlb-headline text-white text-xl">Remy</span>
          </div>
          <div className="mlb-eyebrow text-white/80">Maria Chen · Plan #2</div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-8 py-10">
        <div className="mlb-red-bar mb-3" />
        <div className="mlb-eyebrow text-mlb-red mb-2">Patient Estimate</div>
        <h1 className="mlb-headline text-mlb-navy text-4xl mb-2">Out-of-Pocket Estimator</h1>
        <p className="text-sm text-mlb-gray-light mb-8 tracking-wide">Show patients exactly what they'll pay and how to finance it.</p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="mlb-card p-5">
            <div className="mlb-eyebrow text-mlb-gray-light">Treatment Total</div>
            <div className="mlb-stat-value text-mlb-navy text-3xl mt-3">$1,765</div>
          </div>
          <div className="mlb-card p-5">
            <div className="mlb-eyebrow text-mlb-gray-light">Insurance Estimate</div>
            <div className="mlb-stat-value text-emerald-700 text-3xl mt-3">-$968</div>
          </div>
          <div className="bg-mlb-red p-5 border-t-4 border-mlb-navy text-white">
            <div className="mlb-eyebrow text-white/90">Patient Responsibility</div>
            <div className="mlb-stat-value text-white text-3xl mt-3">$797</div>
          </div>
        </div>

        <div className="mlb-card p-6 mb-6">
          <div className="mlb-eyebrow text-mlb-red mb-1">Customize</div>
          <h2 className="mlb-headline text-mlb-navy text-xl mb-2">Adjust Plan</h2>
          <p className="text-sm text-mlb-gray-light mb-5 tracking-wide">Change line items to see updated estimates.</p>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 border border-mlb-silver/60 bg-white hover:border-mlb-red transition-colors">
              <div className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-mlb-red" />
                <div>
                  <div className="font-bold text-mlb-navy">Crown #14 · D2740</div>
                  <div className="text-xs text-mlb-gray-light tracking-wide mt-0.5">Insurance: $740 · Patient: $740</div>
                </div>
              </div>
              <div className="mlb-stat-value text-mlb-navy text-lg">$1,480</div>
            </label>
            <label className="flex items-center justify-between p-4 border border-mlb-silver/60 bg-white hover:border-mlb-red transition-colors">
              <div className="flex items-center gap-3">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-mlb-red" />
                <div>
                  <div className="font-bold text-mlb-navy">Filling #19 · D2392</div>
                  <div className="text-xs text-mlb-gray-light tracking-wide mt-0.5">Insurance: $228 · Patient: $57</div>
                </div>
              </div>
              <div className="mlb-stat-value text-mlb-navy text-lg">$285</div>
            </label>
          </div>
        </div>

        <div className="mlb-card p-6">
          <div className="mlb-eyebrow text-mlb-red mb-1">Lineup</div>
          <h2 className="mlb-headline text-mlb-navy text-xl mb-2">Financing Options</h2>
          <p className="text-sm text-mlb-gray-light mb-5 tracking-wide">Pre-screened offers based on patient consent.</p>

          <div className="space-y-3">
            {plans.map((p) => (
              <div key={p.provider} className={`p-4 border flex items-center justify-between ${p.recommended ? "border-mlb-red border-l-4 bg-white" : "border-mlb-silver/60 bg-white"}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 flex items-center justify-center font-black text-sm ${p.recommended ? "bg-mlb-red text-white" : "bg-mlb-navy text-white"}`}>{p.provider[0]}</div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-mlb-navy uppercase tracking-wide">{p.provider}</span>
                      {p.recommended && <span className="mlb-eyebrow px-2 py-0.5 bg-mlb-red text-white">Recommended</span>}
                    </div>
                    <div className="text-xs text-mlb-gray-light mt-0.5 tracking-wide">{p.term} · {p.apr}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="mlb-stat-value text-mlb-navy text-xl">${p.monthly}<span className="text-sm text-mlb-gray-light">/mo</span></div>
                  <div className="text-xs text-mlb-gray-light tracking-wide">${p.total} total</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <button className="px-4 py-2 mlb-eyebrow border border-mlb-navy/20 text-mlb-navy bg-white hover:bg-mlb-cream">Send to Patient</button>
            <button className="px-4 py-2 mlb-eyebrow bg-mlb-red text-white hover:bg-mlb-red-dark">Apply with CareCredit</button>
          </div>
        </div>
      </div>
    </div>
  );
}

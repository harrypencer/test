export default function IntakeForm() {
  return (
    <div className="min-h-screen bg-mlb-cream font-display">
      <header className="mlb-nav">
        <div className="h-1 bg-mlb-red w-full" />
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-mlb-navy font-black text-lg" style={{ fontFamily: "Georgia, serif" }}>R</div>
          <div>
            <div className="mlb-headline text-white text-base">Bennett Family Dentistry</div>
            <div className="mlb-eyebrow text-white/70">New Patient Intake</div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 h-1.5 bg-mlb-red" />
          <div className="flex-1 h-1.5 bg-mlb-red" />
          <div className="flex-1 h-1.5 bg-mlb-red/40" />
          <div className="flex-1 h-1.5 bg-mlb-silver" />
        </div>
        <div className="mlb-eyebrow text-mlb-red mb-6">Step 3 of 4 · Patient Intake</div>

        <div className="bg-mlb-navy border-l-4 border-mlb-red p-4 mb-6 flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-mlb-red flex items-center justify-center text-white text-xs font-black mt-0.5">✓</div>
          <div>
            <div className="mlb-headline text-white text-sm">We Pre-Filled What We Already Know</div>
            <div className="text-sm text-white/80 mt-1 tracking-wide">Insurance and contact info pulled from your prior visit. Just confirm or edit.</div>
          </div>
        </div>

        <div className="mlb-card p-7 mb-5">
          <div className="mlb-eyebrow text-mlb-red mb-1">Section 1</div>
          <h2 className="mlb-headline text-mlb-navy text-xl mb-5">Personal Information</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Full Name</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="Maria Chen" />
            </div>
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Date of Birth</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="03/14/1987" />
            </div>
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Email</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="maria.chen@gmail.com" />
            </div>
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Mobile</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="(415) 555-2184" />
            </div>
            <div className="col-span-2">
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Address</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="2218 Larkin St, San Francisco CA 94109" />
            </div>
          </div>
        </div>

        <div className="mlb-card p-7 mb-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="mlb-eyebrow text-mlb-red mb-1">Section 2</div>
              <h2 className="mlb-headline text-mlb-navy text-xl">Insurance</h2>
            </div>
            <span className="mlb-eyebrow px-2 py-1 bg-emerald-700 text-white">Verified</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Carrier</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="Delta Dental PPO" />
            </div>
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Member ID</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="DD-4827-9183" />
            </div>
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Group Number</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="GRP-8821" />
            </div>
            <div>
              <label className="block mlb-eyebrow text-mlb-gray-light mb-1.5">Subscriber</label>
              <input className="w-full px-3 py-2.5 border border-mlb-silver/60 bg-white text-mlb-navy font-bold focus:outline-none focus:border-mlb-red" defaultValue="Self" />
            </div>
          </div>
        </div>

        <div className="mlb-card p-7 mb-6">
          <div className="mlb-eyebrow text-mlb-red mb-1">Section 3</div>
          <h2 className="mlb-headline text-mlb-navy text-xl mb-5">Medical History</h2>
          <div className="space-y-3 text-sm">
            {["Currently taking medications", "Pregnant or nursing", "History of heart conditions", "Allergies to medications or anesthesia", "Recent surgery or hospitalization"].map((q) => (
              <label key={q} className="flex items-center justify-between p-3 border border-mlb-silver/60 bg-white">
                <span className="text-mlb-navy font-medium">{q}</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1 mlb-eyebrow border border-mlb-navy/30 text-mlb-navy bg-white">Yes</button>
                  <button className="px-3 py-1 mlb-eyebrow bg-mlb-navy text-white">No</button>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-between">
          <button className="px-5 py-2.5 mlb-eyebrow border border-mlb-navy/20 text-mlb-navy bg-white hover:bg-mlb-cream">Back</button>
          <button className="px-6 py-2.5 mlb-eyebrow bg-mlb-red text-white hover:bg-mlb-red-dark">Continue · Step 3 of 4</button>
        </div>
      </div>
    </div>
  );
}

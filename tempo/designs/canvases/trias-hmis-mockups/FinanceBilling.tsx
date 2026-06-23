export function FinanceBilling() {
  const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: font, background: "#F4F4F2" }}>
      {/* Mini sidebar */}
      <div style={{ width: 72, background: "#00205B", display: "flex", flexDirection: "column", alignItems: "center", padding: "20px 0", gap: 4 }}>
        <div style={{ width: 44, height: 44, background: "#00843D", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20, marginBottom: 20, border: "2px solid white", fontFamily: font }}>T</div>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ width: 48, height: 48, background: i === 7 ? "#00843D" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", borderLeft: i === 7 ? "3px solid white" : "3px solid transparent" }}>
            <div style={{ width: 18, height: 18, background: i === 7 ? "white" : "rgba(255,255,255,0.4)" }} />
          </div>
        ))}
      </div>

      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ background: "#00205B", padding: "20px 24px", borderBottom: "4px solid #00843D", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.18em", color: "#00843D", marginBottom: 4, textTransform: "uppercase" }}>Revenue Cycle</div>
            <h1 style={{ fontSize: 26, fontWeight: 900, color: "white", margin: 0, textTransform: "uppercase", letterSpacing: "0.02em", lineHeight: 1 }}>Finance & Billing</h1>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ padding: "8px 16px", background: "transparent", color: "white", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 12, fontWeight: 700, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>Reports</button>
            <button style={{ padding: "8px 16px", background: "#00843D", color: "white", border: "none", fontSize: 12, fontWeight: 900, cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>+ New Invoice</button>
          </div>
        </div>

        <div style={{ padding: 24 }}>

        {/* Revenue Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
          {[
            { label: "Today's Revenue", value: "Rs 2,41,500", change: "+8.2%", color: "#059669" },
            { label: "Pending Payments", value: "Rs 87,200", change: "23 invoices", color: "#d97706" },
            { label: "This Month", value: "Rs 48,72,000", change: "+12% vs March", color: "#00205B" },
            { label: "Outstanding", value: "Rs 3,24,000", change: "14 accounts", color: "#00843D" },
          ].map((card) => (
            <div key={card.label} style={{ background: "white", padding: 20, border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <p style={{ fontSize: 10, color: "#6B7280", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700 }}>{card.label}</p>
              <p style={{ fontSize: 28, fontWeight: 900, color: "#00205B", margin: "0 0 8px", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{card.value}</p>
              <p style={{ fontSize: 11, color: card.color, margin: 0, fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.1em" }}>{card.change}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 16 }}>
          {/* Recent Invoices */}
          <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D", overflow: "hidden" }}>
            <div style={{ padding: "14px 20px", borderBottom: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#F4F4F2" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Recent Invoices</h3>
              <div style={{ display: "flex", gap: 0, border: "1px solid #E5E7EB" }}>
                {["All", "Paid", "Pending", "Overdue"].map((f, i) => (
                  <span key={f} style={{ padding: "6px 12px", fontSize: 10, fontWeight: 900, background: i === 0 ? "#00843D" : "white", color: i === 0 ? "white" : "#00205B", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", borderRight: i < 3 ? "1px solid #E5E7EB" : "none" }}>{f}</span>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "110px 1fr 110px 110px 90px", padding: "10px 20px", background: "#00205B", color: "white" }}>
              {["Invoice #", "Patient / Service", "Amount", "Date", "Status"].map((h) => (
                <span key={h} style={{ fontSize: 10, fontWeight: 900, color: "white", textTransform: "uppercase", letterSpacing: "0.12em" }}>{h}</span>
              ))}
            </div>
            {[
              { id: "INV-3421", patient: "Arun Kumar", service: "OPD Consult + Lab", amount: "Rs 2,450", date: "Apr 8", status: "Paid", color: "#059669" },
              { id: "INV-3420", patient: "Priya Devi", service: "IPD - Delivery Package", amount: "Rs 45,000", date: "Apr 8", status: "Partial", color: "#d97706" },
              { id: "INV-3419", patient: "Mohammed Iqbal", service: "Surgery + Room", amount: "Rs 1,25,000", date: "Apr 7", status: "Pending", color: "#00205B" },
              { id: "INV-3418", patient: "Lakshmi R.", service: "ER + ICU (3 days)", amount: "Rs 87,500", date: "Apr 6", status: "Overdue", color: "#00843D" },
              { id: "INV-3417", patient: "Suresh P.", service: "OPD Consult", amount: "Rs 500", date: "Apr 6", status: "Paid", color: "#059669" },
            ].map((inv, idx) => (
              <div key={inv.id} style={{ display: "grid", gridTemplateColumns: "110px 1fr 110px 110px 90px", padding: "14px 20px", borderBottom: "1px solid #E5E7EB", alignItems: "center", background: idx % 2 === 0 ? "white" : "#F4F4F2" }}>
                <span style={{ fontSize: 13, fontWeight: 900, color: "#00843D", fontVariantNumeric: "tabular-nums" }}>{inv.id}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#00205B" }}>{inv.patient}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>{inv.service}</div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 900, color: "#00205B", fontVariantNumeric: "tabular-nums" }}>{inv.amount}</span>
                <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{inv.date}</span>
                <span style={{ padding: "4px 10px", fontSize: 10, fontWeight: 900, background: inv.color, color: "white", textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "center" }}>{inv.status}</span>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Payment Methods */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "14px 20px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Payment Breakdown</h3>
              <div style={{ padding: 20 }}>
              {[
                { method: "Cash", amount: "Rs 1,12,000", pct: 46, color: "#00205B" },
                { method: "Razorpay (UPI/Card)", amount: "Rs 85,500", pct: 35, color: "#00843D" },
                { method: "E-Wallet", amount: "Rs 24,000", pct: 10, color: "#00205B" },
                { method: "Insurance", amount: "Rs 20,000", pct: 8, color: "#d97706" },
              ].map((p) => (
                <div key={p.method} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "#00205B", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.06em" }}>{p.method}</span>
                    <span style={{ fontSize: 12, color: "#00205B", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{p.amount}</span>
                  </div>
                  <div style={{ height: 8, background: "#F4F4F2" }}>
                    <div style={{ height: "100%", background: p.color, width: `${p.pct}%` }} />
                  </div>
                </div>
              ))}
              </div>
            </div>

            {/* Quick Bill */}
            <div style={{ background: "white", border: "1px solid #E5E7EB", borderTop: "3px solid #00843D" }}>
              <h3 style={{ fontSize: 13, fontWeight: 900, color: "#00205B", margin: 0, padding: "14px 20px", borderBottom: "1px solid #E5E7EB", background: "#F4F4F2", textTransform: "uppercase", letterSpacing: "0.06em" }}>Quick Actions</h3>
              <div style={{ padding: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {["New Invoice", "Collect Payment", "Generate Receipt", "Settlement"].map((action) => (
                  <button key={action} style={{ padding: "14px 10px", background: "#00205B", border: "none", fontSize: 11, fontWeight: 900, color: "white", cursor: "pointer", textTransform: "uppercase", letterSpacing: "0.1em", fontFamily: font }}>{action}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

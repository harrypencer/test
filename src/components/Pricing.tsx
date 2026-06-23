const plans = [
  {
    name: "Starter",
    price: "$9",
    features: ["Up to 5 projects", "10 GB storage", "Community support", "Basic analytics"],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$29",
    features: ["Unlimited projects", "100 GB storage", "Priority support", "Advanced analytics", "Custom domains"],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    price: "$99",
    features: ["Everything in Pro", "Unlimited storage", "Dedicated support", "SLA guarantee", "Custom integrations"],
    popular: false,
    cta: "Contact Sales",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <span className="mlb-eyebrow">Lineup &amp; Plans</span>
        </div>
        <h2 className="section-title">Simple Pricing</h2>
        <span className="red-bar" />
        <p className="section-subtitle">No hidden fees. Cancel anytime.</p>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <div className={`pricing-card${plan.popular ? " popular" : ""}`} key={plan.name}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}<span>/mo</span></div>
              <ul className="pricing-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a href="#cta" className={`btn ${plan.popular ? "btn-primary" : "btn-outline"}`}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

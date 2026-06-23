const features = [
  { icon: "\u26A1", title: "Lightning Fast", description: "Optimized for speed so your users never have to wait. Sub-second response times across the board." },
  { icon: "\uD83D\uDD12", title: "Secure by Default", description: "Enterprise-grade security built in from day one. SOC 2 compliant with end-to-end encryption." },
  { icon: "\uD83D\uDCC8", title: "Scales With You", description: "From startup to enterprise, our infrastructure grows with your business automatically." },
  { icon: "\uD83D\uDE80", title: "Easy Integration", description: "Connect with your favorite tools in minutes. 200+ integrations out of the box." },
  { icon: "\uD83C\uDFA8", title: "Beautiful Design", description: "Crafted with attention to every detail. Your users will love the experience." },
  { icon: "\uD83E\uDD1D", title: "24/7 Support", description: "Our team is always here to help. Average response time under 5 minutes." },
];

export function Features() {
  return (
    <section id="features" className="features">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <span className="mlb-eyebrow">Roster of Capabilities</span>
        </div>
        <h2 className="section-title">Why Choose Us</h2>
        <span className="red-bar" />
        <p className="section-subtitle">Everything you need to go from idea to launch.</p>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

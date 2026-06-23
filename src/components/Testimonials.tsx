const testimonials = [
  {
    text: "This platform completely transformed how we work. We shipped our product 3x faster than expected.",
    name: "Jane Doe",
    role: "CTO, TechCorp",
    initials: "JD",
  },
  {
    text: "The best investment we've made this year. Our team productivity went through the roof.",
    name: "Mike Smith",
    role: "Founder, StartupXYZ",
    initials: "MS",
  },
  {
    text: "Support is incredible. Every time we had a question, they responded within minutes.",
    name: "Anna Lee",
    role: "PM, DesignCo",
    initials: "AL",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <span className="mlb-eyebrow">Voices from the Field</span>
        </div>
        <h2 className="section-title">What People Say</h2>
        <span className="red-bar" />
        <p className="section-subtitle">Trusted by thousands of teams worldwide.</p>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

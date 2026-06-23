import type { FormEvent } from "react";

export function CTA() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    alert(`Thanks for signing up! We'll be in touch at ${email}.`);
    form.reset();
  }

  return (
    <section id="cta" className="cta">
      <div className="container">
        <span className="mlb-eyebrow mlb-eyebrow-light">Step Up to the Plate</span>
        <h2>Ready to Get Started?</h2>
        <p>Join 10,000+ teams already building with us. Start your free 14-day trial today.</p>
        <form className="cta-form" onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="Enter your email" required />
          <button type="submit" className="btn btn-primary">Start Free Trial</button>
        </form>
      </div>
    </section>
  );
}

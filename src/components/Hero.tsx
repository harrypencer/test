export function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <span className="mlb-eyebrow mlb-eyebrow-light">Opening Day Edition</span>
        <h1 className="rounded-[52px] w-[1186px] h-[234px] flex flex-col-reverse">Build Something <span className="highlight w-[325px] h-[71px]">Amazing</span></h1>
        <span className="red-bar" />
        <p className="hero-subtitle">
          The all-in-one platform that helps you ship faster, scale effortlessly, and delight your customers.
        </p>
        <div className="hero-actions">
          <a href="#cta" className="btn btn-primary">Start Free Trial</a>
          <a href="#features" className="btn btn-outline">Learn More</a>
        </div>
      </div>
    </section>
  );
}

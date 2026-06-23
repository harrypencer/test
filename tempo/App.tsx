import { Card } from "./components/Card";
import { Button } from "./components/Button";

const features = [
  {
    label: "Design",
    title: "Visual-first editing",
    description:
      "Select any element on the canvas and tweak styles, layout, and content without touching code.",
  },
  {
    label: "Code",
    title: "Real code, always",
    description:
      "Every change you make writes clean React code. No lock-in, no generated spaghetti.",
  },
  {
    label: "Ship",
    title: "From idea to production",
    description:
      "Preview, iterate, and push—all from the same workspace. No context-switching.",
  },
];

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #111 0%, #0E0E0E 30%, #0E0E0E 70%, #141418 100%)",
        color: "#F5F5F5",
        fontFamily:
          '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        position: "relative",
        overflow: "hidden",
        border: "0.5px solid rgba(255, 255, 255, 0.06)",
        borderRadius: 12,
      }}
    >
      {/* Bottom glow */}
      <div
        style={{
          position: "fixed",
          bottom: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 350,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <main
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "120px 40px 80px",
          position: "relative",
        }}
      >
        {/* Hero */}
        <div style={{ marginBottom: 64 }}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
              marginBottom: 16,
            }}
          >
            Welcome to Tempo
          </p>
          <h1
            style={{
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
              fontFamily:
                '"Helvetica Neue", Helvetica, Arial, sans-serif',
            }}
          >
            Design. Code. Ship.
            <br />
            All in one place.
          </h1>
          <p
            style={{
              fontSize: 15,
              lineHeight: 1.6,
              color: "rgba(255,255,255,0.5)",
              maxWidth: 480,
              margin: 0,
            }}
          >
            Build your next project on a live codebase. Edit visually,
            see changes instantly, and ship with confidence.
          </p>
        </div>

        {/* Feature cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginBottom: 48,
          }}
        >
          {features.map((feature) => (
            <Card key={feature.label} label={feature.label} title={feature.title}>
              {feature.description}
            </Card>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 12 }}>
          <Button>Get started</Button>
          <Button variant="outline">Learn more</Button>
        </div>
      </main>
    </div>
  );
}

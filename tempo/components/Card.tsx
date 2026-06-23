import type { ReactNode } from "react";

interface CardProps {
  label: string;
  title: string;
  children: ReactNode;
}

export function Card({ label, title, children }: CardProps) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "0.5px solid rgba(255,255,255,0.08)",
        borderRadius: 10,
        padding: "28px 24px",
      }}
    >
      <p
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase" as const,
          color: "rgba(255,255,255,0.35)",
          margin: "0 0 10px",
        }}
      >
        {label}
      </p>
      <h3
        style={{
          fontSize: 16,
          fontWeight: 600,
          margin: "0 0 8px",
          color: "#F5F5F5",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 13,
          lineHeight: 1.5,
          color: "rgba(255,255,255,0.45)",
          margin: 0,
        }}
      >
        {children}
      </p>
    </div>
  );
}

import type { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "outline";
  children: ReactNode;
}

export function Button({ variant = "primary", children }: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <button
      style={{
        padding: "10px 22px",
        fontSize: 13,
        fontWeight: 500,
        borderRadius: 8,
        border: isPrimary ? "none" : "0.5px solid rgba(255,255,255,0.15)",
        background: isPrimary ? "#F5F5F5" : "transparent",
        color: isPrimary ? "#111" : "rgba(255,255,255,0.6)",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

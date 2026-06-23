import type { CSSProperties } from "react";

const colors = {
  navy: "#00205B",
  red: "#00843D",
  redDark: "#005C2C",
  white: "#FFFFFF",
  lightBg: "#F4F4F2",
  grayText: "#6B7280",
};

const styles: Record<string, CSSProperties> = {
  wrapper: {
    background: colors.white,
    borderRadius: 4,
    boxShadow: "0 2px 16px rgba(4,30,66,0.18)",
    display: "flex",
    alignItems: "center",
    padding: "6px 6px 6px 24px",
    gap: 0,
    border: `2px solid ${colors.navy}`,
    borderTop: `4px solid ${colors.red}`,
    maxWidth: 720,
    width: "100%",
  },
  field: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "8px 16px",
    borderRight: `1px solid ${colors.lightBg}`,
    cursor: "pointer",
  },
  fieldLast: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "8px 16px",
    cursor: "pointer",
  },
  label: {
    fontSize: 10,
    fontWeight: 800,
    color: colors.red,
    textTransform: "uppercase" as const,
    letterSpacing: 1.2,
  },
  value: {
    fontSize: 14,
    color: colors.grayText,
    marginTop: 2,
  },
  button: {
    background: colors.red,
    border: "none",
    borderRadius: 4,
    color: colors.white,
    padding: "14px 24px",
    fontSize: 13,
    fontWeight: 800,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    whiteSpace: "nowrap" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 1,
  },
};

export function SearchBar() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.field}>
        <span style={styles.label}>Where</span>
        <span style={styles.value}>Search destinations</span>
      </div>
      <div style={styles.field}>
        <span style={styles.label}>Check in</span>
        <span style={styles.value}>Add dates</span>
      </div>
      <div style={styles.field}>
        <span style={styles.label}>Check out</span>
        <span style={styles.value}>Add dates</span>
      </div>
      <div style={styles.fieldLast}>
        <span style={styles.label}>Guests</span>
        <span style={styles.value}>Add guests</span>
      </div>
      <button style={styles.button}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        Search
      </button>
    </div>
  );
}

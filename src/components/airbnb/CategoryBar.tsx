import type { CSSProperties } from "react";

const colors = {
  navy: "#00205B",
  red: "#00843D",
  white: "#FFFFFF",
  grayText: "#6B7280",
  lightBg: "#F4F4F2",
  border: "#C4CED4",
};

const styles: Record<string, CSSProperties> = {
  bar: {
    display: "flex",
    alignItems: "center",
    gap: 28,
    padding: "12px 40px",
    overflowX: "auto",
    background: colors.white,
    borderBottom: `1px solid ${colors.border}`,
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  },
  category: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    cursor: "pointer",
    minWidth: 56,
    padding: "8px 4px",
    borderBottom: "2px solid transparent",
    opacity: 0.7,
  },
  categoryActive: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 6,
    cursor: "pointer",
    minWidth: 56,
    padding: "8px 4px",
    borderBottom: `2px solid ${colors.red}`,
    opacity: 1,
  },
  icon: {
    width: 24,
    height: 24,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 10,
    fontWeight: 700,
    color: colors.grayText,
    whiteSpace: "nowrap" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
  },
  activeLabel: {
    fontSize: 10,
    fontWeight: 800,
    color: colors.navy,
    whiteSpace: "nowrap" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
  },
  filterButton: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 16px",
    border: `2px solid ${colors.navy}`,
    borderRadius: 4,
    background: colors.white,
    fontSize: 11,
    fontWeight: 800,
    color: colors.navy,
    cursor: "pointer",
    marginLeft: "auto",
    whiteSpace: "nowrap" as const,
    textTransform: "uppercase" as const,
    letterSpacing: 1,
  },
};

const categories = [
  { name: "Cabins", icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", active: true },
  { name: "Arctic", icon: "M12 2L2 22h20L12 2z" },
  { name: "Beachfront", icon: "M2 12c2-4 6-4 10 0s6-4 10 0" },
  { name: "Hot Springs", icon: "M12 22c5 0 8-4 8-8a8 8 0 0 0-16 0c0 4 3 8 8 8z" },
  { name: "Mountains", icon: "M2 20L10 4l4 8 4-4 4 12H2z" },
  { name: "Countryside", icon: "M3 21h18M5 21V7l7-4 7 4v14" },
  { name: "Lakefront", icon: "M2 12c2-4 6-4 10 0s6-4 10 0M2 16c2-4 6-4 10 0s6-4 10 0" },
  { name: "Tiny Homes", icon: "M4 19h16M4 19V9l8-6 8 6v10" },
  { name: "Design", icon: "M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" },
  { name: "Farms", icon: "M3 21h18M12 3v18M3 12h18" },
];

export function CategoryBar() {
  return (
    <div style={styles.bar}>
      {categories.map((cat) => (
        <div key={cat.name} style={cat.active ? styles.categoryActive : styles.category}>
          <div style={styles.icon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={cat.active ? colors.navy : colors.grayText} strokeWidth="1.5">
              <path d={cat.icon} />
            </svg>
          </div>
          <span style={cat.active ? styles.activeLabel : styles.label}>{cat.name}</span>
        </div>
      ))}
      <button style={styles.filterButton}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={colors.navy} strokeWidth="2">
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="8" y1="12" x2="16" y2="12" />
          <line x1="11" y1="18" x2="13" y2="18" />
        </svg>
        Filters
      </button>
    </div>
  );
}

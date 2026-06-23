import type { CSSProperties } from "react";

const colors = {
  navy: "#00205B",
  navyDark: "#001138",
  red: "#00843D",
  white: "#FFFFFF",
  lightBg: "#F4F4F2",
  grayText: "#6B7280",
};

const styles: Record<string, CSSProperties> = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 40px",
    background: colors.navy,
    borderBottom: `4px solid ${colors.red}`,
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    position: "sticky" as const,
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 22,
    fontWeight: 900,
    color: colors.white,
    textDecoration: "none",
    letterSpacing: 1.2,
    textTransform: "uppercase" as const,
  },
  logoIcon: {
    width: 32,
    height: 32,
  },
  centerLinks: {
    display: "flex",
    gap: 32,
  },
  link: {
    fontSize: 13,
    color: "rgba(255,255,255,0.75)",
    textDecoration: "none",
    fontWeight: 700,
    cursor: "pointer",
    padding: "8px 0",
    borderBottom: "2px solid transparent",
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
  },
  activeLink: {
    fontSize: 13,
    color: colors.white,
    textDecoration: "none",
    fontWeight: 800,
    cursor: "pointer",
    padding: "8px 0",
    borderBottom: `3px solid ${colors.red}`,
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 16,
  },
  hostLink: {
    fontSize: 12,
    fontWeight: 700,
    color: colors.white,
    cursor: "pointer",
    textDecoration: "none",
    textTransform: "uppercase" as const,
    letterSpacing: 0.8,
  },
  globe: {
    cursor: "pointer",
    color: colors.white,
  },
  profileButton: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    border: `1px solid rgba(255,255,255,0.25)`,
    borderRadius: 24,
    padding: "6px 6px 6px 14px",
    background: "rgba(255,255,255,0.06)",
    cursor: "pointer",
    boxShadow: "0 1px 4px rgba(0,0,0,0.18)",
    color: colors.white,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: "50%",
    background: colors.red,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.white,
    fontSize: 14,
    fontWeight: 700,
  },
};

export function NavBar() {
  return (
    <nav style={styles.nav}>
      <a style={styles.logo}>
        <svg style={styles.logoIcon} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="8" fill={colors.red} />
          <rect x="14" y="0" width="8" height="48" fill={colors.white} />
          <rect x="0" y="18" width="48" height="8" fill={colors.white} />
          <rect x="16" y="0" width="4" height="48" fill={colors.navy} />
          <rect x="0" y="20" width="48" height="4" fill={colors.navy} />
        </svg>
        IceStay
      </a>

      <div style={styles.centerLinks}>
        <span style={styles.activeLink}>Stays</span>
        <span style={styles.link}>Experiences</span>
        <span style={styles.link}>Online Experiences</span>
      </div>

      <div style={styles.right}>
        <span style={styles.hostLink}>Become a Host</span>
        <span style={styles.globe}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={colors.white} strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </span>
        <button style={styles.profileButton}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.white} strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          <div style={styles.avatar}>H</div>
        </button>
      </div>
    </nav>
  );
}

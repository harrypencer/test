import type { CSSProperties } from "react";

const colors = {
  navy: "#00205B",
  navyDark: "#001138",
  red: "#00843D",
  white: "#FFFFFF",
  lightBg: "#F4F4F2",
  grayText: "#6B7280",
  darkText: "#00205B",
  border: "#E5E7EB",
};

const styles: Record<string, CSSProperties> = {
  card: {
    borderRadius: 4,
    overflow: "hidden",
    background: colors.white,
    boxShadow: "0 2px 12px rgba(4,30,66,0.10)",
    cursor: "pointer",
    transition: "transform 0.2s",
    width: "100%",
    border: `1px solid ${colors.border}`,
    borderTop: `4px solid ${colors.red}`,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    paddingTop: "66%",
    background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyDark} 100%)`,
    overflow: "hidden",
  },
  heartButton: {
    position: "absolute",
    top: 12,
    right: 12,
    background: "rgba(255,255,255,0.85)",
    border: "none",
    borderRadius: "50%",
    width: 32,
    height: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    zIndex: 1,
  },
  badge: {
    position: "absolute",
    top: 12,
    left: 12,
    background: colors.red,
    color: colors.white,
    fontSize: 10,
    fontWeight: 800,
    padding: "5px 10px",
    borderRadius: 2,
    zIndex: 1,
    textTransform: "uppercase" as const,
    letterSpacing: 1,
  },
  imagePlaceholder: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    padding: "14px 14px 16px",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  title: {
    fontSize: 15,
    fontWeight: 900,
    color: colors.darkText,
    margin: 0,
    textTransform: "uppercase" as const,
    letterSpacing: 0.4,
  },
  rating: {
    fontSize: 14,
    color: colors.darkText,
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  subtitle: {
    fontSize: 13,
    color: colors.grayText,
    margin: "2px 0",
  },
  price: {
    fontSize: 15,
    color: colors.darkText,
    marginTop: 6,
  },
  priceAmount: {
    fontWeight: 700,
  },
};

interface PropertyCardProps {
  title?: string;
  location?: string;
  distance?: string;
  dates?: string;
  price?: number;
  rating?: number;
  badge?: string;
}

export function PropertyCard({
  title = "Cozy Cabin in Reykjavik",
  location = "Reykjavik, Iceland",
  distance = "1,200 kilometers away",
  dates = "Jun 12-17",
  price = 185,
  rating = 4.92,
  badge = "Guest favorite",
}: PropertyCardProps) {
  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        {badge && <span style={styles.badge}>{badge}</span>}
        <button style={styles.heartButton}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={colors.red} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
        <div style={styles.imagePlaceholder}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
        </div>
      </div>
      <div style={styles.content}>
        <div style={styles.row}>
          <div>
            <p style={styles.title}>{title}</p>
            <p style={styles.subtitle}>{location}</p>
          </div>
          <span style={styles.rating}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill={colors.red}>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {rating}
          </span>
        </div>
        <p style={styles.subtitle}>{distance}</p>
        <p style={styles.subtitle}>{dates}</p>
        <p style={styles.price}>
          <span style={styles.priceAmount}>${price}</span> night
        </p>
      </div>
    </div>
  );
}

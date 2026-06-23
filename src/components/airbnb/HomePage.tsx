import type { CSSProperties } from "react";
import { NavBar } from "./NavBar";
import { SearchBar } from "./SearchBar";
import { CategoryBar } from "./CategoryBar";
import { PropertyCard } from "./PropertyCard";

const colors = {
  navy: "#00205B",
  navyDark: "#001138",
  red: "#00843D",
  white: "#FFFFFF",
  lightBg: "#F4F4F2",
};

const styles: Record<string, CSSProperties> = {
  page: {
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    background: colors.lightBg,
    minHeight: "100vh",
  },
  heroSection: {
    background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyDark} 60%, ${colors.navy} 100%)`,
    padding: "60px 40px 64px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 18,
    position: "relative",
    overflow: "hidden",
    borderBottom: `4px solid ${colors.red}`,
  },
  heroOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.08,
    background: `repeating-linear-gradient(
      90deg,
      transparent 0px,
      transparent 140px,
      ${colors.white} 140px,
      ${colors.white} 220px,
      transparent 220px,
      transparent 240px
    ),
    repeating-linear-gradient(
      0deg,
      transparent 0px,
      transparent 80px,
      ${colors.white} 80px,
      ${colors.white} 120px,
      transparent 120px,
      transparent 140px
    )`,
  },
  heroEyebrow: {
    fontSize: 11,
    fontWeight: 800,
    color: colors.red,
    textAlign: "center" as const,
    margin: 0,
    zIndex: 1,
    textTransform: "uppercase" as const,
    letterSpacing: 2.5,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: 900,
    color: colors.white,
    textAlign: "center" as const,
    margin: 0,
    zIndex: 1,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
    lineHeight: 1.05,
  },
  heroBar: {
    width: 56,
    height: 4,
    background: colors.red,
    zIndex: 1,
  },
  heroSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.85)",
    textAlign: "center" as const,
    margin: 0,
    zIndex: 1,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 24,
    padding: "24px 40px 40px",
  },
  mapButton: {
    position: "fixed" as const,
    bottom: 24,
    left: "50%",
    transform: "translateX(-50%)",
    background: colors.red,
    color: colors.white,
    border: "none",
    borderRadius: 4,
    padding: "14px 24px",
    fontSize: 12,
    fontWeight: 800,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 8,
    boxShadow: "0 4px 16px rgba(4,30,66,0.3)",
    zIndex: 10,
    textTransform: "uppercase" as const,
    letterSpacing: 1.2,
  },
};

const properties = [
  { title: "Northern Lights Cabin", location: "Akureyri, Iceland", distance: "300 km away", dates: "Jun 1-6", price: 245, rating: 4.97, badge: "Guest favorite" },
  { title: "Geothermal Retreat", location: "Blue Lagoon, Iceland", distance: "45 km away", dates: "Jun 8-13", price: 320, rating: 4.89, badge: "Superhost" },
  { title: "Fjord View Cottage", location: "Isafjordur, Iceland", distance: "450 km away", dates: "Jun 15-20", price: 178, rating: 4.94, badge: "" },
  { title: "Volcanic Glass House", location: "Vik, Iceland", distance: "180 km away", dates: "Jul 1-6", price: 415, rating: 4.98, badge: "Guest favorite" },
  { title: "Glacier Basecamp", location: "Hofn, Iceland", distance: "460 km away", dates: "Jul 3-8", price: 195, rating: 4.85, badge: "" },
  { title: "Reykjavik Loft", location: "Reykjavik, Iceland", distance: "City center", dates: "Jun 20-25", price: 155, rating: 4.91, badge: "Superhost" },
  { title: "Highland Hideaway", location: "Landmannalaugar", distance: "200 km away", dates: "Jul 10-15", price: 280, rating: 4.96, badge: "Guest favorite" },
  { title: "Seaside Studio", location: "Husavik, Iceland", distance: "480 km away", dates: "Jul 5-10", price: 132, rating: 4.88, badge: "" },
];

export function HomePage() {
  return (
    <div style={styles.page}>
      <NavBar />
      <div style={styles.heroSection}>
        <div style={styles.heroOverlay} />
        <p style={styles.heroEyebrow}>Official IceStay Listings</p>
        <h1 style={styles.heroTitle}>Find Your Perfect Icelandic Stay</h1>
        <div style={styles.heroBar} />
        <p style={styles.heroSubtitle}>From volcanic landscapes to cozy fjord cabins</p>
        <SearchBar />
      </div>
      <CategoryBar />
      <div style={styles.grid}>
        {properties.map((p) => (
          <PropertyCard key={p.title} {...p} />
        ))}
      </div>
      <button style={styles.mapButton}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
          <path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z" />
        </svg>
        Show map
      </button>
    </div>
  );
}

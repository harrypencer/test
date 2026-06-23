import type { CSSProperties } from "react";
import { NavBar } from "./NavBar";

const colors = {
  navy: "#00205B",
  navyDark: "#001138",
  red: "#00843D",
  redDark: "#005C2C",
  white: "#FFFFFF",
  lightBg: "#F4F4F2",
  grayText: "#6B7280",
  darkText: "#00205B",
  border: "#E5E7EB",
};

const styles: Record<string, CSSProperties> = {
  page: {
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    background: colors.lightBg,
    minHeight: "100vh",
  },
  container: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "24px 40px",
  },
  titleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 900,
    color: colors.darkText,
    margin: 0,
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  actions: {
    display: "flex",
    gap: 16,
  },
  actionBtn: {
    background: "none",
    border: "none",
    fontSize: 12,
    fontWeight: 800,
    color: colors.red,
    cursor: "pointer",
    textDecoration: "underline",
    display: "flex",
    alignItems: "center",
    gap: 4,
    textTransform: "uppercase" as const,
    letterSpacing: 1,
  },
  meta: {
    fontSize: 14,
    color: colors.grayText,
    marginBottom: 20,
  },
  gallery: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr",
    gridTemplateRows: "200px 200px",
    gap: 8,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 32,
  },
  mainImage: {
    gridRow: "1 / 3",
    background: `linear-gradient(135deg, ${colors.navy} 0%, ${colors.navyDark} 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  subImage: {
    background: `linear-gradient(135deg, ${colors.navy}CC 0%, ${colors.navyDark}AA 100%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    display: "grid",
    gridTemplateColumns: "1fr 380px",
    gap: 48,
  },
  left: {},
  hostRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 24,
    borderBottom: `1px solid ${colors.lightBg}`,
    marginBottom: 24,
  },
  hostInfo: {},
  hostTitle: {
    fontSize: 22,
    fontWeight: 900,
    color: colors.darkText,
    margin: 0,
    textTransform: "uppercase" as const,
    letterSpacing: 0.4,
  },
  hostSub: {
    fontSize: 14,
    color: colors.grayText,
    marginTop: 4,
  },
  hostAvatar: {
    width: 56,
    height: 56,
    borderRadius: "50%",
    background: colors.red,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: colors.white,
    fontSize: 20,
    fontWeight: 800,
  },
  features: {
    display: "flex",
    flexDirection: "column",
    gap: 20,
    paddingBottom: 24,
    borderBottom: `1px solid ${colors.lightBg}`,
    marginBottom: 24,
  },
  feature: {
    display: "flex",
    gap: 16,
    alignItems: "flex-start",
  },
  featureIcon: {
    width: 32,
    height: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  featureText: {},
  featureTitle: {
    fontSize: 15,
    fontWeight: 600,
    color: colors.darkText,
    margin: 0,
  },
  featureSub: {
    fontSize: 13,
    color: colors.grayText,
    marginTop: 2,
  },
  description: {
    fontSize: 15,
    lineHeight: 1.6,
    color: colors.grayText,
    paddingBottom: 24,
    borderBottom: `1px solid ${colors.lightBg}`,
  },
  bookingCard: {
    border: `1px solid ${colors.border}`,
    borderTop: `4px solid ${colors.red}`,
    borderRadius: 4,
    padding: 24,
    background: colors.white,
    boxShadow: "0 4px 24px rgba(4,30,66,0.18)",
    position: "sticky" as const,
    top: 24,
    height: "fit-content",
  },
  priceRow: {
    display: "flex",
    alignItems: "baseline",
    gap: 6,
    marginBottom: 20,
  },
  bigPrice: {
    fontSize: 28,
    fontWeight: 900,
    color: colors.darkText,
    letterSpacing: -0.5,
  },
  perNight: {
    fontSize: 15,
    color: colors.grayText,
  },
  dateGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    border: `1px solid ${colors.border}`,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 12,
  },
  dateField: {
    padding: "10px 12px",
    borderRight: `1px solid ${colors.border}`,
  },
  dateFieldLast: {
    padding: "10px 12px",
  },
  guestField: {
    padding: "10px 12px",
    borderTop: `1px solid ${colors.border}`,
    gridColumn: "1 / 3",
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: 800,
    color: colors.red,
    textTransform: "uppercase" as const,
    letterSpacing: 1.2,
  },
  fieldValue: {
    fontSize: 14,
    color: colors.darkText,
    marginTop: 2,
  },
  reserveButton: {
    width: "100%",
    padding: "16px",
    background: colors.red,
    color: colors.white,
    border: "none",
    borderRadius: 4,
    fontSize: 14,
    fontWeight: 900,
    cursor: "pointer",
    marginTop: 4,
    textTransform: "uppercase" as const,
    letterSpacing: 1.5,
  },
  chargeNote: {
    textAlign: "center" as const,
    fontSize: 13,
    color: colors.grayText,
    marginTop: 12,
  },
  breakdown: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginTop: 20,
    paddingTop: 20,
    borderTop: `1px solid ${colors.lightBg}`,
  },
  breakdownRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    color: colors.grayText,
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 16,
    fontWeight: 900,
    color: colors.darkText,
    paddingTop: 16,
    borderTop: `1px solid ${colors.border}`,
    marginTop: 10,
    textTransform: "uppercase" as const,
    letterSpacing: 0.4,
  },
};

export function PropertyDetail() {
  return (
    <div style={styles.page}>
      <NavBar />
      <div style={styles.container}>
        <div style={styles.titleRow}>
          <h1 style={styles.title}>Northern Lights Cabin</h1>
          <div style={styles.actions}>
            <button style={styles.actionBtn}>Share</button>
            <button style={styles.actionBtn}>Save</button>
          </div>
        </div>
        <div style={styles.meta}>
          <strong>4.97</strong> (128 reviews) - Superhost - Akureyri, Iceland
        </div>

        <div style={styles.gallery}>
          <div style={styles.mainImage}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div style={styles.subImage}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)"><rect x="3" y="3" width="18" height="18" rx="2" /></svg>
          </div>
          <div style={styles.subImage}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)"><rect x="3" y="3" width="18" height="18" rx="2" /></svg>
          </div>
          <div style={styles.subImage}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)"><rect x="3" y="3" width="18" height="18" rx="2" /></svg>
          </div>
          <div style={styles.subImage}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)"><rect x="3" y="3" width="18" height="18" rx="2" /></svg>
          </div>
        </div>

        <div style={styles.body}>
          <div style={styles.left}>
            <div style={styles.hostRow}>
              <div style={styles.hostInfo}>
                <h2 style={styles.hostTitle}>Entire cabin hosted by Sigurdur</h2>
                <p style={styles.hostSub}>4 guests - 2 bedrooms - 2 beds - 1 bath</p>
              </div>
              <div style={styles.hostAvatar}>S</div>
            </div>

            <div style={styles.features}>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.navy} strokeWidth="2">
                    <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
                  </svg>
                </div>
                <div style={styles.featureText}>
                  <p style={styles.featureTitle}>Guest favorite</p>
                  <p style={styles.featureSub}>One of the most loved homes on IceStay</p>
                </div>
              </div>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.navy} strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <div style={styles.featureText}>
                  <p style={styles.featureTitle}>Superhost</p>
                  <p style={styles.featureSub}>Sigurdur is a Superhost with 5 years of hosting</p>
                </div>
              </div>
              <div style={styles.feature}>
                <div style={styles.featureIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={colors.navy} strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                <div style={styles.featureText}>
                  <p style={styles.featureTitle}>Free cancellation for 48 hours</p>
                  <p style={styles.featureSub}>Get a full refund if you change your mind</p>
                </div>
              </div>
            </div>

            <p style={styles.description}>
              Escape to the magical Icelandic countryside in this beautifully crafted cabin. Perfectly positioned for
              northern lights viewing in winter and midnight sun experiences in summer. The cabin features floor-to-ceiling
              windows, a private hot tub with mountain views, and a fully equipped kitchen with local provisions. Located
              just 15 minutes from Akureyri, you will have easy access to whale watching, hiking trails, and the famous
              Diamond Circle route.
            </p>
          </div>

          <div>
            <div style={styles.bookingCard}>
              <div style={styles.priceRow}>
                <span style={styles.bigPrice}>$245</span>
                <span style={styles.perNight}>night</span>
              </div>
              <div style={styles.dateGrid}>
                <div style={styles.dateField}>
                  <div style={styles.fieldLabel}>Check-in</div>
                  <div style={styles.fieldValue}>Jun 1, 2026</div>
                </div>
                <div style={styles.dateFieldLast}>
                  <div style={styles.fieldLabel}>Checkout</div>
                  <div style={styles.fieldValue}>Jun 6, 2026</div>
                </div>
                <div style={styles.guestField}>
                  <div style={styles.fieldLabel}>Guests</div>
                  <div style={styles.fieldValue}>2 guests</div>
                </div>
              </div>
              <button style={styles.reserveButton}>Reserve</button>
              <p style={styles.chargeNote}>You won't be charged yet</p>
              <div style={styles.breakdown}>
                <div style={styles.breakdownRow}>
                  <span>$245 x 5 nights</span>
                  <span>$1,225</span>
                </div>
                <div style={styles.breakdownRow}>
                  <span>Cleaning fee</span>
                  <span>$85</span>
                </div>
                <div style={styles.breakdownRow}>
                  <span>Service fee</span>
                  <span>$184</span>
                </div>
                <div style={styles.totalRow}>
                  <span>Total</span>
                  <span>$1,494</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

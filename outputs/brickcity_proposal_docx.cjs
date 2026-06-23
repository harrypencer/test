/**
 * Brick City Night Forces Project Proposal — DOCX
 */

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat
} = require(path.join(__dirname, "node_modules", "docx"));

const OUTPUT = path.join(__dirname, "Brick City Night Forces Project Proposal.docx");

const DARK = "1E293B";
const ACCENT = "2563EB";
const MID = "444444";
const LIGHT = "999999";
const BG = "F8FAFC";

const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" };
const thinBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };
const cellPad = { top: 80, bottom: 80, left: 120, right: 120 };

function body(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 200, line: 276 },
    ...opts,
    children: [new TextRun({ text, font: "Arial", size: 20, color: MID })],
  });
}

function milestone(text) {
  return new Paragraph({
    spacing: { before: 100, after: 240, line: 276 },
    children: [new TextRun({ text, font: "Arial", size: 20, color: DARK, bold: true, italics: true })],
  });
}

function heading(text) {
  return new Paragraph({
    spacing: { before: 360, after: 200 },
    children: [new TextRun({ text, font: "Arial", size: 28, bold: true, color: DARK })],
  });
}

function note(text) {
  return new Paragraph({
    spacing: { after: 200 },
    children: [new TextRun({ text, font: "Arial", size: 18, color: LIGHT, italics: true })],
  });
}

function headerCell(text, width) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: thinBorders,
    shading: { fill: "F1F5F9", type: ShadingType.CLEAR },
    margins: cellPad,
    children: [new Paragraph({ children: [new TextRun({ text, font: "Arial", size: 20, bold: true, color: DARK })] })],
  });
}

function bodyCell(text, width, opts = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: thinBorders,
    margins: cellPad,
    children: [new Paragraph({ children: [new TextRun({ text, font: "Arial", size: 20, color: MID, ...opts })] })],
  });
}

function buildSummaryTable() {
  const colW = 3120;
  function summaryHeaderCell(text) {
    return new TableCell({
      width: { size: colW, type: WidthType.DXA },
      borders: thinBorders,
      shading: { fill: DARK, type: ShadingType.CLEAR },
      margins: cellPad,
      children: [new Paragraph({ children: [new TextRun({ text, font: "Arial", size: 18, bold: true, color: "FFFFFF" })] })],
    });
  }
  function summaryCell(label, value) {
    return new TableCell({
      width: { size: colW, type: WidthType.DXA },
      borders: thinBorders,
      shading: { fill: BG, type: ShadingType.CLEAR },
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      children: [
        new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: label, font: "Arial", size: 16, color: LIGHT })] }),
        new Paragraph({ children: [new TextRun({ text: value, font: "Arial", size: 22, bold: true, color: DARK })] }),
      ],
    });
  }
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [colW, colW, colW],
    rows: [
      new TableRow({ children: [summaryHeaderCell("TIMELINE"), summaryHeaderCell("INVESTMENT"), summaryHeaderCell("RESOURCES")] }),
      new TableRow({ children: [
        summaryCell("MVP Ready", "Week 4 (~Day 30)"),
        summaryCell("Total Cost", "$13,500"),
        summaryCell("Senior Dev + Designer", "AI-enabled, full-time"),
      ]}),
      new TableRow({ children: [
        summaryCell("Production Grade", "Week 12 (~Day 90)"),
        summaryCell("Monthly Rate", "$4,500/mo"),
        summaryCell("Senior PM + Manual QA", "Included throughout"),
      ]}),
      new TableRow({ children: [
        summaryCell("Total Duration", "3 months"),
        summaryCell("Engagement", "60-day notice"),
        summaryCell("Feature Velocity", "1 to 3 prod features/day"),
      ]}),
    ],
  });
}

function buildInvestmentTable() {
  const cW = [3600, 1600, 2000, 1600];
  return new Table({
    width: { size: 8800, type: WidthType.DXA },
    columnWidths: cW,
    rows: [
      new TableRow({ children: [headerCell("Resource", cW[0]), headerCell("Monthly Rate", cW[1]), headerCell("Duration", cW[2]), headerCell("Total", cW[3])] }),
      new TableRow({ children: [bodyCell("Agent+ Pod (Dev, Designer, PM, QA)", cW[0]), bodyCell("$4,500/mo", cW[1]), bodyCell("3 months", cW[2]), bodyCell("$13,500", cW[3])] }),
      new TableRow({
        children: [
          bodyCell("", cW[0]),
          bodyCell("", cW[1]),
          new TableCell({
            width: { size: cW[2], type: WidthType.DXA },
            borders: thinBorders,
            margins: cellPad,
            children: [new Paragraph({ children: [new TextRun({ text: "Total", font: "Arial", size: 20, bold: true, color: DARK })] })],
          }),
          new TableCell({
            width: { size: cW[3], type: WidthType.DXA },
            borders: thinBorders,
            margins: cellPad,
            children: [new Paragraph({ children: [new TextRun({ text: "$13,500", font: "Arial", size: 20, bold: true, color: DARK })] })],
          }),
        ],
      }),
    ],
  });
}

function bulletItem(boldText, normalText) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 120 },
    children: [
      new TextRun({ text: boldText, font: "Arial", size: 20, color: MID, bold: true }),
      new TextRun({ text: normalText, font: "Arial", size: 20, color: MID }),
    ],
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 100 },
    children: [new TextRun({ text, font: "Arial", size: 20, color: MID })],
  });
}

const doc = new Document({
  styles: { default: { document: { run: { font: "Arial", size: 20, color: MID } } } },
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{
        level: 0,
        format: LevelFormat.BULLET,
        text: "•",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } },
      }],
    }],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1080, bottom: 1080, left: 1440, right: 1440 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "Brick City Night Forces: Project Proposal", font: "Arial", size: 16, color: LIGHT })],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Page ", font: "Arial", size: 16, color: LIGHT }),
            new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 16, color: LIGHT }),
          ],
        })],
      }),
    },
    children: [
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "Brick City Night Forces: Project Proposal", font: "Arial", size: 40, bold: true, color: DARK })],
      }),
      new Paragraph({
        spacing: { after: 300 },
        children: [new TextRun({ text: "Prepared for Johnny Edwards, Brick City Night Forces LLC", font: "Arial", size: 20, color: LIGHT })],
      }),

      buildSummaryTable(),
      note("Resource allocation is variable and we are flexible with your requests. Team composition can be adjusted based on project needs."),

      heading("Overview"),
      body("Brick City Night Forces is building a mobile-first weather operations app for storm chasing teams and sideline event safety crews. The product gives field operators live GPS visibility on their vehicles (Alpha and Bravo), one-tap incident reporting (Funnel, Wall Cloud, Hail Size), NWS warnings and radar overlays, offline-capable maps, and a branded text-to-speech alert system tuned to Brick City's identity."),
      body("Two distinct modes are planned: a Chase Mode for storm operations and a Stadium Mode for sideline weather alerts at outdoor sporting events. The same core platform serves both, with a persona switch in settings that adjusts the voice tone, alert language, and data emphasis for each context."),
      body("Tempo proposes a dedicated Agent+ pod (senior developer, senior designer, PM, and dedicated Manual QA), fully AI-enabled, shipping 1 to 3 production-grade features per day. Total engagement is 3 months at $4,500/mo flat, all-inclusive, with the MVP wedge ready by end of Month 1 and production-grade build by end of Month 3."),

      heading("Your PM"),
      body("You'll be paired with one of our senior PMs, who will own day-to-day coordination, sprint planning, QA acceptance, and weekly status updates. The PM works as a single point of contact across the dev, design, and QA team, so you only need one Slack channel and one weekly call to stay aligned."),

      heading("The Team"),
      body("We're an AI-enabled development shop. Our developers use Claude Code to accelerate implementation and our designers use Tempo for faster design iteration. This means we ship more with a lean team than a traditional agency."),
      body("Your pod is one senior full-stack developer, one senior product designer, one senior PM, and one dedicated Manual QA. All four are AI-enabled and target 1 to 3 production-grade features shipped per working day during active sprints. Designs are reviewed before implementation, code is reviewed before merge, and QA tests every feature on-device before sign-off."),
      body("The engagement runs month-to-month with a 60-day termination notice. Resource composition can flex based on which phase we're in (e.g. designer-heavy early, QA-heavy near production hardening), and you have full visibility into where the team's time is going at any point."),

      heading("The Investment"),
      buildInvestmentTable(),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
      note("Resource allocation is variable and we are flexible with your requests. Team composition can be adjusted based on project needs."),
      note("Third-party costs (ElevenLabs voice credits, Mapbox/Google Maps usage, Supabase/Firebase, App Store and Google Play developer accounts) are billed directly to Brick City Night Forces LLC and not included in the monthly Tempo rate. Estimated combined third-party costs run $50 to $200/month at MVP scale."),

      heading("Tech Stack"),
      body("Mobile: React Native for a shared iOS and Android codebase, with native modules where needed for GPS and background location accuracy. Backend: Supabase as the primary backend (Postgres, auth, realtime subscriptions for live vehicle positions) with Firebase available as a secondary option for specific real-time sync workloads if performance demands it. Mapping: Mapbox or Google Maps for the map view and radar overlay layer. Weather data: NWS API for warning polygons and forecast feeds. Voice: native system TTS for offline mission-critical alerts, ElevenLabs for online branded Leopard voice persona. Distribution: TestFlight (iOS), Google Play internal testing tracks, and eventual public release to the App Store and Google Play."),

      new Paragraph({ children: [new PageBreak()] }),

      heading("Phase 1: MVP Wedge (Weeks 1 to 4)"),
      body("Phase 1 delivers a field-ready Brick City branded mobile app that the team can use during active weather. Focus is on getting the operational core working end-to-end on iOS and Android so the team isn't blocked waiting for the full feature set."),
      bullet("Live GPS tracking of Alpha and Bravo vehicles on a shared map view"),
      bullet("Leopard-branded vehicle pins, team logos, and call-sign labels on the map"),
      bullet("One-tap field reporting buttons (Funnel Observed, Wall Cloud, Hail Size, Custom)"),
      bullet("Internal database storing all reports with timestamp, location, vehicle, and report type"),
      bullet("NWS API integration for live watch and warning polygons"),
      bullet("Radar overlay on the main map (high-resolution feed when online)"),
      bullet("Brick City visual identity throughout: color palette, leopard mascot, brand voice"),
      bullet("iOS and Android builds via React Native, deployable to TestFlight and internal distribution"),
      milestone("By end of Week 4: MVP wedge running on your phone, field-ready for storm operations."),

      heading("Phase 2: Voice + Modes (Weeks 5 to 8)"),
      body("Phase 2 layers in the resilience and brand voice features that turn the MVP into the Brick City product. The leopard persona, dual-mode toggle, offline reliability, and the analytics and sharing surfaces all land in this window."),
      bullet("Offline cache of map tiles for Malvern and surrounding Arkansas counties"),
      bullet("Low-bandwidth radar fallback that switches to text updates when high-speed data drops"),
      bullet("Native system text-to-speech for mission-critical offline alerts"),
      bullet("Custom Leopard voice persona via ElevenLabs for online branded alerts"),
      bullet("1-second audio signature (radio chirp + low-frequency growl) before every alert"),
      bullet("Chase Mode persona: urgent, data-heavy alerts for storm operations"),
      bullet("Stadium Mode persona: clear, broadcast-style alerts for sideline safety use"),
      bullet("Persona toggle in settings to switch the app's identity between Alpha, Bravo, and Stadium"),
      bullet("playLeopardAlert() wrapper that ties sound effect, voice, and event logging together"),
      bullet("Historical analytics dashboard: aggregated reporting and weather pattern analysis across chases"),
      bullet("Public sharing features: social media exports, shareable map pins, and live event broadcast pages"),
      milestone("By end of Week 8: voice, dual-mode, analytics, and sharing features live. App feels and sounds like Brick City."),

      heading("Phase 3: Production Scale + Stadium Rollout (Weeks 9 to 12)"),
      body("Phase 3 hardens the app for real production use, opens up the App Store and Google Play paths, ships the Stadium Mode B2B rollout in full (sales materials, contracting, onboarding for athletic departments and event operators), and brings the hardware integrations online."),
      bullet("Production hardening: error monitoring, crash reporting, performance profiling"),
      bullet("Load testing for the report database and live location sync layer"),
      bullet("App Store and Google Play submission, including review prep and asset packs"),
      bullet("Multi-team support: scoped data per organization, ready for Stadium Mode B2B onboarding"),
      bullet("Admin dashboard for team management, vehicle assignment, and historical report review"),
      bullet("User onboarding flow tuned for both Chase Mode and Stadium Mode buyers"),
      bullet("Stadium Mode B2B rollout: sales materials, contracting templates, onboarding flow for school athletic departments and event operators"),
      bullet("Hardware integrations: dashcam sync, external weather station feeds, Garmin/Iridium satellite comms for true offline operation"),
      bullet("Documentation and handover materials for ongoing operations"),
      milestone("By end of Week 12: production-grade app live on the App Store and Google Play, Stadium Mode B2B ready to sell, hardware integrations online."),

      heading("Proposed MVP Date"),
      body("The MVP wedge ships by end of Week 4 from kickoff (approximately Day 30). At that point you'll have a functional, Brick City branded mobile app with live GPS tracking of Alpha and Bravo, one-tap field reporting, NWS warnings, and radar overlay running end-to-end on iOS and Android. Phase 2 and Phase 3 follow on the same monthly cadence, with production-grade release by end of Week 12."),

      heading("Items to Flag"),
      body("NWS API rate limits: the National Weather Service API has usage limits that may need caching or batching at scale. Not a blocker at Phase 1 volumes, but something we'll architect around early so it doesn't bite during heavy weather events."),
      body("Background location accuracy: reliable GPS tracking while the app is backgrounded and the phone is in a vehicle requires careful battery and OS-permission handling. We'll build a permissions onboarding flow in Phase 1 to make sure the team has the right settings from day one."),
      body("Hardware partnerships: dashcam, weather station, and satellite comms integrations are full scope in Phase 3, but we'll need vendor confirmations (Garmin, Iridium, your existing dashcam provider) lined up by end of Phase 2 to keep the timeline on track."),

      heading("Next Steps"),
      body("1. Sign the contract and complete onboarding (1 to 2 business days)."),
      body("2. Kickoff call with the full pod to align on Phase 1 scope, brand assets, and access to your existing leopard mascot, color palette, and call-sign conventions."),
      body("3. Week 1 sprint planning, with the first internal demo at end of Week 1 and ongoing weekly demos thereafter."),
      body("4. End of Week 4: MVP wedge delivered to your phone, ready for use in the field."),
      body("Looking forward to building this with you."),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUTPUT, buffer);
  console.log("DOCX created:", OUTPUT);
});

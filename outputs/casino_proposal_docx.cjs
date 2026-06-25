/**
 * Casino Floor Navigator Project Proposal — DOCX
 */

const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat
} = require(path.join(__dirname, "node_modules", "docx"));

const OUTPUT = path.join(__dirname, "Casino Floor Navigator Project Proposal.docx");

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
        summaryCell("MVP Ready", "Week 8 (~Day 60)"),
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
        summaryCell("Engagement", "Month-to-month"),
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
          children: [new TextRun({ text: "Casino Floor Navigator: Project Proposal", font: "Arial", size: 16, color: LIGHT })],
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
        children: [new TextRun({ text: "Casino Floor Navigator: Project Proposal", font: "Arial", size: 40, bold: true, color: DARK })],
      }),
      new Paragraph({
        spacing: { after: 300 },
        children: [new TextRun({ text: "Prepared for Don Marso", font: "Arial", size: 20, color: LIGHT })],
      }),

      buildSummaryTable(),
      note("Resource allocation is variable and we are flexible with your requests. Team composition can be adjusted based on project needs."),

      heading("Overview"),
      body("Casino Floor Navigator is a B2B SaaS mobile app sold to casino operators and given to patrons as a retention and experience tool. The product lets visitors quickly find their way to amenities, food, high-stakes areas, and specific machines on the casino floor through an interactive interior map and universal search. It removes a real pain point for regulars: when slot machines get moved or replaced, the app keeps them oriented and shows new and old machine number mappings."),
      body("The beachhead is a casino in Madison, Wisconsin where Don has direct relationships with management. That access is the wedge: it unlocks the floor plan data, machine inventory, and operator buy-in required to make the first version real. Once proven there, the app is positioned for multi-casino rollout, where each new casino requires similar operator-side approval and data integration."),
      body("Tempo proposes a dedicated Agent+ pod (senior developer, senior designer, PM, and dedicated Manual QA), fully AI-enabled, shipping 1 to 3 production-grade features per day. Total engagement is 3 months at $4,500/mo flat, all-inclusive, with the patron-facing MVP ready by end of Month 2 and a production-grade build (patron app + casino ops CMS) by end of Month 3."),

      heading("Your PM"),
      body("You'll be paired with one of our senior PMs, who will own day-to-day coordination, sprint planning, QA acceptance, and weekly status updates. The PM works as a single point of contact across the dev, design, and QA team, so you only need one Slack channel and one weekly call to stay aligned."),

      heading("The Team"),
      body("We're an AI-enabled development shop. Our developers use Claude Code to accelerate implementation and our designers use Tempo for faster design iteration. This means we ship more with a lean team than a traditional agency."),
      body("Your pod is one senior full-stack developer, one senior product designer, one senior PM, and one dedicated Manual QA. All four are AI-enabled and target 1 to 3 production-grade features shipped per working day during active sprints. Designs are reviewed before implementation, code is reviewed before merge, and QA tests every feature on-device before sign-off."),
      body("The engagement runs month-to-month. Resource composition can flex based on which phase we're in (designer and dev heavy through MVP, QA heavier near production hardening), and you have full visibility into where the team's time is going at any point."),

      heading("The Investment"),
      buildInvestmentTable(),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
      note("Resource allocation is variable and we are flexible with your requests. Team composition can be adjusted based on project needs."),
      note("Third-party costs (Mapbox usage, Supabase, App Store and Google Play developer accounts) are billed directly to your account and not included in the monthly Tempo rate. Estimated combined third-party costs run $50 to $150/month at MVP scale."),

      heading("Tech Stack"),
      body("Mobile: React Native for a shared iOS and Android codebase, with native modules where needed for performant indoor routing. Backend: Supabase as the primary backend (Postgres, auth, realtime subscriptions for live map updates so machine moves reflect instantly). Mapping: Mapbox for the indoor map rendering, custom styling, and routing layer, with the casino floor plan ingested as a custom tile source. Admin CMS: a Next.js web app shipped alongside the mobile app, hosted on Vercel, with shared authentication and data model via Supabase. Distribution: TestFlight (iOS) and Google Play internal testing through the MVP, then public release to the App Store and Google Play."),

      new Paragraph({ children: [new PageBreak()] }),

      heading("Phase 1: Patron MVP (Weeks 1 to 8)"),
      body("Phase 1 delivers the full patron-facing mobile app for the Madison casino, with every feature from Don's original spec built end-to-end. Focus is on shipping a functional, branded, in-patron-hands version by Week 8 so we can start gathering real-world feedback while later phases finish."),
      bullet("Indoor map base built on uploaded floor plan of the Madison casino, with custom Mapbox styling for the casino interior"),
      bullet("Restroom locator: every men's and women's restroom plotted, with one-tap routing"),
      bullet("Entrance and exit map: main entrance plus all exits, with closest-exit detection"),
      bullet("High-stakes area locator: dedicated map layer and routing for the high-stakes floor"),
      bullet("Machine-by-machine locator: every slot machine plotted by machine number"),
      bullet("Machine lifecycle handling: new machines auto-appear, replaced machines show old number to new number mapping so regulars don't get lost"),
      bullet("Food locator with cuisine type filter (Mexican, all-you-can-eat, burgers, etc) and quick search"),
      bullet("Universal search: one search bar across machines, food, amenities, with routing on selection"),
      bullet("Branded mobile app for iOS and Android, deployable via TestFlight and Google Play internal testing"),
      bullet("Backend data model in Supabase ready to accept casino-side data updates in Phase 2"),
      milestone("By end of Week 8: patron MVP live at the Madison casino, ready for real-world use."),

      heading("Phase 2: Casino-side Admin CMS (Weeks 6 to 10)"),
      body("Phase 2 ships the operator-side CMS that lets casino ops staff own and update everything that patrons see in the app. This is what makes the platform sustainable long-term, since machines, food, and amenities change constantly."),
      bullet("Web-based admin CMS for casino ops staff to manage everything in the app"),
      bullet("Bulk import of machine inventory (machine number, type, location coordinates)"),
      bullet("Drag-and-drop machine repositioning on the floor plan when machines get moved"),
      bullet("Machine replacement workflow: mark a machine as retired, link to its replacement, app shows the mapping to patrons automatically"),
      bullet("Food and amenity management: add, edit, archive food spots, cuisine tags, and amenity points"),
      bullet("Multi-user access with role-based permissions (admin, editor, viewer) for the casino ops team"),
      bullet("Basic usage analytics: most-searched machines, top routes, peak usage windows, patron engagement"),
      bullet("Live preview of patron app changes before publishing"),
      milestone("By end of Week 10: casino ops team can fully self-serve content updates without engineering involvement."),

      heading("Phase 3: Production Hardening + Multi-Casino Prep (Weeks 9 to 12)"),
      body("Phase 3 hardens the platform for real production use, gets it into the App Store and Google Play, and lays the architectural groundwork for the second and third casino rollouts."),
      bullet("Production hardening: error monitoring, crash reporting, performance profiling for both patron app and CMS"),
      bullet("Load testing for search, routing, and the live map sync layer"),
      bullet("App Store and Google Play submission, including review prep and asset packs"),
      bullet("Multi-tenant architecture: scoped data per casino, ready for second and third casino onboarding without re-architecting"),
      bullet("Casino onboarding playbook: floor plan ingestion process, machine data import flow, training docs for casino ops staff"),
      bullet("Documentation and handover materials for ongoing operations"),
      milestone("By end of Week 12: production-grade platform live on the App Store and Google Play, ready for casino #2 and #3 onboarding."),

      heading("Proposed MVP Date"),
      body("The patron MVP ships by end of Week 8 from kickoff (approximately Day 60). At that point you'll have a functional, branded mobile app with the full Madison casino floor mapped, all amenities and machines plotted, universal search, and routing running end-to-end on iOS and Android. Phase 2 and Phase 3 follow on the same cadence, with the operator CMS live by Week 10 and the production-grade release by end of Week 12."),

      heading("Deferred Items (Post Pilot)"),
      bulletItem("Real-time gambling data: ", "live machine status (in use, jackpot hit, payout rates) is deferred because it requires direct integration with the casino's slot management system, which is a separate scoping conversation per casino vendor."),
      bulletItem("Loyalty / players club integration: ", "linking the app to the casino's existing loyalty program is high value but requires per-casino API work and brand approval. Better scoped post-MVP once one casino is live."),
      bulletItem("In-app payments and ordering: ", "ordering food, drinks, or chips from the map is an obvious extension but adds payments compliance, point-of-sale integrations, and operational training. Deferred to keep MVP focused."),

      heading("Items to Flag"),
      body("Casino data access and permissions: the single largest risk is operator-side approval to use the casino's floor plan and machine inventory data. Your relationships in Madison are the unlock here. We'll need a signed go-ahead from casino management before Phase 1 sprint start, ideally with a named point of contact on their side."),
      body("Floor plan acquisition: usable floor plans need to be in CAD, PDF, or high-resolution image format. If the casino only has paper or low-quality versions, we'll need an extra few days at the start of Phase 1 to digitize them. Worth confirming format with the casino as soon as possible."),
      body("Machine inventory data: Phase 1 assumes we can get a starting machine inventory (number, location, type) as a CSV or spreadsheet from the casino ops team. If that doesn't exist, the casino will need to do a manual floor walk to build it, which is feasible but adds time on their side."),
      body("Regulatory considerations: gambling-adjacent apps can have App Store and Google Play review friction. Because this app doesn't facilitate gambling itself (purely wayfinding and amenity discovery), we expect smooth review, but we'll prepare review notes proactively in case the stores ask questions."),

      heading("Next Steps"),
      body("1. Sign the contract and complete onboarding (1 to 2 business days)."),
      body("2. Confirm casino-side go-ahead with the Madison operator, including floor plan format and machine inventory availability."),
      body("3. Kickoff call with the full pod to align on Phase 1 scope, brand direction for the patron app, and casino ops contact for ongoing data questions."),
      body("4. Week 1 sprint planning, with the first internal demo at end of Week 1 and ongoing weekly demos thereafter."),
      body("5. End of Week 8: patron MVP delivered, ready for live use at the Madison casino."),
      body("Looking forward to building this with you."),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUTPUT, buffer);
  console.log("DOCX created:", OUTPUT);
});

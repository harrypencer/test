const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat
} = require("docx");

const OUTPUT = "/Users/harrypencer/Desktop/TEST/outputs/Symmetry Unified Client Portal Proposal.docx";
const DARK = "1E293B";
const MID = "444444";
const LIGHT = "999999";
const BG = "F8FAFC";

const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" };
const thinBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };
const cellPad = { top: 80, bottom: 80, left: 120, right: 120 };

const body = (t) => new Paragraph({ spacing: { after: 200, line: 276 }, children: [new TextRun({ text: t, font: "Arial", size: 20, color: MID })] });
const milestone = (t) => new Paragraph({ spacing: { before: 100, after: 240 }, children: [new TextRun({ text: t, font: "Arial", size: 20, color: DARK, bold: true, italics: true })] });
const heading = (t) => new Paragraph({ spacing: { before: 360, after: 200 }, children: [new TextRun({ text: t, font: "Arial", size: 28, bold: true, color: DARK })] });
const note = (t) => new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: t, font: "Arial", size: 18, color: LIGHT, italics: true })] });
const bullet = (t) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 100 }, children: [new TextRun({ text: t, font: "Arial", size: 20, color: MID })] });
const bulletBold = (b, n) => new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 120 }, children: [
  new TextRun({ text: b, font: "Arial", size: 20, color: MID, bold: true }),
  new TextRun({ text: n, font: "Arial", size: 20, color: MID }),
]});
const headerCell = (text, w) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: thinBorders, shading: { fill: "F1F5F9", type: ShadingType.CLEAR }, margins: cellPad,
  children: [new Paragraph({ children: [new TextRun({ text, font: "Arial", size: 20, bold: true, color: DARK })] })] });
const bodyCell = (text, w, opts={}) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: thinBorders, margins: cellPad,
  children: [new Paragraph({ children: [new TextRun({ text, font: "Arial", size: 20, color: MID, ...opts })] })] });

function summaryTable() {
  const colW = 3120;
  const sH = (t) => new TableCell({ width: { size: colW, type: WidthType.DXA }, borders: thinBorders, shading: { fill: DARK, type: ShadingType.CLEAR }, margins: cellPad,
    children: [new Paragraph({ children: [new TextRun({ text: t, font: "Arial", size: 18, bold: true, color: "FFFFFF" })] })] });
  const sC = (l, v) => new TableCell({ width: { size: colW, type: WidthType.DXA }, borders: thinBorders, shading: { fill: BG, type: ShadingType.CLEAR }, margins: { top: 140, bottom: 140, left: 160, right: 160 },
    children: [
      new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: l, font: "Arial", size: 14, color: LIGHT })] }),
      new Paragraph({ children: [new TextRun({ text: v, font: "Arial", size: 20, bold: true, color: DARK })] }),
    ]});
  return new Table({
    width: { size: 9360, type: WidthType.DXA }, columnWidths: [colW, colW, colW],
    rows: [
      new TableRow({ children: [sH("TIMELINE"), sH("INVESTMENT"), sH("RESOURCES")] }),
      new TableRow({ children: [sC("MVP READY", "Week 5"), sC("TOTAL INVESTMENT", "$13,500"), sC("TEAM", "Dev / Design / PM / QA")] }),
      new TableRow({ children: [sC("PRODUCTION GRADE", "Week 14"), sC("MONTHLY RATE", "$4,500 / month"), sC("CADENCE", "1 to 3 features / day")] }),
      new TableRow({ children: [sC("TOTAL DURATION", "3 months + buffer"), sC("BUFFER", "2 weeks built in"), sC("CONTRACT", "3 month fixed term")] }),
    ],
  });
}

function investmentTable() {
  const cW = [3000, 1600, 2760, 2000];
  return new Table({
    width: { size: 9360, type: WidthType.DXA }, columnWidths: cW,
    rows: [
      new TableRow({ children: [headerCell("Billing Period", cW[0]), headerCell("Monthly Rate", cW[1]), headerCell("Scope Covered", cW[2]), headerCell("Cost", cW[3])] }),
      new TableRow({ children: [bodyCell("Month 1", cW[0]), bodyCell("$4,500", cW[1]), bodyCell("Phase 1: Portal MVP (W5)", cW[2]), bodyCell("$4,500", cW[3])] }),
      new TableRow({ children: [bodyCell("Month 2", cW[0]), bodyCell("$4,500", cW[1]), bodyCell("Phase 2: LMS Integration", cW[2]), bodyCell("$4,500", cW[3])] }),
      new TableRow({ children: [bodyCell("Month 3", cW[0]), bodyCell("$4,500", cW[1]), bodyCell("Phase 3 + 2 week Buffer", cW[2]), bodyCell("$4,500", cW[3])] }),
      new TableRow({ children: [bodyCell("Onboarding (5 to 7 days)", cW[0]), bodyCell("Included", cW[1]), bodyCell("Pre kickoff", cW[2]), bodyCell("$0", cW[3])] }),
      new TableRow({ children: [
        bodyCell("", cW[0]), bodyCell("", cW[1]),
        new TableCell({ width: { size: cW[2], type: WidthType.DXA }, borders: thinBorders, margins: cellPad,
          children: [new Paragraph({ children: [new TextRun({ text: "Total (3 months flat)", font: "Arial", size: 20, bold: true, color: DARK })] })]}),
        new TableCell({ width: { size: cW[3], type: WidthType.DXA }, borders: thinBorders, margins: cellPad,
          children: [new Paragraph({ children: [new TextRun({ text: "$13,500", font: "Arial", size: 20, bold: true, color: DARK })] })]}),
      ]}),
    ],
  });
}

function approachTable() {
  const cW = [3260, 1700, 1900, 2500];
  return new Table({
    width: { size: 9360, type: WidthType.DXA }, columnWidths: cW,
    rows: [
      new TableRow({ children: [headerCell("Approach", cW[0]), headerCell("Time", cW[1]), headerCell("Cost", cW[2]), headerCell("Risk", cW[3])] }),
      new TableRow({ children: [bodyCell("Custom CRM + custom LMS from scratch", cW[0]), bodyCell("6 to 8 months", cW[1]), bodyCell("$30K to $45K", cW[2]), bodyCell("High (rebuilds solved problems)", cW[3])] }),
      new TableRow({ children: [bodyCell("Integration first (recommended)", cW[0], {bold: true}), bodyCell("3 months + buffer", cW[1], {bold: true}), bodyCell("$13,500", cW[2], {bold: true}), bodyCell("Low (proven tools, focused build)", cW[3], {bold: true})] }),
      new TableRow({ children: [bodyCell("Pure white label, no portal", cW[0]), bodyCell("1 month", cW[1]), bodyCell("$4,500", cW[2]), bodyCell("High (fragmented client experience)", cW[3])] }),
    ],
  });
}

const doc = new Document({
  styles: { default: { document: { run: { font: "Arial", size: 20, color: MID } } } },
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1440, right: 1440 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: "Symmetry: Unified Client Portal Proposal", font: "Arial", size: 16, color: LIGHT })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "Page ", font: "Arial", size: 16, color: LIGHT }), new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 16, color: LIGHT })] })] }) },
    children: [
      new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Symmetry AI Solutions: Unified Client Portal", font: "Arial", size: 36, bold: true, color: DARK })] }),
      new Paragraph({ spacing: { after: 300 }, children: [new TextRun({ text: "Prepared for Joseph Moore | June 2026", font: "Arial", size: 20, color: LIGHT })] }),

      summaryTable(),
      note("Resource allocation is fully flexible. You can add resources at any time to compress timelines or scale down once you are in steady state."),

      heading("Overview"),
      body("Symmetry helps business owners increase enterprise value through AI-driven automation and strategic operations, with a goal of lifting client exit multiples to 3 to 5x EBITDA. To deliver that promise at scale, you need a single branded client experience that combines CRM, automation, and education."),
      body("The proposal below is optimized for cost, time, and resources. Instead of building a custom CRM and LMS from scratch (~6 to 8 months and $30K+), Tempo wraps your existing tools (WordPress + High Level) and a white-labeled LMS in a unified, branded client portal. Your clients see one product. Behind the scenes, three best-in-class tools handle their lane."),
      body("Total investment for the full scope (3 phases + 2 week buffer for testing, bug fixes, and revisions) is $13,500, billed at $4,500 per month over 3 months. Onboarding (5 to 7 days) is not billed. You own 100 percent of the portal IP. This engagement is structured as a 3 month fixed term contract (not an annualized agreement), so there is no longer term commitment beyond the 3 months."),

      heading("Why Integration First (and Not Custom)"),
      approachTable(),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
      body("The build only covers the layer that actually differentiates Symmetry: the unified portal, the data flow between systems, and the enterprise value scorecard. Everything that is already solved (CRM, course delivery, automation) stays on the proven tools you and your clients are already paying for."),

      heading("The Tempo Software Advantage"),
      body("Every Agent+ build runs on Tempo, our proprietary AI-native design and development platform. The team designs directly in production React (no Figma to code handoff), ships features faster than a traditional studio, and maintains a single source of truth across design, code, docs, and tasks."),
      body("You get full access to the Tempo workspace from day 1. Real time visibility into every design iteration, code change, sprint plan, and shipped feature. Leave comments, review in flight, use the platform yourself. When the engagement ends, the workspace stays with you."),

      heading("The Team"),
      body("Senior dev team backed by Y Combinator, 200K+ users on our core product. Dedicated team includes a senior full stack developer, a senior product designer, a product manager, and a dedicated QA. AI enabled throughout. Guaranteed cadence of 1 to 3 production grade features designed, developed, and shipped per day."),

      heading("The Investment"),
      investmentTable(),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
      note("Third party costs (pass through, paid directly by Symmetry): LearnDash ~$199/year OR Thinkific Plus ~$199/month. High Level (already in use, ~$97 to $297/month). Hosting via Vercel + Supabase ~$25 to $50/month."),

      heading("Investment Options"),
      bulletBold("Month 1 only ($4,500):", " ship the MVP, decide on continuing after seeing the portal live."),
      bulletBold("Months 1 + 2 ($9,100):", " portal + LMS live and integrated."),
      bulletBold("Full 3 month engagement ($13,500, recommended):", " complete integrated platform + 2 week buffer for testing, bug fixes, and revisions."),
      bulletBold("Add resources to go faster:", " any of the above can be accelerated by layering in a second developer or designer at $4,500/month each."),

      heading("Tech Stack"),
      body("Frontend: Next.js with Tailwind CSS, fully branded as Symmetry. Backend, database, auth: Supabase. Hosting on Vercel. CRM and automation: High Level (existing). LMS: LearnDash or Thinkific (white labeled, recommendation made during onboarding based on course volume and price sensitivity). Marketing site: WordPress (existing). Integrations via Make.com or native APIs depending on event volume. The entire build runs on Tempo, our proprietary design and development platform, which Symmetry has full access to from day 1."),

      new Paragraph({ children: [new PageBreak()] }),

      heading("Phase 1: Unified Client Portal (Weeks 1 to 5, MVP at W5)"),
      body("The branded front door. One login, one experience, three best-in-class tools working behind it."),
      bullet("Branded client portal at a Symmetry domain, designed in the Symmetry look and feel"),
      bullet("Single sign on across WordPress, High Level, and the LMS (one login for clients)"),
      bullet("Dashboard showing each client's CRM stage, course progress, and key business metrics"),
      bullet("Role based access: client view vs admin/coach view"),
      bullet("Mobile responsive throughout"),
      bullet("Branded transactional email templates (welcome, password reset, key notifications)"),
      milestone("By end of week 5: MVP portal live. Clients can log in and see their unified view."),

      heading("Phase 2: LMS Integration (Weeks 6 to 9)"),
      body("Course delivery layered onto the portal. White-labeled so clients never see a third party brand."),
      bullet("White label setup of LearnDash or Thinkific (recommendation made during onboarding)"),
      bullet("Course authoring template optimized for Symmetry's enterprise value methodology"),
      bullet("Enrollment flow tied to High Level deal stages (course unlocks on stage change)"),
      bullet("Certificate issuance on course completion"),
      bullet("Drip content scheduling and video hosting included via the LMS platform"),
      bullet("LMS branding fully matched to portal so clients never see a third party logo"),
      milestone("By end of week 9: clients can enroll, consume courses, and earn certificates inside the Symmetry portal."),

      heading("Phase 3: CRM <-> LMS Sync + Enterprise Value Scorecard (Weeks 10 to 12)"),
      body("Close the loop. Data flows between systems, automations fire on user behavior, and Joseph's clients see proof that their enterprise value is moving."),
      bullet("Two way data sync: High Level contacts <-> LMS users, kept current in real time"),
      bullet("Event triggers: course completion fires High Level automations (next stage, follow up email, etc.)"),
      bullet("Enterprise value scorecard: dashboard view of each client's progress toward higher exit multiples"),
      bullet("Reporting: which clients are engaged, which need re engagement, which are progressing fastest"),
      bullet("Admin tooling: bulk enrollments, segment by stage, export to CSV"),
      bullet("Automated nudges for inactive clients (configurable via High Level)"),
      milestone("By end of week 12: production grade unified platform with full data flow and scorecard live."),

      heading("Buffer Phase: Testing, Bug Fixes, Revisions (Weeks 13 to 14)"),
      body("Two weeks of dedicated polish before declaring production ready. The team stays on the project but shifts from building to hardening."),
      bullet("End to end QA across the full portal, LMS, and CRM sync flows"),
      bullet("User acceptance testing with a small group of Symmetry clients (3 to 5 testers)"),
      bullet("Bug fixes uncovered during UAT"),
      bullet("Visual and copy revisions based on real client feedback"),
      bullet("Performance tuning and load testing for expected client volume"),
      bullet("Final documentation handoff: codebase, infra, runbooks, admin guide"),
      milestone("By end of week 14: production ready, tested with real users, handoff complete."),

      heading("What Is Not in the Initial Build (and Why)"),
      body("The scope above is the highest leverage version of the platform. A few items are intentionally left out to keep cost and timeline tight. Each is explained below so you can decide if any should be added back in."),
      bulletBold("Custom CRM from scratch:", " not in scope. High Level already does pipelines, automation, SMS/email. Replacing it would add 3+ months and $15K+ without meaningful improvement for Symmetry's clients."),
      bulletBold("Custom LMS from scratch:", " not in scope. LearnDash and Thinkific give you SCORM, certificates, drip content, and video hosting out of the box. Custom = $15K+ on its own with no differentiation for your use case."),
      bulletBold("Native mobile apps (iOS / Android):", " not in scope. The responsive web portal covers mobile reading and course consumption. Native apps would be a separate engagement post launch if usage data justifies it."),
      bulletBold("Direct integrations with accounting / payroll / valuation tools:", " not in scope. If individual clients need this, we can scope a Phase 4 once you know which tools matter most."),

      heading("Items to Align on at Kickoff"),
      bulletBold("LMS choice (LearnDash vs Thinkific):", " Thinkific is faster to set up and more polished out of the box, LearnDash is cheaper at scale and more customizable. We recommend during onboarding based on your course volume and client price sensitivity."),
      bulletBold("Single sign on provider:", " we will align on whether to use High Level's auth as the source of truth or Supabase. Either works, the choice affects the data sync direction."),
      bulletBold("Enterprise value scorecard methodology:", " Phase 3 includes the scorecard, but we need your exact framework (which KPIs lift EBITDA multiples) to build the metrics correctly."),
      bulletBold("Brand assets:", " Symmetry logo, color palette, typography, any existing brand guidelines. If none exist, the designer creates them as part of Phase 1."),

      heading("What We Need From You"),
      bullet("Weekly 30 minute sync with the team"),
      bullet("Async review of new features within 24 hours during the build phase"),
      bullet("Brand assets and access to existing WordPress + High Level accounts"),
      bullet("1 designated decision maker on your side"),
      bullet("Sample course content for LMS template design"),

      heading("Next Steps"),
      body("If this is interesting, let's hop on a quick call to walk through the proposal and a set of mocked up screens for the platform. Happy to find time that works."),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUTPUT, buffer);
  console.log("DOCX created:", OUTPUT);
});

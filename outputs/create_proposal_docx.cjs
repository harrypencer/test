const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat
} = require("docx");

const OUTPUT = "/Users/harrypencer/Desktop/TEST/outputs/Captain of Influence Project Proposal.docx";

const DARK = "1E293B";
const MID = "444444";
const LIGHT = "999999";
const BG = "F8FAFC";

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

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 100 },
    children: [new TextRun({ text, font: "Arial", size: 20, color: MID })],
  });
}

function bulletBold(boldText, normalText) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 120 },
    children: [
      new TextRun({ text: boldText, font: "Arial", size: 20, color: MID, bold: true }),
      new TextRun({ text: normalText, font: "Arial", size: 20, color: MID }),
    ],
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
      margins: { top: 140, bottom: 140, left: 160, right: 160 },
      children: [
        new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: label, font: "Arial", size: 14, color: LIGHT })] }),
        new Paragraph({ children: [new TextRun({ text: value, font: "Arial", size: 20, bold: true, color: DARK })] }),
      ],
    });
  }
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [colW, colW, colW],
    rows: [
      new TableRow({ children: [summaryHeaderCell("TIMELINE"), summaryHeaderCell("INVESTMENT"), summaryHeaderCell("RESOURCES")] }),
      new TableRow({ children: [
        summaryCell("MVP READY", "Week 6"),
        summaryCell("TOTAL INVESTMENT", "$24,750"),
        summaryCell("TEAM", "Dev / Design / PM / QA"),
      ]}),
      new TableRow({ children: [
        summaryCell("PRODUCTION GRADE", "Week 23"),
        summaryCell("MONTHLY RATE", "$4,500 / team"),
        summaryCell("CADENCE", "1 to 3 features / day"),
      ]}),
      new TableRow({ children: [
        summaryCell("TOTAL DURATION", "6 months"),
        summaryCell("ONBOARDING", "7 to 10 days, free"),
        summaryCell("CONTRACT", "1 mo pilot + 60 day out"),
      ]}),
    ],
  });
}

function buildInvestmentTable() {
  const cW = [3000, 1600, 2760, 2000];
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: cW,
    rows: [
      new TableRow({ children: [
        headerCell("Phase", cW[0]),
        headerCell("Monthly Rate", cW[1]),
        headerCell("Duration", cW[2]),
        headerCell("Cost", cW[3]),
      ] }),
      new TableRow({ children: [
        bodyCell("Phase 1: Client Book Portal v1 (MVP)", cW[0]),
        bodyCell("$4,500", cW[1]),
        bodyCell("5 weeks (1.25 months)", cW[2]),
        bodyCell("$5,625", cW[3]),
      ] }),
      new TableRow({ children: [
        bodyCell("Phase 2: Author Workflow + Differentiators", cW[0]),
        bodyCell("$4,500", cW[1]),
        bodyCell("5 weeks (1.25 months)", cW[2]),
        bodyCell("$5,625", cW[3]),
      ] }),
      new TableRow({ children: [
        bodyCell("Phase 3: AI Book Intelligence + Asset Hub", cW[0]),
        bodyCell("$4,500", cW[1]),
        bodyCell("6 weeks (1.5 months)", cW[2]),
        bodyCell("$6,750", cW[3]),
      ] }),
      new TableRow({ children: [
        bodyCell("Phase 4: White Label / Multi Tenant SaaS", cW[0]),
        bodyCell("$4,500", cW[1]),
        bodyCell("6 weeks (1.5 months)", cW[2]),
        bodyCell("$6,750", cW[3]),
      ] }),
      new TableRow({ children: [
        bodyCell("Onboarding (7 to 10 days)", cW[0]),
        bodyCell("Included", cW[1]),
        bodyCell("Pre kickoff", cW[2]),
        bodyCell("$0", cW[3]),
      ] }),
      new TableRow({ children: [
        bodyCell("", cW[0]),
        bodyCell("", cW[1]),
        new TableCell({
          width: { size: cW[2], type: WidthType.DXA },
          borders: thinBorders, margins: cellPad,
          children: [new Paragraph({ children: [new TextRun({ text: "Total (Phases 1 to 4, 6 months)", font: "Arial", size: 20, bold: true, color: DARK })] })],
        }),
        new TableCell({
          width: { size: cW[3], type: WidthType.DXA },
          borders: thinBorders, margins: cellPad,
          children: [new Paragraph({ children: [new TextRun({ text: "$24,750", font: "Arial", size: 20, bold: true, color: DARK })] })],
        }),
      ] }),
    ],
  });
}

const doc = new Document({
  styles: { default: { document: { run: { font: "Arial", size: 20, color: MID } } } },
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "•",
        alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } },
      }],
    }],
  },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1440, right: 1440 } } },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "Captain of Influence: Project Proposal", font: "Arial", size: 16, color: LIGHT })],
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
        children: [new TextRun({ text: "Captain of Influence: Project Proposal & MVP Timeline", font: "Arial", size: 40, bold: true, color: DARK })],
      }),
      new Paragraph({
        spacing: { after: 300 },
        children: [new TextRun({ text: "Prepared for Content Launch | June 2026", font: "Arial", size: 20, color: LIGHT })],
      }),

      buildSummaryTable(),
      note("Resource allocation is fully flexible. You can add resources at any time to compress timelines or scale the team down once you are in steady state."),

      heading("Overview"),
      body("Captain of Influence is the next evolution of Content Launch: a book production platform purpose built for thought leader authors, with AI tools embedded in the workflow. This proposal maps a 3 phase build that takes you from a polished client facing MVP to a full AI powered book intelligence and asset hub, with optional expansion into a multi tenant SaaS for the broader ghostwriting industry."),
      body("Your Agent+ team is structured to ship at the pace of an AI native shop while keeping the senior judgment of a traditional studio. The dedicated team includes a senior full stack developer, a senior product designer, a product manager, and a dedicated QA, all enabled by Tempo's proprietary software platform. The team guarantees 1 to 3 production grade features designed, developed, and shipped per day."),
      body("Total investment for the full 4 phase scope (including the white label SaaS layer) is $24,750 over 6 months, billed at $4,500 per month per team. Phases 1 to 3 alone are $18,000 over ~4 months. Onboarding (7 to 10 days) is not billed. Resource allocation is fully flexible. You can layer in additional developers, designers, or QA at any time to compress the timeline further. All IP is 100 percent yours, all documentation (codebase, designs, infra) is shared from day 1, and the contract is built around a 1 month paid pilot followed by annualized terms with a 60 day termination for convenience."),

      heading("The Tempo Software Advantage"),
      body("Every Agent+ build runs on top of Tempo, our proprietary AI native design and development platform. Tempo lets the team design directly in production React (no Figma to code handoff), ship features faster than a traditional studio, and keep a single source of truth across design, code, docs, and tasks throughout the build."),
      body("You get full access to the Tempo workspace from day 1. That means real time visibility into every design iteration, code change, sprint plan, and shipped feature. You can leave comments, review work in flight, see the same view your dedicated team sees, and use the platform yourself to spin up your own design or doc work alongside the build. When the engagement ends, the workspace stays with you."),

      heading("The Team"),
      body("A senior dev team backed by Y Combinator with 200K+ users on our core product. Your dedicated team includes a senior full stack developer, a senior product designer, a product manager, and a dedicated QA. Developers use Tempo's IDE alongside Claude and Codex to compress implementation time, and designers work directly in production React so what you see is what ships."),
      body("The team starts in parallel from day 1: designer leads brand and UI direction (Notion / Linear / Stripe polish bar), developer scaffolds auth, data model, and core workflow, PM holds scope and runs weekly sync with you, and QA writes test cases and regression coverage as features ship."),
      body("A dedicated Manual QA is included throughout the engagement for end to end testing and regression. Designer and PM are included in the monthly rate."),

      heading("The Investment"),
      buildInvestmentTable(),
      new Paragraph({ spacing: { after: 80 }, children: [] }),
      note("Pricing is flexible. To compress the timeline you can add a second developer, a second designer, or additional QA at the same $4,500 per resource per month rate at any time."),
      note("Hosting (Supabase + Vercel) estimated at $25 to $50 per month. AI API usage (OpenAI / Anthropic) pass through, estimated $50 to $300 per month depending on Phase 2 to 3 feature adoption."),

      heading("Investment Options"),
      bulletBold("Phase 1 only ($5,625):", " ship the MVP, decide on Phase 2 after seeing real usage. Lowest commitment, most flexible."),
      bulletBold("Phases 1 + 2 bundled ($11,250):", " get to the differentiated feature set (Interview Vault, outline workflow) on a single committed track."),
      bulletBold("Full Phase 1 to 3 commitment ($18,000):", " end to end build through the AI intelligence layer, locked rate, single contract."),
      bulletBold("Full Phase 1 to 4 with white label SaaS ($24,750, 6 months):", " everything above plus the multi tenant ghostwriting industry SaaS layer."),
      bulletBold("Add resources to go faster:", " any of the above options can be accelerated by layering in a second developer ($4,500/month), second designer ($4,500/month), or additional QA at any time. Roughly halves the timeline per added engineer."),

      heading("Tech Stack"),
      body("Frontend: Next.js with Tailwind CSS for a typography first design system. Backend, database, auth, and file storage: Supabase (HIPAA capable Postgres, role based auth, signed URL storage). Hosting on Vercel. AI features in Phase 2 and 3 use OpenAI and Anthropic APIs (pass through pricing). Transactional email via Resend or Postmark. The entire build runs on Tempo, our proprietary design and development platform, which you have full access to from day 1. If the white label expansion in Phase 4 becomes near term, we will migrate to a Postgres + Node configuration that supports multi tenancy cleanly."),

      new Paragraph({ children: [new PageBreak()] }),

      heading("Phase 1: Client Book Portal v1 (Weeks 1 to 6, MVP at W6)"),
      body("The foundation. Authors log in, see book progress visually, and review chapters in a polished, modern interface. Internal team gets role based access and a unified view of every active book."),
      bullet("Auth + RBAC with 3 roles: Admin / Writer / Client"),
      bullet("Project Dashboard with book progress percent and milestone tracker (Discovery, Interviews, Outline, Writing, Editing, Design, Publishing)"),
      bullet("Chapter list with status: Not Started / In Progress / Ready for Review / Needs Revision / Approved"),
      bullet("Chapter detail view: embedded PDF viewer, version history, comment thread, Approve and Request Edits actions"),
      bullet("File upload (writer and admin) with versioning, Supabase storage"),
      bullet("3 transactional emails: chapter ready, edits requested, chapter approved"),
      bullet("Brand system: black and white base, gold accent, Inter typography, Notion / Linear / Stripe polish bar"),
      bullet("Captain of Influence rebrand applied across portal"),
      milestone("By end of week 6: MVP live. Real clients can log in and review their books."),


      heading("Phase 2: Author Workflow + Differentiators (Weeks 7 to 11)"),
      body("Layer on the features that turn Captain of Influence from a project portal into the moat for your managed service business."),
      bullet("Author Interview Vault: transcript upload, AI summarization, search across the library (your most differentiated feature, anchors the moat)"),
      bullet("Outline approval module (pre writing workflow)"),
      bullet("Threaded messaging at the project level (beyond chapter comments)"),
      bullet("Activity feed across the book"),
      bullet("Writer assignment and capacity view for admin"),
      milestone("By end of week 11: full author lifecycle covered, interview vault live."),

      heading("Phase 3: AI Book Intelligence + Asset Hub (Weeks 12 to 17)"),
      body("Unlock the AI intelligence layer your Feature Set deck highlighted: turn each manuscript into a library of marketing and content assets automatically."),
      bullet("AI Book Intelligence: theme extraction, quotable passage detection, readability scoring"),
      bullet("Multi format generation from manuscript: LinkedIn posts, podcast talking points, keynote outlines, blog posts"),
      bullet("Book Asset Hub: audiobook script, Amazon listing copy, press release, social graphics, podcast pitch sheet, launch email sequence"),
      bullet("Cover design voting and interior PDF preview"),
      bullet("Publishing checklist with owner assignment"),
      bullet("Speaker, PR, and podcast outreach pipeline (CRM lite for thought leader bookings)"),
      bullet("Amazon KDP integration (auto push manuscript and metadata to KDP for publishing)"),
      milestone("By end of week 17: production grade platform with full AI intelligence layer."),

      heading("Phase 4: White Label / Multi Tenant SaaS (Weeks 18 to 23)"),
      body("Open up the platform to the broader ghostwriting industry as a multi tenant SaaS, the 'Shopify for Books' play from your Feature Set deck."),
      bullet("Multi tenant architecture (workspace per ghostwriting firm, publisher, or book coach)"),
      bullet("Per workspace branding, custom domain, theme system"),
      bullet("Stripe billing and seat management"),
      bullet("Admin reporting and cross tenant analytics"),
      bullet("Self serve signup and onboarding for new tenants"),
      bullet("Tenant level role management and permissions"),
      milestone("By end of week 23: multi tenant SaaS live, ready for outside tenant onboarding (~6 months from kickoff)."),

      heading("Proposed MVP Date"),
      body("Assuming a kickoff the week of June 8, 2026, MVP ships by mid July 2026. At MVP your client authors can log in, see their book progress visually, review and approve chapters with embedded PDF viewing and comments, and receive automated email updates throughout. Brand polish is at the Notion / Linear / Stripe bar."),

      heading("What Is Not in the Initial Build (and Why)"),
      body("Every major feature from your PRD and Feature Set deck is now sequenced into one of Phases 1 through 4. A small number of items are intentionally left outside the build to keep scope focused and budget predictable. Each is explained below so you can decide if any should be added back in."),
      bulletBold("Native mobile apps (iOS / Android):", " not in scope. The responsive web build covers tablet and phone reading, review, and approvals out of the box. Native apps are a separate engagement that we can scope post launch if real user demand emerges."),
      bulletBold("Ingram Spark and full audiobook distribution integration:", " not in initial scope. Phase 3 includes Amazon KDP integration (the dominant channel for indie and thought leader books). Ingram and audiobook distributors have heavier compliance and vendor onboarding requirements, best added once the KDP flow is live and proven."),
      bulletBold("Live video or voice conferencing in app:", " not in scope. Author interviews happen outside the platform (Zoom, phone). The Interview Vault in Phase 2 ingests the resulting transcripts and audio. Adding in app conferencing is a 4 to 6 week scope of its own and rarely justified when Zoom already works."),
      bulletBold("Multi language localization:", " not in scope. Initial build is English only. Architecture leaves localization possible later (i18n keys, no hardcoded strings) but no translation work is included."),

      heading("Items to Align on at Kickoff"),
      bulletBold("Source of truth (PRD vs Feature Set deck):", " your PRD scopes lean and explicitly defers AI, while the Feature Set deck pitches AI Book Intelligence as the killer differentiator. We have anchored Phase 1 on the PRD and built the deck features into Phases 2 and 3. Worth confirming together at kickoff."),
      bulletBold("Brand architecture:", " on the March 27 call you referenced 'Captain of Books' as the premium tier inside the 'Captain of Influence' parent platform. Your docs only reference Captain of Influence. We need to align on whether Captain of Books is kept, merged, or demoted before brand work begins."),
      bulletBold("White label timing:", " Phase 4 builds the multi tenant SaaS layer. If you want to compress that timeline (parallel build alongside Phase 2 or 3), we can layer in a second developer during Phase 2 to start the tenancy work earlier."),
      bulletBold("Existing Content Launch code base:", " recommend a 1 to 2 day audit of the existing platform during onboarding to identify any reusable parts. If nothing usable, we go greenfield with no impact on timeline."),
      bulletBold("Monetization model:", " per author seat, per book fee, bundled with managed service, or per seat SaaS for white label tenants? This drives billing requirements (Stripe integration, plan structure) and informs whether billing lives in MVP or Phase 2."),

      heading("What We Need From You"),
      bullet("Weekly 30 minute sync with the team"),
      bullet("Async review of new features within 24 hours during the build phase"),
      bullet("Brand assets: working Captain of Influence logo, any existing brand guidelines, domain access for the contentlaunch.com rebrand"),
      bullet("1 designated decision maker on your side"),
      bullet("Access to existing Content Launch platform if you want the reusable code audit"),

      heading("Next Steps"),
      body("1. Review this proposal and confirm preferred investment option (Phase 1, Phases 1+2, or full Phase 1 to 3) and whether you want to add resources to accelerate the timeline."),
      body("2. Sign contract: business name (Content Launch), business address, and signer details."),
      body("3. Kickoff call (target: week of June 8, 2026) with your dedicated team to walk through PRD and align on open items above."),
      body("4. Onboarding sprint (7 to 10 days, not billed): scope lock, brand discovery, technical audit of existing platform, sprint planning, Tempo workspace setup."),
      body("5. Build begins: 1 to 3 production grade features shipped per day, weekly sync, async reviews, full visibility into Tempo workspace throughout."),
      body("Looking forward to building this with you."),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(OUTPUT, buffer);
  console.log("DOCX created:", OUTPUT);
});

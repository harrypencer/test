"""Captain of Influence Project Proposal - PDF generator."""
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.graphics.shapes import Drawing, Rect, Line, String
import os

output_dir = "/Users/harrypencer/Desktop/TEST/outputs"
os.makedirs(output_dir, exist_ok=True)
OUTPUT = f"{output_dir}/Captain of Influence Project Proposal.pdf"

DARK = HexColor("#1E293B")
ACCENT = HexColor("#2563EB")
BODY = HexColor("#374151")
LIGHT_GRAY = HexColor("#94A3B8")
BG_LIGHT = HexColor("#F1F5F9")
TEAL = HexColor("#0891B2")
ORANGE = HexColor("#EA580C")
SLATE = HexColor("#64748B")

doc = SimpleDocTemplate(OUTPUT, pagesize=letter,
    rightMargin=0.75*inch, leftMargin=0.75*inch,
    topMargin=0.75*inch, bottomMargin=0.75*inch)

styles = getSampleStyleSheet()

title_style = ParagraphStyle('CustomTitle', parent=styles['Heading1'],
    fontSize=24, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=6)
heading2_style = ParagraphStyle('CustomHeading2', parent=styles['Heading2'],
    fontSize=14, textColor=DARK, fontName='Helvetica-Bold',
    spaceAfter=8, spaceBefore=12, keepWithNext=True)
body_style = ParagraphStyle('CustomBody', parent=styles['BodyText'],
    fontSize=10, textColor=BODY, fontName='Helvetica',
    spaceAfter=4, alignment=4, leading=13)
normal_style = ParagraphStyle('Normal', parent=styles['Normal'],
    fontSize=10, textColor=BODY, fontName='Helvetica')
phase_heading_style = ParagraphStyle('PhaseHeading', parent=styles['Heading3'],
    fontSize=11, textColor=DARK, fontName='Helvetica-Bold',
    spaceAfter=6, spaceBefore=8)
flex_note_style = ParagraphStyle('FlexNote', parent=styles['Normal'],
    fontSize=9, textColor=LIGHT_GRAY, fontName='Helvetica-Oblique', spaceAfter=8)
footer_style = ParagraphStyle('Footer', parent=styles['Normal'],
    fontSize=9, textColor=LIGHT_GRAY, fontName='Helvetica')


def create_summary_box():
    label_style = ParagraphStyle('lbl', parent=normal_style, fontSize=8, textColor=LIGHT_GRAY, leading=10, spaceAfter=2)
    value_style = ParagraphStyle('val', parent=normal_style, fontSize=10, textColor=DARK, leading=13, fontName='Helvetica-Bold')

    def cell(label, value):
        return [Paragraph(label, label_style), Paragraph(value, value_style)]

    summary_data = [
        [cell("MVP READY", "Week 6"),
         cell("TOTAL INVESTMENT", "$24,750"),
         cell("TEAM", "Dev / Design / PM / QA")],
        [cell("PRODUCTION GRADE", "Week 23"),
         cell("MONTHLY RATE", "$4,500 / team"),
         cell("CADENCE", "1 to 3 features / day")],
        [cell("TOTAL DURATION", "6 months"),
         cell("ONBOARDING", "7 to 10 days, free"),
         cell("CONTRACT", "1 mo pilot + 60 day out")],
    ]
    t = Table(summary_data, colWidths=[2.25*inch, 2.25*inch, 2.25*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BG_LIGHT),
        ('TEXTCOLOR', (0, 0), (-1, -1), DARK),
        ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('TOPPADDING', (0, 0), (-1, -1), 12),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
        ('BORDER', (0, 0), (-1, -1), 0),
    ]))
    return t


def create_gantt_chart():
    drawing = Drawing(6.5*inch, 2.6*inch)
    drawing.add(String(0, 2.4*inch, "Project Timeline and Phases",
                       fontName='Helvetica-Bold', fontSize=12, fillColor=DARK))
    y_start = 1.95*inch
    x_start = 0.9*inch
    x_end = 6.2*inch
    drawing.add(Line(x_start, y_start, x_end, y_start, strokeColor=LIGHT_GRAY, strokeWidth=1))

    weeks_total = 24
    px_per_week = (x_end - x_start) / weeks_total

    for week in range(0, weeks_total + 1, 4):
        x = x_start + (week * px_per_week)
        drawing.add(Line(x, y_start - 0.05*inch, x, y_start + 0.05*inch,
                         strokeColor=LIGHT_GRAY, strokeWidth=0.5))
        drawing.add(String(x - 0.08*inch, y_start + 0.12*inch, f"W{week}",
                           fontName='Helvetica', fontSize=8, fillColor=LIGHT_GRAY))

    phases = [
        ("Onboard", 0, 1, SLATE),
        ("Phase 1", 1, 6, ACCENT),
        ("Phase 2", 6, 11, TEAL),
        ("Phase 3", 11, 17, ORANGE),
        ("Phase 4", 17, 23, HexColor("#A855F7")),
    ]

    bar_height = 0.22*inch
    bar_spacing = 0.4*inch

    for i, (phase_name, start, end, color) in enumerate(phases):
        y = y_start - (i + 1) * bar_spacing
        x1 = x_start + (start * px_per_week)
        x2 = x_start + (end * px_per_week)
        drawing.add(Rect(x1, y - bar_height/2, x2 - x1, bar_height,
                         fillColor=color, strokeColor=color, strokeWidth=0.5))
        drawing.add(String(0.0*inch, y - 0.04*inch, phase_name,
                           fontName='Helvetica-Bold', fontSize=8, fillColor=DARK))

    mvp_week = 6
    mvp_x = x_start + (mvp_week * px_per_week)
    bottom_y = y_start - (len(phases) + 0.5) * bar_spacing
    drawing.add(Line(mvp_x, bottom_y, mvp_x, y_start + 0.3*inch,
                     strokeColor=ACCENT, strokeWidth=1.5, strokeDashArray=[4, 3]))
    drawing.add(String(mvp_x - 0.3*inch, y_start + 0.35*inch,
                       f"MVP W{mvp_week}", fontName='Helvetica-Bold', fontSize=9, fillColor=ACCENT))

    prod_week = 23
    prod_x = x_start + (prod_week * px_per_week)
    drawing.add(Line(prod_x, bottom_y, prod_x, y_start + 0.3*inch,
                     strokeColor=DARK, strokeWidth=1.5, strokeDashArray=[4, 3]))
    drawing.add(String(prod_x - 0.4*inch, y_start + 0.35*inch,
                       f"PROD W{prod_week}", fontName='Helvetica-Bold', fontSize=9, fillColor=DARK))
    return drawing


def create_investment_table():
    data = [
        ["Phase", "Monthly Rate", "Duration", "Cost"],
        ["Phase 1: Client Book Portal v1 (MVP)", "$4,500", "5 weeks (1.25 months)", "$5,625"],
        ["Phase 2: Author Workflow + Differentiators", "$4,500", "5 weeks (1.25 months)", "$5,625"],
        ["Phase 3: AI Book Intelligence + Asset Hub", "$4,500", "6 weeks (1.5 months)", "$6,750"],
        ["Phase 4: White Label / Multi Tenant SaaS", "$4,500", "6 weeks (1.5 months)", "$6,750"],
        ["Onboarding (7 to 10 days)", "Included", "Pre kickoff", "$0"],
        ["Total (Phases 1 to 4, 6 months)", "", "", "$24,750"],
    ]
    t = Table(data, colWidths=[2.4*inch, 1.2*inch, 1.8*inch, 1.1*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), DARK),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('ALIGN', (3, 1), (3, -1), 'RIGHT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('FONTNAME', (0, -1), (-1, -1), 'Helvetica-Bold'),
        ('BACKGROUND', (0, -1), (-1, -1), BG_LIGHT),
        ('TEXTCOLOR', (0, -1), (-1, -1), DARK),
        ('TOPPADDING', (0, 0), (-1, -1), 8),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('GRID', (0, 0), (-1, -1), 0.5, LIGHT_GRAY),
    ]))
    return t


story = []

story.append(Paragraph("Captain of Influence Project Proposal", title_style))
story.append(Paragraph("Prepared for Content Launch | June 2026",
    ParagraphStyle('Subtitle', parent=styles['Normal'], fontSize=10,
                   textColor=LIGHT_GRAY, fontName='Helvetica')))
story.append(Spacer(1, 0.2*inch))

story.append(create_summary_box())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "Resource allocation is fully flexible. You can add resources at any time to compress timelines "
    "or scale the team down once you are in steady state.",
    flex_note_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Overview", heading2_style))
story.append(Paragraph(
    "Captain of Influence is the next evolution of Content Launch: a book production platform "
    "purpose built for thought leader authors, with AI tools embedded in the workflow. "
    "This proposal maps a 3 phase build that takes you from a polished client facing MVP "
    "to a full AI powered book intelligence and asset hub, with optional expansion into "
    "a multi tenant SaaS for the broader ghostwriting industry.",
    body_style))
story.append(Paragraph(
    "Your Agent+ team is structured to ship at the pace of an AI native shop while keeping "
    "the senior judgment of a traditional studio. The dedicated team includes a senior full stack "
    "developer, a senior product designer, a product manager, and a dedicated QA, all enabled by "
    "Tempo's proprietary software platform. The team guarantees 1 to 3 production grade features "
    "designed, developed, and shipped per day.",
    body_style))
story.append(Paragraph(
    "Total investment for the full 4 phase scope (including the white label SaaS layer) is "
    "$24,750 over 6 months, billed at $4,500 per month per team. Phases 1 to 3 alone are "
    "$18,000 over ~4 months. Onboarding (7 to 10 days) is not billed. Resource allocation "
    "is fully flexible. You can layer in additional developers, designers, or QA at any time to "
    "compress the timeline further. All IP is 100 percent yours, all documentation (codebase, "
    "designs, infra) is shared from day 1, and the contract is built around a 1 month paid "
    "pilot followed by annualized terms with a 60 day termination for convenience.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("The Tempo Software Advantage", heading2_style))
story.append(Paragraph(
    "Every Agent+ build runs on top of Tempo, our proprietary AI native design and development "
    "platform. Tempo lets the team design directly in production React (no Figma to code handoff), "
    "ship features faster than a traditional studio, and keep a single source of truth across "
    "design, code, docs, and tasks throughout the build.",
    body_style))
story.append(Paragraph(
    "You get full access to the Tempo workspace from day 1. That means real time visibility into "
    "every design iteration, code change, sprint plan, and shipped feature. You can leave comments, "
    "review work in flight, see the same view your dedicated team sees, and use the platform "
    "yourself to spin up your own design or doc work alongside the build. When the engagement ends, "
    "the workspace stays with you.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("The Team", heading2_style))
story.append(Paragraph(
    "A senior dev team backed by Y Combinator with 200K+ users on our core product. Your dedicated "
    "team includes a senior full stack developer, a senior product designer, a product manager, "
    "and a dedicated QA. Developers use Tempo's IDE alongside Claude and Codex to compress "
    "implementation time, and designers work directly in production React so what you see is "
    "what ships.",
    body_style))
story.append(Paragraph(
    "The team starts in parallel from day 1: designer leads brand and UI direction "
    "(Notion / Linear / Stripe polish bar), developer scaffolds auth, data model, and core "
    "workflow, PM holds scope and runs weekly sync with you, and QA writes test cases and "
    "regression coverage as features ship.",
    body_style))
story.append(Paragraph(
    "A dedicated Manual QA is included throughout the engagement for end to end testing and "
    "regression. Designer and PM are included in the monthly rate.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(create_gantt_chart())
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Investment Breakdown", heading2_style))
story.append(create_investment_table())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "Pricing is flexible. To compress the timeline you can add a second developer, a second designer, "
    "or additional QA at the same $4,500 per resource per month rate at any time. Hosting (Supabase + "
    "Vercel) estimated at $25 to $50 per month. AI API usage (OpenAI / Anthropic) pass through, "
    "estimated $50 to $300 per month depending on Phase 2 to 3 feature adoption.",
    flex_note_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Proposed MVP Date: 6 weeks from kickoff", heading2_style))
story.append(Paragraph(
    "Assuming a kickoff the week of June 8, 2026, MVP ships by mid July 2026. "
    "At MVP your client authors can log in, see their book progress visually, review and "
    "approve chapters with embedded PDF viewing and comments, and receive automated email "
    "updates throughout. Internal team (writers, admin) have role based access and a unified "
    "view of every active book. Brand polish is at the Notion / Linear / Stripe bar.",
    body_style))
story.append(Spacer(1, 0.2*inch))

story.append(Paragraph("Phase Breakdown", heading2_style))

phases_data = [
    ("Phase 1: Client Book Portal v1 (Weeks 1 to 6, MVP at W6)", [
        "Auth + RBAC with 3 roles: Admin / Writer / Client",
        "Project Dashboard with book progress percent and milestone tracker "
            "(Discovery, Interviews, Outline, Writing, Editing, Design, Publishing)",
        "Chapter list with status: Not Started / In Progress / Ready for Review / "
            "Needs Revision / Approved",
        "Chapter detail view: embedded PDF viewer, version history, comment thread, "
            "Approve and Request Edits actions",
        "File upload (writer and admin) with versioning, Supabase storage",
        "3 transactional emails: chapter ready, edits requested, chapter approved",
        "Brand system: black and white base, gold accent, Inter typography, Notion / "
            "Linear / Stripe polish bar",
        "Captain of Influence rebrand applied across portal",
    ]),
    ("Phase 2: Author Workflow + Differentiators (Weeks 7 to 11)", [
        "Author Interview Vault: transcript upload, AI summarization, search across the "
            "library (your most differentiated feature, anchors the moat)",
        "Outline approval module (pre writing workflow)",
        "Threaded messaging at the project level (beyond chapter comments)",
        "Activity feed across the book",
        "Writer assignment and capacity view for admin",
    ]),
    ("Phase 3: AI Book Intelligence + Asset Hub (Weeks 12 to 17)", [
        "AI Book Intelligence: theme extraction, quotable passage detection, readability scoring",
        "Multi format generation from manuscript: LinkedIn posts, podcast talking points, "
            "keynote outlines, blog posts",
        "Book Asset Hub: audiobook script, Amazon listing copy, press release, social graphics, "
            "podcast pitch sheet, launch email sequence",
        "Cover design voting and interior PDF preview",
        "Publishing checklist with owner assignment",
        "Speaker, PR, and podcast outreach pipeline (CRM lite for thought leader bookings)",
        "Amazon KDP integration (auto push manuscript and metadata to KDP for publishing)",
    ]),
    ("Phase 4: White Label / Multi Tenant SaaS (Weeks 18 to 23)", [
        "Multi tenant architecture (workspace per ghostwriting firm, publisher, or book coach)",
        "Per workspace branding, custom domain, theme system",
        "Stripe billing and seat management",
        "Admin reporting and cross tenant analytics",
        "Self serve signup and onboarding for new tenants",
        "Tenant level role management and permissions",
    ]),
]

for phase_title, items in phases_data:
    story.append(Paragraph(phase_title, phase_heading_style))
    for item in items:
        story.append(Paragraph(f"• {item}", body_style))
    story.append(Spacer(1, 0.1*inch))

story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Investment Options", heading2_style))
story.append(Paragraph(
    "1. <b>Phase 1 only ($5,625):</b> ship the MVP, decide on Phase 2 after seeing real usage. "
    "Lowest commitment, most flexible.", body_style))
story.append(Paragraph(
    "2. <b>Phases 1 + 2 bundled ($11,250):</b> get to the differentiated feature set "
    "(Interview Vault, outline workflow) on a single committed track.", body_style))
story.append(Paragraph(
    "3. <b>Full Phase 1 to 3 commitment ($18,000):</b> end to end build through the AI "
    "intelligence layer, locked rate, single contract.", body_style))
story.append(Paragraph(
    "4. <b>Full Phase 1 to 4 with white label SaaS ($24,750, 6 months):</b> everything above "
    "plus the multi tenant ghostwriting industry SaaS layer.", body_style))
story.append(Paragraph(
    "<b>Add resources to go faster:</b> any of the above options can be accelerated by layering "
    "in a second developer ($4,500/month), second designer ($4,500/month), or additional QA at "
    "any time. Roughly halves the timeline per added engineer.", body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Tech Stack", heading2_style))
story.append(Paragraph(
    "Frontend: Next.js with Tailwind CSS for a typography first design system. "
    "Backend, database, auth, and file storage: Supabase (HIPAA capable Postgres, "
    "role based auth, signed URL storage). Hosting on Vercel. AI features in Phase 2 and 3 "
    "use OpenAI and Anthropic APIs (pass through pricing). Transactional email via Resend or "
    "Postmark. The entire build runs on Tempo, our proprietary design and development platform, "
    "which you have full access to from day 1. If the white label expansion in Phase 4 becomes "
    "near term, we will migrate to a Postgres + Node configuration that supports multi tenancy "
    "cleanly.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("What Is Not in the Initial Build (and Why)", heading2_style))
story.append(Paragraph(
    "Every major feature from your PRD and Feature Set deck is now sequenced into one of "
    "Phases 1 through 4. A small number of items are intentionally left outside the build "
    "to keep scope focused and budget predictable. Each is explained below so you can decide "
    "if any should be added back in.",
    body_style))
deferred = [
    "<b>Native mobile apps (iOS / Android):</b> not in scope. The responsive web build covers "
        "tablet and phone reading, review, and approvals out of the box. Native apps are a "
        "separate engagement that we can scope post launch if real user demand emerges.",
    "<b>Ingram Spark and full audiobook distribution integration:</b> not in initial scope. "
        "Phase 3 includes Amazon KDP integration (the dominant channel for indie and "
        "thought leader books). Ingram and audiobook distributors have heavier compliance and "
        "vendor onboarding requirements, best added once the KDP flow is live and proven.",
    "<b>Live video or voice conferencing in app:</b> not in scope. Author interviews happen "
        "outside the platform (Zoom, phone). The Interview Vault in Phase 2 ingests the "
        "resulting transcripts and audio. Adding in app conferencing is a 4 to 6 week scope of "
        "its own and rarely justified when Zoom already works.",
    "<b>Multi language localization:</b> not in scope. Initial build is English only. "
        "Architecture leaves localization possible later (i18n keys, no hardcoded strings) "
        "but no translation work is included.",
]
for item in deferred:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Items to Align on at Kickoff", heading2_style))
flag_items = [
    "<b>Source of truth (PRD vs Feature Set deck):</b> your PRD scopes lean and explicitly "
        "defers AI, while the Feature Set deck pitches AI Book Intelligence as the killer "
        "differentiator. We have anchored Phase 1 on the PRD and built the deck features into "
        "Phases 2 and 3. Worth confirming together at kickoff.",
    "<b>Brand architecture:</b> on the March 27 call you referenced 'Captain of Books' as the "
        "premium tier inside the 'Captain of Influence' parent platform. Your docs only "
        "reference Captain of Influence. We need to align on whether Captain of Books is kept, "
        "merged, or demoted before brand work begins.",
    "<b>White label timing:</b> Phase 4 builds the multi tenant SaaS layer. If you want to "
        "compress that timeline (parallel build alongside Phase 2 or 3), we can layer in a "
        "second developer during Phase 2 to start the tenancy work earlier.",
    "<b>Existing Content Launch code base:</b> recommend a 1 to 2 day audit of the existing "
        "platform during onboarding to identify any reusable parts. If nothing usable, we go "
        "greenfield with no impact on timeline.",
    "<b>Monetization model:</b> per author seat, per book fee, bundled with managed service, "
        "or per seat SaaS for white label tenants? This drives billing requirements (Stripe "
        "integration, plan structure) and informs whether billing lives in MVP or Phase 2.",
]
for item in flag_items:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("What We Need From You", heading2_style))
need_items = [
    "Weekly 30 minute sync with the team",
    "Async review of new features within 24 hours during the build phase",
    "Brand assets: working Captain of Influence logo, any existing brand guidelines, "
        "domain access for the contentlaunch.com rebrand",
    "1 designated decision maker on your side",
    "Access to existing Content Launch platform if you want the reusable code audit",
]
for item in need_items:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.2*inch))

story.append(Paragraph("Next Steps", heading2_style))
next_steps = [
    "Review this proposal and confirm preferred investment option (Phase 1, Phases 1+2, or "
        "full Phase 1 to 3) and whether you want to add resources to accelerate the timeline",
    "Sign contract: business name (Content Launch), business address, and signer details",
    "Kickoff call (target: week of June 8, 2026) with you and your dedicated team to walk "
        "through PRD and align on open items above",
    "Onboarding sprint (7 to 10 days, not billed): scope lock, brand discovery, technical "
        "audit of existing platform, sprint planning, Tempo workspace setup",
    "Build begins: 1 to 3 production grade features shipped per day, weekly sync, async reviews, "
        "full visibility into Tempo workspace throughout",
]
for i, step in enumerate(next_steps, 1):
    story.append(Paragraph(f"{i}. {step}", body_style))
story.append(Spacer(1, 0.25*inch))

story.append(Paragraph(
    "This proposal is valid for 30 days and subject to the terms of our Standard Development Agreement.",
    footer_style))

doc.build(story)
print(f"PDF generated successfully: {OUTPUT}")

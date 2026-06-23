"""Symmetry AI Solutions Project Proposal - PDF generator."""
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, white
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.graphics.shapes import Drawing, Rect, Line, String
import os

output_dir = "/Users/harrypencer/Desktop/TEST/outputs"
OUTPUT = f"{output_dir}/Symmetry Unified Client Portal Proposal.pdf"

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
title_style = ParagraphStyle('t', parent=styles['Heading1'], fontSize=22, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=6)
heading2_style = ParagraphStyle('h2', parent=styles['Heading2'], fontSize=14, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=8, spaceBefore=12, keepWithNext=True)
body_style = ParagraphStyle('b', parent=styles['BodyText'], fontSize=10, textColor=BODY, fontName='Helvetica', spaceAfter=4, alignment=4, leading=13)
normal_style = ParagraphStyle('n', parent=styles['Normal'], fontSize=10, textColor=BODY, fontName='Helvetica')
phase_heading_style = ParagraphStyle('ph', parent=styles['Heading3'], fontSize=11, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=6, spaceBefore=8)
flex_note_style = ParagraphStyle('fn', parent=styles['Normal'], fontSize=9, textColor=LIGHT_GRAY, fontName='Helvetica-Oblique', spaceAfter=8)
footer_style = ParagraphStyle('fo', parent=styles['Normal'], fontSize=9, textColor=LIGHT_GRAY, fontName='Helvetica')


def summary_box():
    lbl = ParagraphStyle('lbl', parent=normal_style, fontSize=8, textColor=LIGHT_GRAY, leading=10, spaceAfter=2)
    val = ParagraphStyle('val', parent=normal_style, fontSize=10, textColor=DARK, leading=13, fontName='Helvetica-Bold')
    def cell(label, value):
        return [Paragraph(label, lbl), Paragraph(value, val)]
    data = [
        [cell("MVP READY", "Week 5"), cell("TOTAL INVESTMENT", "$13,500"), cell("TEAM", "Dev / Design / PM / QA")],
        [cell("PRODUCTION GRADE", "Week 14"), cell("MONTHLY RATE", "$4,500 / month"), cell("CADENCE", "1 to 3 features / day")],
        [cell("TOTAL DURATION", "3 months + buffer"), cell("BUFFER", "2 weeks built in"), cell("CONTRACT", "3 month fixed term")],
    ]
    t = Table(data, colWidths=[2.25*inch, 2.25*inch, 2.25*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BG_LIGHT),
        ('TEXTCOLOR', (0, 0), (-1, -1), DARK),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('TOPPADDING', (0, 0), (-1, -1), 12),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
        ('BORDER', (0, 0), (-1, -1), 0),
    ]))
    return t


def gantt():
    drawing = Drawing(6.5*inch, 2.7*inch)
    drawing.add(String(0, 2.5*inch, "Project Timeline and Phases", fontName='Helvetica-Bold', fontSize=12, fillColor=DARK))
    y_start = 2.05*inch
    x_start = 1.1*inch
    x_end = 6.4*inch
    drawing.add(Line(x_start, y_start, x_end, y_start, strokeColor=LIGHT_GRAY, strokeWidth=1))
    weeks_total = 14
    px = (x_end - x_start) / weeks_total
    for w in range(0, weeks_total + 1, 2):
        x = x_start + (w * px)
        drawing.add(Line(x, y_start - 0.05*inch, x, y_start + 0.05*inch, strokeColor=LIGHT_GRAY, strokeWidth=0.5))
        drawing.add(String(x - 0.08*inch, y_start + 0.12*inch, f"W{w}", fontName='Helvetica', fontSize=8, fillColor=LIGHT_GRAY))
    phases = [
        ("Onboard", 0, 1, SLATE),
        ("Phase 1", 1, 5, ACCENT),
        ("Phase 2", 5, 9, TEAL),
        ("Phase 3", 9, 12, ORANGE),
        ("Buffer", 12, 14, HexColor("#A855F7")),
    ]
    bh = 0.22*inch
    bs = 0.4*inch
    for i, (name, s, e, c) in enumerate(phases):
        y = y_start - (i + 1) * bs
        x1 = x_start + (s * px)
        x2 = x_start + (e * px)
        drawing.add(Rect(x1, y - bh/2, x2 - x1, bh, fillColor=c, strokeColor=c, strokeWidth=0.5))
        drawing.add(String(0, y - 0.04*inch, name, fontName='Helvetica-Bold', fontSize=8, fillColor=DARK))
    bottom_y = y_start - (len(phases) + 0.5) * bs
    mvp_x = x_start + (5 * px)
    drawing.add(Line(mvp_x, bottom_y, mvp_x, y_start + 0.3*inch, strokeColor=ACCENT, strokeWidth=1.5, strokeDashArray=[4, 3]))
    drawing.add(String(mvp_x - 0.3*inch, y_start + 0.35*inch, "MVP W5", fontName='Helvetica-Bold', fontSize=9, fillColor=ACCENT))
    prod_x = x_start + (14 * px)
    drawing.add(Line(prod_x, bottom_y, prod_x, y_start + 0.3*inch, strokeColor=DARK, strokeWidth=1.5, strokeDashArray=[4, 3]))
    drawing.add(String(prod_x - 0.4*inch, y_start + 0.35*inch, "PROD W14", fontName='Helvetica-Bold', fontSize=9, fillColor=DARK))
    return drawing


def investment_table():
    cs = ParagraphStyle('ic', parent=normal_style, fontSize=9, leading=11)
    csb = ParagraphStyle('icb', parent=cs, fontName='Helvetica-Bold')
    csh = ParagraphStyle('ich', parent=cs, fontName='Helvetica-Bold', textColor=white)
    data = [
        [Paragraph("Billing Period", csh), Paragraph("Monthly Rate", csh), Paragraph("Scope Covered", csh), Paragraph("Cost", csh)],
        [Paragraph("Month 1", cs), Paragraph("$4,500", cs), Paragraph("Phase 1: Unified Client Portal (MVP at W5)", cs), Paragraph("$4,500", cs)],
        [Paragraph("Month 2", cs), Paragraph("$4,500", cs), Paragraph("Phase 2: LMS Integration", cs), Paragraph("$4,500", cs)],
        [Paragraph("Month 3", cs), Paragraph("$4,500", cs), Paragraph("Phase 3: CRM &harr; LMS Sync + 2 week Buffer", cs), Paragraph("$4,500", cs)],
        [Paragraph("Onboarding (5 to 7 days)", cs), Paragraph("Included", cs), Paragraph("Pre kickoff", cs), Paragraph("$0", cs)],
        [Paragraph("Total (3 months flat)", csb), Paragraph("", csb), Paragraph("", csb), Paragraph("$13,500", csb)],
    ]
    t = Table(data, colWidths=[1.3*inch, 1.0*inch, 3.1*inch, 1.0*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), DARK),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('ALIGN', (3, 1), (3, -1), 'RIGHT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('FONTNAME', (0, -1), (-1, -1), 'Helvetica-Bold'),
        ('BACKGROUND', (0, -1), (-1, -1), BG_LIGHT),
        ('TEXTCOLOR', (0, -1), (-1, -1), DARK),
        ('TOPPADDING', (0, 0), (-1, -1), 7),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 7),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('GRID', (0, 0), (-1, -1), 0.5, LIGHT_GRAY),
    ]))
    return t


def approach_table():
    cs = ParagraphStyle('ac', parent=normal_style, fontSize=9, leading=11)
    csh = ParagraphStyle('ach', parent=cs, fontName='Helvetica-Bold', textColor=white)
    csb = ParagraphStyle('acb', parent=cs, fontName='Helvetica-Bold')
    data = [
        [Paragraph("Approach", csh), Paragraph("Time", csh), Paragraph("Cost", csh), Paragraph("Risk", csh)],
        [Paragraph("Custom CRM + custom LMS from scratch", cs), Paragraph("6 to 8 months", cs), Paragraph("$30K to $45K", cs), Paragraph("High (rebuilds solved problems)", cs)],
        [Paragraph("Integration first (recommended)", csb), Paragraph("3 months + buffer", csb), Paragraph("$13,500", csb), Paragraph("Low (proven tools, focused build)", csb)],
        [Paragraph("Pure white label, no portal", cs), Paragraph("1 month", cs), Paragraph("$4,500", cs), Paragraph("High (fragmented client experience)", cs)],
    ]
    t = Table(data, colWidths=[2.3*inch, 1.2*inch, 1.2*inch, 1.7*inch])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), DARK),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 7),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 7),
        ('LEFTPADDING', (0, 0), (-1, -1), 7),
        ('RIGHTPADDING', (0, 0), (-1, -1), 7),
        ('GRID', (0, 0), (-1, -1), 0.5, LIGHT_GRAY),
        ('BACKGROUND', (0, 2), (-1, 2), BG_LIGHT),
        ('FONTNAME', (0, 2), (-1, 2), 'Helvetica-Bold'),
    ]))
    return t


story = []

story.append(Paragraph("Symmetry AI Solutions: Unified Client Portal", title_style))
story.append(Paragraph("Prepared for Joseph Moore | June 2026",
    ParagraphStyle('s', parent=styles['Normal'], fontSize=10, textColor=LIGHT_GRAY, fontName='Helvetica')))
story.append(Spacer(1, 0.2*inch))

story.append(summary_box())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "Resource allocation is fully flexible. You can add resources at any time to compress timelines or scale down once you are in steady state.",
    flex_note_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Overview", heading2_style))
story.append(Paragraph(
    "Symmetry helps business owners increase enterprise value through AI-driven automation and strategic operations, with a goal of lifting client exit multiples to 3 to 5x EBITDA. To deliver that promise at scale, you need a single branded client experience that combines CRM, automation, and education.",
    body_style))
story.append(Paragraph(
    "The proposal below is optimized for cost, time, and resources. Instead of building a custom CRM and LMS from scratch (~6 to 8 months and $30K+), Tempo wraps your existing tools (WordPress + High Level) and a white-labeled LMS in a unified, branded client portal. Your clients see one product. Behind the scenes, three best-in-class tools handle their lane.",
    body_style))
story.append(Paragraph(
    "Total investment for the full scope (3 phases + 2 week buffer for testing, bug fixes, and revisions) is $13,500, billed at $4,500 per month over 3 months. Onboarding (5 to 7 days) is not billed. You own 100 percent of the portal IP. This engagement is structured as a 3 month fixed term contract (not an annualized agreement), so there is no longer term commitment beyond the 3 months.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Why Integration First (and Not Custom)", heading2_style))
story.append(approach_table())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "The build only covers the layer that actually differentiates Symmetry: the unified portal, the data flow between systems, and the enterprise value scorecard. Everything that is already solved (CRM, course delivery, automation) stays on the proven tools you and your clients are already paying for.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("The Tempo Software Advantage", heading2_style))
story.append(Paragraph(
    "Every Agent+ build runs on Tempo, our proprietary AI-native design and development platform. The team designs directly in production React (no Figma to code handoff), ships features faster than a traditional studio, and maintains a single source of truth across design, code, docs, and tasks.",
    body_style))
story.append(Paragraph(
    "You get full access to the Tempo workspace from day 1. Real-time visibility into every design iteration, code change, sprint plan, and shipped feature. Leave comments, review in flight, use the platform yourself. When the engagement ends, the workspace stays with you.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("The Team", heading2_style))
story.append(Paragraph(
    "Senior dev team backed by Y Combinator, 200K+ users on our core product. Dedicated team includes a senior full stack developer, a senior product designer, a product manager, and a dedicated QA. AI-enabled throughout. Guaranteed cadence of 1 to 3 production grade features designed, developed, and shipped per day.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(gantt())
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Investment Breakdown", heading2_style))
story.append(investment_table())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "Third party costs (pass through, paid directly by Symmetry): LearnDash ~$199/year OR Thinkific Plus ~$199/month. High Level (already in use, ~$97 to $297/month). Hosting via Vercel + Supabase ~$25 to $50/month.",
    flex_note_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Investment Options", heading2_style))
story.append(Paragraph("1. <b>Month 1 only ($4,500):</b> ship the MVP, decide on continuing after seeing the portal live.", body_style))
story.append(Paragraph("2. <b>Months 1 + 2 ($9,100):</b> portal + LMS live and integrated.", body_style))
story.append(Paragraph("3. <b>Full 3 month engagement ($13,500, recommended):</b> complete integrated platform + 2 week buffer for testing, bug fixes, and revisions.", body_style))
story.append(Paragraph("<b>Add resources to go faster:</b> any of the above can be accelerated by layering in a second developer or designer at $4,500/month each.", body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Phase Breakdown", heading2_style))

phases_data = [
    ("Phase 1: Unified Client Portal (Weeks 1 to 5, MVP at W5)", [
        "Branded client portal at a Symmetry domain, designed in the Symmetry look and feel",
        "Single sign on across WordPress, High Level, and the LMS (one login for clients)",
        "Dashboard showing each client's CRM stage, course progress, and key business metrics",
        "Role based access: client view vs admin/coach view",
        "Mobile responsive throughout",
        "Branded transactional email templates (welcome, password reset, key notifications)",
    ]),
    ("Phase 2: LMS Integration (Weeks 6 to 9)", [
        "White label setup of LearnDash or Thinkific (recommendation made during onboarding)",
        "Course authoring template optimized for Symmetry's enterprise value methodology",
        "Enrollment flow tied to High Level deal stages (course unlocks on stage change)",
        "Certificate issuance on course completion",
        "Drip content scheduling and video hosting included via the LMS platform",
        "LMS branding fully matched to portal so clients never see a third party logo",
    ]),
    ("Phase 3: CRM ↔ LMS Sync + Enterprise Value Scorecard (Weeks 10 to 12)", [
        "Two way data sync: High Level contacts ↔ LMS users, kept current in real time",
        "Event triggers: course completion fires High Level automations (next stage, follow up email, etc.)",
        "Enterprise value scorecard: dashboard view of each client's progress toward higher exit multiples",
        "Reporting: which clients are engaged, which need re engagement, which are progressing fastest",
        "Admin tooling: bulk enrollments, segment by stage, export to CSV",
        "Automated nudges for inactive clients (configurable via High Level)",
    ]),
    ("Buffer Phase: Testing, Bug Fixes, Revisions (Weeks 13 to 14)", [
        "End to end QA across the full portal, LMS, and CRM sync flows",
        "User acceptance testing with a small group of Symmetry clients (3 to 5 testers)",
        "Bug fixes uncovered during UAT",
        "Visual and copy revisions based on real client feedback",
        "Performance tuning and load testing for expected client volume",
        "Final documentation handoff: codebase, infra, runbooks, admin guide",
    ]),
]

for phase_title, items in phases_data:
    story.append(Paragraph(phase_title, phase_heading_style))
    for item in items:
        story.append(Paragraph(f"• {item}", body_style))
    story.append(Spacer(1, 0.1*inch))

story.append(Spacer(1, 0.1*inch))

story.append(Paragraph("Tech Stack", heading2_style))
story.append(Paragraph(
    "Frontend: Next.js with Tailwind CSS, fully branded as Symmetry. Backend, database, auth: Supabase. Hosting on Vercel. CRM and automation: High Level (existing). LMS: LearnDash or Thinkific (white labeled, recommendation made during onboarding based on course volume and price sensitivity). Marketing site: WordPress (existing). Integrations via Make.com or native APIs depending on event volume. The entire build runs on Tempo, our proprietary design and development platform, which Symmetry has full access to from day 1.",
    body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("What Is Not in the Initial Build (and Why)", heading2_style))
story.append(Paragraph(
    "The scope above is the highest leverage version of the platform. A few items are intentionally left out to keep cost and timeline tight. Each is explained below so you can decide if any should be added back in.",
    body_style))
deferred = [
    "<b>Custom CRM from scratch:</b> not in scope. High Level already does pipelines, automation, SMS/email. Replacing it would add 3+ months and $15K+ without meaningful improvement for Symmetry's clients.",
    "<b>Custom LMS from scratch:</b> not in scope. LearnDash and Thinkific give you SCORM, certificates, drip content, and video hosting out of the box. Custom = $15K+ on its own with no differentiation for your use case.",
    "<b>Native mobile apps (iOS / Android):</b> not in scope. The responsive web portal covers mobile reading and course consumption. Native apps would be a separate engagement post launch if usage data justifies it.",
    "<b>Direct integrations with accounting / payroll / valuation tools:</b> not in scope. If individual clients need this, we can scope a Phase 4 once you know which tools matter most.",
]
for item in deferred:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("Items to Align on at Kickoff", heading2_style))
flag = [
    "<b>LMS choice (LearnDash vs Thinkific):</b> Thinkific is faster to set up and more polished out of the box, LearnDash is cheaper at scale and more customizable. We recommend during onboarding based on your course volume and client price sensitivity.",
    "<b>Single sign on provider:</b> we'll align on whether to use High Level's auth as the source of truth or Supabase. Either works, the choice affects the data sync direction.",
    "<b>Enterprise value scorecard methodology:</b> Phase 3 includes the scorecard, but we need your exact framework (which KPIs lift EBITDA multiples) to build the metrics correctly.",
    "<b>Brand assets:</b> Symmetry logo, color palette, typography, any existing brand guidelines. If none exist, the designer creates them as part of Phase 1.",
]
for item in flag:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.15*inch))

story.append(Paragraph("What We Need From You", heading2_style))
needs = [
    "Weekly 30 minute sync with the team",
    "Async review of new features within 24 hours during the build phase",
    "Brand assets and access to existing WordPress + High Level accounts",
    "1 designated decision maker on your side",
    "Sample course content for LMS template design",
]
for item in needs:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.2*inch))

story.append(Paragraph("Next Steps", heading2_style))
story.append(Paragraph(
    "If this is interesting, let's hop on a quick call to walk through the proposal and a set of mocked up screens for the platform. Happy to find time that works.",
    body_style))
story.append(Spacer(1, 0.25*inch))

story.append(Paragraph(
    "This proposal is valid for 30 days and subject to the terms of our Standard Development Agreement.",
    footer_style))

doc.build(story)
print(f"PDF generated: {OUTPUT}")

"""
Casino Floor Navigator — Project Proposal PDF
Prepared for Don Marso
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor, black, white
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether
from reportlab.graphics.shapes import Drawing, Rect, Line, String
import os

output_dir = "/Users/harrypencer/Desktop/TEST/outputs"
os.makedirs(output_dir, exist_ok=True)
OUTPUT = f"{output_dir}/Casino Floor Navigator Project Proposal.pdf"

# Colors
DARK = HexColor("#1E293B")
ACCENT = HexColor("#2563EB")
BODY = HexColor("#374151")
LIGHT_GRAY = HexColor("#94A3B8")
BG_LIGHT = HexColor("#F1F5F9")
TEAL = HexColor("#0891B2")
ORANGE = HexColor("#EA580C")
PURPLE = HexColor("#A855F7")
SLATE = HexColor("#64748B")

doc = SimpleDocTemplate(
    OUTPUT, pagesize=letter,
    rightMargin=0.75*inch, leftMargin=0.75*inch,
    topMargin=0.75*inch, bottomMargin=0.75*inch
)

styles = getSampleStyleSheet()

title_style = ParagraphStyle('CustomTitle', parent=styles['Heading1'],
    fontSize=24, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=6, alignment=0)
heading2_style = ParagraphStyle('CustomHeading2', parent=styles['Heading2'],
    fontSize=14, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=8, spaceBefore=12, alignment=0, keepWithNext=True)
body_style = ParagraphStyle('CustomBody', parent=styles['BodyText'],
    fontSize=10, textColor=BODY, fontName='Helvetica', spaceAfter=4, alignment=4, leading=13)
normal_style = ParagraphStyle('Normal', parent=styles['Normal'],
    fontSize=10, textColor=BODY, fontName='Helvetica', alignment=0)
phase_heading_style = ParagraphStyle('PhaseHeading', parent=styles['Heading3'],
    fontSize=11, textColor=DARK, fontName='Helvetica-Bold', spaceAfter=6, spaceBefore=8)
flex_note_style = ParagraphStyle('FlexNote', parent=styles['Normal'],
    fontSize=9, textColor=LIGHT_GRAY, fontName='Helvetica-Oblique', spaceAfter=8)
footer_style = ParagraphStyle('Footer', parent=styles['Normal'],
    fontSize=9, textColor=LIGHT_GRAY, fontName='Helvetica', alignment=0)

def create_summary_box():
    label_style = ParagraphStyle('SumLabel', parent=styles['Normal'],
        fontSize=8, textColor=LIGHT_GRAY, fontName='Helvetica-Bold', leading=11, spaceAfter=2)
    value_style = ParagraphStyle('SumValue', parent=styles['Normal'],
        fontSize=11, textColor=DARK, fontName='Helvetica-Bold', leading=14)

    def cell(label, value):
        return [Paragraph(label.upper(), label_style), Paragraph(value, value_style)]

    summary_data = [
        [cell("MVP Ready", "Week 8 (Day 60)"),
         cell("Total Investment", "$13,500"),
         cell("Team", "Full pod, included")],
        [cell("Production Grade", "Week 12 (Day 90)"),
         cell("Monthly Rate", "$4,500/mo"),
         cell("Dev + Designer", "AI-enabled")],
        [cell("Total Duration", "3 months"),
         cell("Engagement", "Month-to-month"),
         cell("PM + Manual QA", "Included")]
    ]
    summary_table = Table(summary_data, colWidths=[2.33*inch, 2.33*inch, 2.33*inch])
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BG_LIGHT),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 14),
        ('RIGHTPADDING', (0, 0), (-1, -1), 14),
        ('TOPPADDING', (0, 0), (-1, -1), 12),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 12),
    ]))
    return summary_table

def create_gantt_chart():
    drawing = Drawing(7.0*inch, 2.6*inch)
    drawing.add(String(0, 2.4*inch, "Project Timeline and Phases",
                       fontName='Helvetica-Bold', fontSize=12, fillColor=DARK))
    y_start = 2.0*inch
    x_start = 1.6*inch
    x_end = 7.0*inch
    drawing.add(Line(x_start, y_start, x_end, y_start, strokeColor=LIGHT_GRAY, strokeWidth=1))

    weeks_total = 12
    px_per_week = (x_end - x_start) / weeks_total

    for week in range(0, weeks_total + 1, 2):
        x = x_start + (week * px_per_week)
        drawing.add(Line(x, y_start - 0.05*inch, x, y_start + 0.05*inch,
                         strokeColor=LIGHT_GRAY, strokeWidth=0.5))
        drawing.add(String(x - 0.08*inch, y_start + 0.12*inch, f"W{week}",
                           fontName='Helvetica', fontSize=8, fillColor=LIGHT_GRAY))

    phases = [
        ("Phase 1: Patron MVP", 0, 8, ACCENT),
        ("Phase 2: Ops CMS", 6, 10, TEAL),
        ("Phase 3: Production", 9, 12, ORANGE),
    ]

    bar_height = 0.24*inch
    bar_spacing = 0.46*inch

    for i, (phase_name, start, end, color) in enumerate(phases):
        y = y_start - (i + 1) * bar_spacing
        x1 = x_start + (start * px_per_week)
        x2 = x_start + (end * px_per_week)
        rect = Rect(x1, y - bar_height/2, x2 - x1, bar_height,
                     fillColor=color, strokeColor=color, strokeWidth=0.5)
        drawing.add(rect)
        drawing.add(String(0.0*inch, y - 0.04*inch, phase_name,
                           fontName='Helvetica-Bold', fontSize=9, fillColor=DARK))

    mvp_week = 8
    mvp_x = x_start + (mvp_week * px_per_week)
    bottom_y = y_start - (len(phases) + 0.5) * bar_spacing
    drawing.add(Line(mvp_x, bottom_y, mvp_x, y_start + 0.3*inch,
                     strokeColor=ACCENT, strokeWidth=1.5, strokeDashArray=[4, 3]))
    drawing.add(String(mvp_x - 0.3*inch, y_start + 0.35*inch,
                       f"MVP W{mvp_week}", fontName='Helvetica-Bold', fontSize=9, fillColor=ACCENT))

    prod_week = weeks_total
    prod_x = x_start + (prod_week * px_per_week)
    drawing.add(Line(prod_x, bottom_y, prod_x, y_start + 0.3*inch,
                     strokeColor=DARK, strokeWidth=1.5, strokeDashArray=[4, 3]))
    drawing.add(String(prod_x - 0.4*inch, y_start + 0.35*inch,
                       f"PROD W{prod_week}", fontName='Helvetica-Bold', fontSize=9, fillColor=DARK))

    return drawing

def create_investment_table():
    cell_body = ParagraphStyle('CellBody', parent=styles['Normal'],
        fontSize=10, textColor=BODY, fontName='Helvetica', leading=12)
    cell_bold = ParagraphStyle('CellBold', parent=styles['Normal'],
        fontSize=10, textColor=DARK, fontName='Helvetica-Bold', leading=12)
    cell_header = ParagraphStyle('CellHead', parent=styles['Normal'],
        fontSize=10, textColor=white, fontName='Helvetica-Bold', leading=12)

    investment_data = [
        [Paragraph("Resource", cell_header), Paragraph("Monthly Rate", cell_header),
         Paragraph("Duration", cell_header), Paragraph("Cost", cell_header)],
        [Paragraph("Agent+ Pod (Senior Dev, Senior Designer, Senior PM, Manual QA)", cell_body),
         Paragraph("$4,500/mo", cell_body),
         Paragraph("3 months", cell_body),
         Paragraph("$13,500", cell_body)],
        [Paragraph("Total", cell_bold), Paragraph("", cell_bold),
         Paragraph("", cell_bold), Paragraph("$13,500", cell_bold)]
    ]
    investment_table = Table(investment_data, colWidths=[3.0*inch, 1.3*inch, 1.3*inch, 1.4*inch])
    investment_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), DARK),
        ('BACKGROUND', (0, -1), (-1, -1), BG_LIGHT),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('TOPPADDING', (0, 0), (-1, -1), 10),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 10),
        ('LEFTPADDING', (0, 0), (-1, -1), 10),
        ('RIGHTPADDING', (0, 0), (-1, -1), 10),
        ('GRID', (0, 0), (-1, -1), 0.5, LIGHT_GRAY),
    ]))
    return investment_table

story = []

# --- Title ---
story.append(Paragraph("Casino Floor Navigator Project Proposal", title_style))
story.append(Paragraph("Prepared for Don Marso", ParagraphStyle(
    'Subtitle', parent=styles['Normal'], fontSize=10, textColor=LIGHT_GRAY, fontName='Helvetica'
)))
story.append(Spacer(1, 0.2*inch))

# --- Summary Box ---
story.append(create_summary_box())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "Resource allocation is variable and we are flexible with your requests. "
    "Team composition can be adjusted based on project needs.",
    flex_note_style
))
story.append(Spacer(1, 0.2*inch))

# --- Overview ---
story.append(Paragraph("Overview", heading2_style))
story.append(Paragraph(
    "Casino Floor Navigator is a B2B SaaS mobile app sold to casino operators and given to patrons as a "
    "retention and experience tool. The product lets visitors quickly find their way to amenities, food, "
    "high-stakes areas, and specific machines on the casino floor through an interactive interior map and "
    "universal search. It removes a real pain point for regulars: when slot machines get moved or replaced, "
    "the app keeps them oriented and shows new and old machine number mappings.",
    body_style
))
story.append(Paragraph(
    "The beachhead is a casino in Madison, Wisconsin where Don has direct relationships with management. "
    "That access is the wedge: it unlocks the floor plan data, machine inventory, and operator buy-in required "
    "to make the first version real. Once proven there, the app is positioned for multi-casino rollout, where "
    "each new casino requires similar operator-side approval and data integration.",
    body_style
))
story.append(Paragraph(
    "Tempo proposes a dedicated Agent+ pod (senior developer, senior designer, PM, and dedicated Manual QA), "
    "fully AI-enabled, shipping 1 to 3 production-grade features per day. Total engagement is 3 months at "
    "$4,500/mo flat, all-inclusive, with the patron-facing MVP ready by end of Month 2 and a production-grade "
    "build (patron app + casino ops CMS) by end of Month 3.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Your PM ---
story.append(Paragraph("Your PM", heading2_style))
story.append(Paragraph(
    "You'll be paired with one of our senior PMs, who will own day-to-day coordination, sprint planning, "
    "QA acceptance, and weekly status updates. The PM works as a single point of contact across the dev, "
    "design, and QA team, so you only need one Slack channel and one weekly call to stay aligned.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- The Team ---
story.append(Paragraph("The Team", heading2_style))
story.append(Paragraph(
    "We're an AI-enabled development shop. Our developers use Claude Code to accelerate implementation "
    "and our designers use Tempo for faster design iteration. This means we ship more with a lean team "
    "than a traditional agency.",
    body_style
))
story.append(Paragraph(
    "Your pod is one senior full-stack developer, one senior product designer, one senior PM, and one dedicated "
    "Manual QA. All four are AI-enabled and target 1 to 3 production-grade features shipped per working day "
    "during active sprints. Designs are reviewed before implementation, code is reviewed before merge, and QA "
    "tests every feature on-device before sign-off.",
    body_style
))
story.append(Paragraph(
    "The engagement runs month-to-month. Resource composition can flex based on which phase we're in (designer "
    "and dev heavy through MVP, QA heavier near production hardening), and you have full visibility into where "
    "the team's time is going at any point.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Gantt Chart ---
story.append(create_gantt_chart())
story.append(Spacer(1, 0.2*inch))

# --- Proposed MVP Date ---
story.append(Paragraph("Proposed MVP Date: End of Month 2 (~Day 60)", heading2_style))
story.append(Paragraph(
    "The patron-facing MVP ships by end of Week 8 from kickoff. At that point you'll have a functional iOS and "
    "Android app with the full Madison casino floor mapped, all amenities and machines plotted, universal search, "
    "and routing. This is the version you can put in patrons' hands at the Madison casino and start gathering "
    "real-world feedback while the team continues on the operator-side CMS and production hardening.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Phase Breakdown ---
story.append(Paragraph("Phase Breakdown", heading2_style))

phases_data = [
    ("Phase 1: Patron MVP (Weeks 1 to 8)", [
        "Indoor map base built on uploaded floor plan of the Madison casino, with custom Mapbox styling for the casino interior",
        "Restroom locator: every men's and women's restroom plotted, with one-tap routing",
        "Entrance and exit map: main entrance plus all exits, with closest-exit detection",
        "High-stakes area locator: dedicated map layer and routing for the high-stakes floor",
        "Machine-by-machine locator: every slot machine plotted by machine number",
        "Machine lifecycle handling: new machines auto-appear, replaced machines show old number to new number mapping so regulars don't get lost",
        "Food locator with cuisine type filter (Mexican, all-you-can-eat, burgers, etc) and quick search",
        "Universal search: one search bar across machines, food, amenities, with routing on selection",
        "Branded mobile app for iOS and Android, deployable via TestFlight and Google Play internal testing",
        "Backend data model in Supabase ready to accept casino-side data updates in Phase 2",
    ]),
    ("Phase 2: Casino-side Admin CMS (Weeks 6 to 10)", [
        "Web-based admin CMS for casino ops staff to manage everything in the app",
        "Bulk import of machine inventory (machine number, type, location coordinates)",
        "Drag-and-drop machine repositioning on the floor plan when machines get moved",
        "Machine replacement workflow: mark a machine as retired, link to its replacement, app shows the mapping to patrons automatically",
        "Food and amenity management: add, edit, archive food spots, cuisine tags, and amenity points",
        "Multi-user access with role-based permissions (admin, editor, viewer) for the casino ops team",
        "Basic usage analytics: most-searched machines, top routes, peak usage windows, patron engagement",
        "Live preview of patron app changes before publishing",
    ]),
    ("Phase 3: Production Hardening + Multi-Casino Prep (Weeks 9 to 12)", [
        "Production hardening: error monitoring, crash reporting, performance profiling for both patron app and CMS",
        "Load testing for search, routing, and the live map sync layer",
        "App Store and Google Play submission, including review prep and asset packs",
        "Multi-tenant architecture: scoped data per casino, ready for second and third casino onboarding without re-architecting",
        "Casino onboarding playbook: floor plan ingestion process, machine data import flow, training docs for casino ops staff",
        "Documentation and handover materials for ongoing operations",
    ]),
]

for phase_title, items in phases_data:
    story.append(Paragraph(phase_title, phase_heading_style))
    for item in items:
        story.append(Paragraph(f"• {item}", body_style))
    story.append(Spacer(1, 0.1*inch))

story.append(Spacer(1, 0.1*inch))

# --- Investment ---
story.append(Paragraph("Investment Breakdown", heading2_style))
story.append(create_investment_table())
story.append(Spacer(1, 0.08*inch))
story.append(Paragraph(
    "Resource allocation is variable and we are flexible with your requests. "
    "Team composition can be adjusted based on project needs.",
    flex_note_style
))
story.append(Paragraph(
    "Third-party costs (Mapbox usage, Supabase, App Store and Google Play developer accounts) are billed "
    "directly to your account and not included in the monthly Tempo rate. Estimated combined third-party "
    "costs run $50 to $150/month at MVP scale.",
    flex_note_style
))
story.append(Spacer(1, 0.15*inch))

# --- Tech Stack ---
story.append(Paragraph("Tech Stack", heading2_style))
story.append(Paragraph(
    "Mobile: React Native for a shared iOS and Android codebase, with native modules where needed for "
    "performant indoor routing. Backend: Supabase as the primary backend (Postgres, auth, realtime "
    "subscriptions for live map updates so machine moves reflect instantly). Mapping: Mapbox for the "
    "indoor map rendering, custom styling, and routing layer, with the casino floor plan ingested as a "
    "custom tile source. Admin CMS: a Next.js web app shipped alongside the mobile app, hosted on Vercel, "
    "with shared authentication and data model via Supabase. Distribution: TestFlight (iOS) and Google "
    "Play internal testing through the MVP, then public release to the App Store and Google Play.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Deferred Items ---
story.append(Paragraph("Deferred Items (Post Pilot)", heading2_style))
deferred_items = [
    "<b>Real-time gambling data:</b> live machine status (in use, jackpot hit, payout rates) is deferred because it requires direct integration with the casino's slot management system, which is a separate scoping conversation per casino vendor.",
    "<b>Loyalty / players club integration:</b> linking the app to the casino's existing loyalty program is high value but requires per-casino API work and brand approval. Better scoped post-MVP once one casino is live.",
    "<b>In-app payments and ordering:</b> ordering food, drinks, or chips from the map is an obvious extension but adds payments compliance, point-of-sale integrations, and operational training. Deferred to keep MVP focused.",
]
for item in deferred_items:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.15*inch))

# --- Items to Flag ---
story.append(Paragraph("Items to Flag", heading2_style))
flags = [
    "<b>Casino data access and permissions:</b> the single largest risk is operator-side approval to use the casino's floor plan and machine inventory data. Your relationships in Madison are the unlock here. We'll need a signed go-ahead from casino management before Phase 1 sprint start, ideally with a named point of contact on their side.",
    "<b>Floor plan acquisition:</b> usable floor plans need to be in CAD, PDF, or high-resolution image format. If the casino only has paper or low-quality versions, we'll need an extra few days at the start of Phase 1 to digitize them. Worth confirming format with the casino as soon as possible.",
    "<b>Machine inventory data:</b> Phase 1 assumes we can get a starting machine inventory (number, location, type) as a CSV or spreadsheet from the casino ops team. If that doesn't exist, the casino will need to do a manual floor walk to build it, which is feasible but adds time on their side.",
    "<b>Regulatory considerations:</b> gambling-adjacent apps can have App Store and Google Play review friction. Because this app doesn't facilitate gambling itself (purely wayfinding and amenity discovery), we expect smooth review, but we'll prepare review notes proactively in case the stores ask questions.",
]
for item in flags:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.2*inch))

# --- Next Steps ---
story.append(Paragraph("Next Steps", heading2_style))
next_steps = [
    "Sign the contract and complete onboarding (1 to 2 business days).",
    "Confirm casino-side go-ahead with the Madison operator, including floor plan format and machine inventory availability.",
    "Kickoff call with the full pod to align on Phase 1 scope, brand direction for the patron app, and casino ops contact for ongoing data questions.",
    "Week 1 sprint planning, with the first internal demo at end of Week 1 and ongoing weekly demos thereafter.",
    "End of Week 8: patron MVP delivered, ready for live use at the Madison casino.",
]
for i, step in enumerate(next_steps, 1):
    story.append(Paragraph(f"{i}. {step}", body_style))
story.append(Spacer(1, 0.25*inch))

story.append(Paragraph(
    "This proposal is valid for 30 days and subject to the terms of our Standard Development Agreement.",
    footer_style
))

doc.build(story)
print(f"PDF generated successfully: {OUTPUT}")

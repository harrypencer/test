"""
Brick City Night Forces Project Proposal — PDF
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
OUTPUT = f"{output_dir}/Brick City Night Forces Project Proposal.pdf"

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
        [cell("MVP Ready", "Week 4 (Day 30)"),
         cell("Total Investment", "$13,500"),
         cell("Team", "Full pod, included")],
        [cell("Production Grade", "Week 12 (Day 90)"),
         cell("Monthly Rate", "$4,500/mo"),
         cell("Dev + Designer", "AI-enabled")],
        [cell("Total Duration", "3 months"),
         cell("Engagement", "60-day notice"),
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
    x_start = 1.6*inch  # leave more room on the left for phase labels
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
        ("Phase 1: MVP Wedge", 0, 4, ACCENT),
        ("Phase 2: Voice + Modes", 4, 8, TEAL),
        ("Phase 3: Production", 8, 12, ORANGE),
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

    mvp_week = 4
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
story.append(Paragraph("Brick City Night Forces Project Proposal", title_style))
story.append(Paragraph("Prepared for Johnny Edwards, Brick City Night Forces LLC", ParagraphStyle(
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
    "Brick City Night Forces is building a mobile-first weather operations app for storm chasing teams "
    "and sideline event safety crews. The product gives field operators live GPS visibility on their vehicles "
    "(Alpha and Bravo), one-tap incident reporting (Funnel, Wall Cloud, Hail Size), NWS warnings and radar "
    "overlays, offline-capable maps, and a branded text-to-speech alert system tuned to Brick City's identity.",
    body_style
))
story.append(Paragraph(
    "Two distinct modes are planned: a Chase Mode for storm operations and a Stadium Mode for sideline weather "
    "alerts at outdoor sporting events. The same core platform serves both, with a persona switch in settings "
    "that adjusts the voice tone, alert language, and data emphasis for each context.",
    body_style
))
story.append(Paragraph(
    "Tempo proposes a dedicated Agent+ pod (senior developer, senior designer, PM, and dedicated Manual QA), "
    "fully AI-enabled, shipping 1 to 3 production-grade features per day. Total engagement is 3 months at "
    "$4,500/mo flat, all-inclusive, with the MVP wedge ready by end of Month 1 and production-grade build by end of Month 3.",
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
    "The engagement runs month-to-month with a 60-day termination notice. Resource composition can flex based "
    "on which phase we're in (e.g. designer-heavy early, QA-heavy near production hardening), and you have "
    "full visibility into where the team's time is going at any point.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Gantt Chart ---
story.append(create_gantt_chart())
story.append(Spacer(1, 0.2*inch))

# --- Proposed MVP Date ---
story.append(Paragraph("Proposed MVP Date: End of Month 1 (~Day 30)", heading2_style))
story.append(Paragraph(
    "The MVP wedge ships by end of Week 4 from kickoff. At that point you'll have a functional, Brick City "
    "branded mobile app with live GPS tracking of Alpha and Bravo, one-tap field reporting, NWS warnings, "
    "and radar overlay running end-to-end on iOS and Android. This is the version you can take into the field "
    "during active weather without waiting for the full feature set.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Phase Breakdown ---
story.append(Paragraph("Phase Breakdown", heading2_style))

phases_data = [
    ("Phase 1: MVP Wedge (Weeks 1 to 4)", [
        "Live GPS tracking of Alpha and Bravo vehicles on a shared map view",
        "Leopard-branded vehicle pins, team logos, and call-sign labels on the map",
        "One-tap field reporting buttons (Funnel Observed, Wall Cloud, Hail Size, Custom)",
        "Internal database storing all reports with timestamp, location, vehicle, and report type",
        "NWS API integration for live watch and warning polygons",
        "Radar overlay on the main map (high-resolution feed when online)",
        "Brick City visual identity throughout: color palette, leopard mascot, brand voice",
        "iOS and Android builds via React Native, deployable to TestFlight and internal distribution",
    ]),
    ("Phase 2: Voice + Modes (Weeks 5 to 8)", [
        "Offline cache of map tiles for Malvern and surrounding Arkansas counties",
        "Low-bandwidth radar fallback that switches to text updates when high-speed data drops",
        "Native system text-to-speech for mission-critical offline alerts",
        "Custom Leopard voice persona via ElevenLabs for online branded alerts",
        "1-second audio signature (radio chirp + low-frequency growl) before every alert",
        "Chase Mode persona: urgent, data-heavy alerts for storm operations",
        "Stadium Mode persona: clear, broadcast-style alerts for sideline safety use",
        "Persona toggle in settings to switch the app's identity between Alpha, Bravo, and Stadium",
        "playLeopardAlert() wrapper that ties sound effect, voice, and event logging together",
        "Historical analytics dashboard: aggregated reporting and weather pattern analysis across chases",
        "Public sharing features: social media exports, shareable map pins, and live event broadcast pages",
    ]),
    ("Phase 3: Production Scale + Stadium Rollout (Weeks 9 to 12)", [
        "Production hardening: error monitoring, crash reporting, performance profiling",
        "Load testing for the report database and live location sync layer",
        "App Store and Google Play submission, including review prep and asset packs",
        "Multi-team support: scoped data per organization, ready for Stadium Mode B2B onboarding",
        "Admin dashboard for team management, vehicle assignment, and historical report review",
        "User onboarding flow tuned for both Chase Mode and Stadium Mode buyers",
        "Stadium Mode B2B rollout: sales materials, contracting templates, onboarding flow for school athletic departments and event operators",
        "Hardware integrations: dashcam sync, external weather station feeds, Garmin/Iridium satellite comms for true offline operation",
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
    "Third-party costs (ElevenLabs voice credits, Mapbox/Google Maps usage, Supabase/Firebase, App Store and "
    "Google Play developer accounts) are billed directly to Brick City Night Forces LLC and not included in the "
    "monthly Tempo rate. Estimated combined third-party costs run $50 to $200/month at MVP scale.",
    flex_note_style
))
story.append(Spacer(1, 0.15*inch))

# --- Tech Stack ---
story.append(Paragraph("Tech Stack", heading2_style))
story.append(Paragraph(
    "Mobile: React Native for shared iOS and Android codebase, with native modules where needed for GPS "
    "and background location accuracy. Backend: Supabase as the primary backend (Postgres, auth, realtime "
    "subscriptions for live vehicle positions) with Firebase available as a secondary option for specific "
    "real-time sync workloads if performance demands it. Mapping: Mapbox or Google Maps for the map view "
    "and radar overlay layer. Weather data: NWS API for warning polygons and forecast feeds. Voice: native "
    "system TTS for offline mission-critical alerts, ElevenLabs for online branded Leopard voice persona. "
    "Distribution: TestFlight (iOS), Google Play internal testing tracks, and eventual public release to "
    "the App Store and Google Play.",
    body_style
))
story.append(Spacer(1, 0.15*inch))

# --- Items to Flag ---
story.append(Paragraph("Items to Flag", heading2_style))
flags = [
    "<b>NWS API rate limits:</b> the National Weather Service API has usage limits that may need caching or batching at scale. Not a blocker at Phase 1 volumes, but something we'll architect around early so it doesn't bite during heavy weather events.",
    "<b>Background location accuracy:</b> reliable GPS tracking while the app is backgrounded and the phone is in a vehicle requires careful battery and OS-permission handling. We'll build a permissions onboarding flow in Phase 1 to make sure the team has the right settings from day one.",
    "<b>Hardware partnerships:</b> dashcam, weather station, and satellite comms integrations are full scope in Phase 3, but we'll need vendor confirmations (Garmin, Iridium, your existing dashcam provider) lined up by end of Phase 2 to keep the timeline on track.",
]
for item in flags:
    story.append(Paragraph(f"• {item}", body_style))
story.append(Spacer(1, 0.2*inch))

# --- Next Steps ---
story.append(Paragraph("Next Steps", heading2_style))
next_steps = [
    "Sign the contract and complete onboarding (1 to 2 business days).",
    "Kickoff call with the full pod to align on Phase 1 scope, brand assets, and access to your existing leopard mascot, color palette, and call-sign conventions.",
    "Week 1 sprint planning, with the first internal demo at end of Week 1 and ongoing weekly demos thereafter.",
    "End of Week 4: MVP wedge delivered to your phone, ready for use in the field.",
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

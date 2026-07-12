from pathlib import Path

from PIL import Image
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "output" / "pdf"
TMP_DIR = ROOT / "tmp" / "pdfs"
PORTRAIT_SRC = TMP_DIR / "finalCV_original" / "page-1.png"
PORTRAIT_OUT = TMP_DIR / "finalCV_portrait.png"
OUTPUT = OUT_DIR / "finalCV_english.pdf"

RED = colors.HexColor("#B72B3A")
BLACK = colors.HexColor("#111111")
GREY = colors.HexColor("#555555")
LIGHT_GREY = colors.HexColor("#F4F4F4")


def crop_portrait():
    if not PORTRAIT_SRC.exists():
        return None
    TMP_DIR.mkdir(parents=True, exist_ok=True)
    img = Image.open(PORTRAIT_SRC)
    width, height = img.size
    # Coordinates are proportional to the rendered original CV page.
    box = (
        int(width * 0.066),
        int(height * 0.012),
        int(width * 0.289),
        int(height * 0.229),
    )
    crop = img.crop(box)
    crop.save(PORTRAIT_OUT)
    return PORTRAIT_OUT


def draw_wrapped(c, text, x, y, width, style, leading=None):
    para = Paragraph(text, style)
    _, h = para.wrap(width, 1000)
    para.drawOn(c, x, y - h)
    return y - h


def section_title(c, title, x, y, width):
    c.setStrokeColor(RED)
    c.setLineWidth(1.4)
    c.line(x, y + 5, x + width, y + 5)
    c.setFont("Helvetica-Bold", 13)
    c.setFillColor(BLACK)
    c.drawString(x, y - 10, title.upper())
    c.setStrokeColor(RED)
    c.line(x, y - 16, x + width, y - 16)
    return y - 36


def bullet(c, text, x, y, width, style):
    return draw_wrapped(c, f"&bull; {text}", x, y, width, style)


def icon_box(c, x, y, label):
    c.setFillColor(RED)
    c.roundRect(x, y - 8, 14, 14, 3, fill=1, stroke=0)
    c.setFillColor(colors.white)
    c.setFont("Helvetica-Bold", 6)
    c.drawCentredString(x + 7, y - 3, label)


def fit_text(c, text, x, y, max_width, font="Helvetica", size=10):
    current = size
    while current > 6 and stringWidth(text, font, current) > max_width:
        current -= 0.25
    c.setFillColor(BLACK)
    c.setFont(font, current)
    c.drawString(x, y, text)


def build():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    portrait = crop_portrait()

    page_w, page_h = A4
    c = canvas.Canvas(str(OUTPUT), pagesize=A4)
    c.setTitle("Le Viet Manh - English CV")

    margin_x = 15 * mm
    top_y = page_h - 13 * mm
    left_w = 82 * mm
    gap = 10 * mm
    right_x = margin_x + left_w + gap
    right_w = page_w - right_x - margin_x

    body = ParagraphStyle(
        "body",
        fontName="Helvetica",
        fontSize=10.2,
        leading=14,
        textColor=BLACK,
        spaceAfter=4,
    )
    small = ParagraphStyle(
        "small",
        fontName="Helvetica",
        fontSize=9,
        leading=12.2,
        textColor=BLACK,
    )
    summary = ParagraphStyle(
        "summary",
        fontName="Helvetica",
        fontSize=11,
        leading=15,
        textColor=BLACK,
    )

    # Header
    if portrait:
        c.drawImage(str(portrait), margin_x + 5 * mm, top_y - 50 * mm, width=43 * mm, height=58 * mm, preserveAspectRatio=True, mask="auto")

    header_x = right_x - 2 * mm
    c.setFillColor(RED)
    c.setFont("Helvetica-Bold", 19)
    c.drawString(header_x, top_y - 10 * mm, "Le Viet Manh")
    c.setFillColor(BLACK)
    c.setFont("Helvetica", 13.5)
    c.drawString(header_x, top_y - 24 * mm, "Java Full Stack Developer (Entry-Level)")
    c.setStrokeColor(BLACK)
    c.setLineWidth(1.2)
    c.line(header_x, top_y - 31 * mm, page_w - margin_x, top_y - 31 * mm)
    draw_wrapped(
        c,
        "Seeking a Java Full Stack / Front-end internship opportunity to apply programming knowledge, build practical products, and gain hands-on experience in an Agile environment.",
        header_x,
        top_y - 37 * mm,
        page_w - margin_x - header_x,
        summary,
    )

    left_y = top_y - 83 * mm
    right_y = left_y

    # Left column
    left_y = section_title(c, "Personal Information", margin_x, left_y, left_w)
    info = [
        ("DOB", "07/02/2005"),
        ("@", "mqnyle@gmail.com"),
        ("WEB", "https://v1etmanh.id.vn/"),
        ("TEL", "0823903459"),
        ("PIN", "Dong Duong, Da Nang"),
    ]
    for icon, value in info:
        icon_box(c, margin_x, left_y + 1, icon[:3])
        fit_text(c, value, margin_x + 20, left_y - 4, left_w - 24, "Helvetica", 10.5)
        left_y -= 17

    left_y -= 30
    left_y = section_title(c, "Technical Skills", margin_x, left_y, left_w)
    left_y = draw_wrapped(c, "<b>Frontend / UI:</b><br/>HTML/CSS (60%), JavaScript (80%), ReactJS (80%), JavaFX (60%)", margin_x, left_y, left_w, body)
    left_y -= 8
    left_y = draw_wrapped(c, "<b>Backend / Core:</b><br/>Java Core (80%), Spring Boot (80%), Hibernate (100%), RESTful API (80%)", margin_x, left_y, left_w, body)
    left_y -= 8
    left_y = draw_wrapped(c, "<b>Database & Tools:</b><br/>MySQL/SQLite (80%), Firebase (70%), Git/GitHub (60%), Docker (40%)", margin_x, left_y, left_w, body)

    left_y -= 26
    left_y = section_title(c, "Language Skills", margin_x, left_y, left_w)
    left_y = draw_wrapped(c, "<b>English:</b> Intermediate level, with good reading comprehension of IT-related documentation.", margin_x, left_y, left_w, body)

    left_y -= 26
    left_y = section_title(c, "Personal Interests", margin_x, left_y, left_w)
    interests = [
        "Proactively exploring and learning new technologies.",
        "Eager to learn, ready to face challenges in a real working environment.",
        "Growth-minded, seeing each project as a chance to improve and contribute value.",
        "Highly adaptable.",
    ]
    for item in interests:
        left_y = bullet(c, item, margin_x, left_y, left_w, small)
        left_y -= 2

    # Right column
    right_y = section_title(c, "Education", right_x, right_y, right_w)
    right_y = draw_wrapped(c, "<b>Major:</b> Information Technology<br/><b>GPA:</b> 8.36/10", right_x, right_y, right_w, body)

    right_y -= 54
    right_y = section_title(c, "Achievements & Activities", right_x, right_y, right_w)
    achievements = [
        "Third Prize - Hackathon 2024 qualifying round for an event management web application project.",
        "Participated in FPT F-Talent, InnoCodeCamp, and AI for SE, focusing on AI solutions and Full Stack application development.",
    ]
    for item in achievements:
        right_y = bullet(c, item, right_x, right_y, right_w, body)
        right_y -= 4

    right_y -= 10
    right_y = section_title(c, "Featured Projects", right_x, right_y, right_w)
    projects = [
        (
            "E-Learning Platform",
            "A platform for sharing and selling language-learning materials, integrated with cloud storage for multimedia content.",
            "Spring Boot, Redis, WebSocket, MySQL, React",
        ),
        (
            "Deepfake Detector Extension",
            "A browser extension that checks videos for deepfake content through an AI API to help verify content authenticity.",
            "JavaScript, Flask API, AI Detection",
        ),
        (
            "DailyMate Web App",
            "A family meal recommendation app based on weather and health context, integrated with OpenWeather API.",
            "Spring Boot, React, OpenWeather API",
        ),
    ]
    for name, desc, tech in projects:
        right_y = draw_wrapped(c, f"<b>{name}</b>", right_x, right_y, right_w, body)
        right_y -= 3
        right_y = draw_wrapped(c, desc, right_x, right_y, right_w, small)
        right_y -= 2
        right_y = draw_wrapped(c, f"<b>Technologies:</b> {tech}", right_x, right_y, right_w, small)
        right_y -= 13

    draw_wrapped(c, "<b>More projects and demos:</b><br/>https://v1etmanh.id.vn/", right_x, max(31 * mm, right_y), right_w, body)

    c.showPage()
    c.save()
    print(OUTPUT)


if __name__ == "__main__":
    build()

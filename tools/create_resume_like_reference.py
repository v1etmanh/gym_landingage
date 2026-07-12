from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph
from reportlab.pdfgen import canvas


ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "output" / "pdf"
OUTPUT = OUT_DIR / "le_viet_manh_java_developer_reference_style.pdf"

PAGE_W, PAGE_H = A4
INK = colors.HexColor("#151515")
MUTED = colors.HexColor("#4f4f4f")
RULE = colors.HexColor("#3f444a")
LIGHT = colors.HexColor("#777777")


def para_style(name, size=9.6, leading=12, bold=False, color=INK, alignment=0):
    return ParagraphStyle(
        name,
        fontName="Helvetica-Bold" if bold else "Helvetica",
        fontSize=size,
        leading=leading,
        textColor=color,
        alignment=alignment,
        spaceAfter=0,
    )


BODY = para_style("body", 9.2, 11.2, color=MUTED)
BODY_BLACK = para_style("body_black", 9.2, 11.2, color=INK)
BODY_BOLD = para_style("body_bold", 9.2, 11.2, bold=True, color=INK)
SMALL = para_style("small", 8.8, 10.6, color=MUTED)
LABEL = para_style("label", 9.2, 11, color=MUTED)


def draw_para(c, text, x, y, width, style):
    p = Paragraph(text, style)
    _, h = p.wrap(width, 200)
    p.drawOn(c, x, y - h)
    return y - h


def section_rule(c, y, x, width):
    c.setStrokeColor(RULE)
    c.setLineWidth(1.35)
    c.line(x, y, x + width, y)


def section(c, y, label, content_func):
    left_margin = 17 * mm
    width = PAGE_W - 34 * mm
    label_w = 43 * mm
    content_x = left_margin + label_w + 7 * mm
    content_w = width - label_w - 7 * mm

    section_rule(c, y, left_margin, width)
    y -= 12
    draw_para(c, label.upper(), left_margin, y, label_w, LABEL)
    content_bottom = content_func(c, left_margin, content_x, y, label_w, content_w)
    return min(y - 14, content_bottom - 13)


def draw_header(c):
    y = PAGE_H - 16 * mm
    c.setFillColor(INK)
    c.setFont("Helvetica", 13.5)
    c.drawCentredString(PAGE_W / 2, y, "Le Viet Manh, Java Developer")

    y -= 11
    contact = "Da Nang, <u>0823903459</u>, <u>mqnyle@gmail.com</u>, <u>https://v1etmanh.id.vn/</u>"
    style = para_style("contact", 8.7, 10, color=MUTED, alignment=1)
    draw_para(c, contact, 25 * mm, y, PAGE_W - 50 * mm, style)
    return y - 16


def summary_content(c, _left_x, x, y, _label_w, width):
    text = (
        "Enthusiastic Junior Java Developer with a Bachelor of Information Technology "
        "and a strong foundation in Java Core, Spring Boot, and RESTful APIs. Seeking "
        "to leverage programming knowledge and practical skills in object-oriented "
        "design to contribute to AI training projects. Eager to learn new technologies "
        "and apply problem-solving abilities to real-world challenges, aiming to deliver "
        "high-quality Java solutions for Meridial Marketplace, by Invisible. Possesses "
        "intermediate English proficiency for effective technical communication."
    )
    return draw_para(c, text, x, y, width, BODY)


def work_content(c, left_x, x, y, label_w, width):
    y -= 24
    loc_w = 27 * mm
    role_x = x
    role_w = width - loc_w - 4 * mm
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 9.2)
    c.drawString(left_x, y - 7, "02/2025 - Present")
    c.drawRightString(x + width, y - 7, "Da Nang")
    y = draw_para(c, "<b>Java Full Stack Developer (Entry-Level)</b>", role_x, y, role_w, BODY_BOLD)
    y = draw_para(c, "<b>fpt</b>", role_x, y - 1, role_w, BODY_BOLD)
    bullet = (
        "&bull;&nbsp; Seeking a Java Full Stack / Front-end internship opportunity to leverage "
        "programming knowledge, develop practical products, and acquire hands-on "
        "experience within an Agile framework."
    )
    return draw_para(c, bullet, role_x, y - 4, role_w, BODY)


def education_content(c, left_x, x, y, label_w, width):
    y -= 24
    loc_w = 36 * mm
    school_x = x
    school_w = width - loc_w - 5 * mm
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 9.2)
    c.drawString(left_x, y - 7, "01/2025 - Present")
    c.drawRightString(x + width, y - 7, "Da Nang, Vietnam")
    y = draw_para(c, "<b>FPT University</b>", school_x, y, school_w, BODY_BOLD)
    y = draw_para(c, "<b>Bachelor of Information Technology, Information Technology</b>", school_x, y - 2, school_w, BODY_BOLD)
    return draw_para(c, "&bull;&nbsp; Achieved a GPA of 8.36/10.", school_x, y - 5, school_w, BODY)


def skills_content(c, _left_x, x, y, _label_w, width):
    skills_left = ["HTML/CSS", "ReactJS", "Java Core", "Hibernate", "MySQL/SQLite", "Git/GitHub"]
    skills_right = ["JavaScript", "JavaFX", "Spring Boot", "RESTful API", "Firebase", "Docker"]
    col_w = (width - 16 * mm) / 2
    row_gap = 15
    start = y - 1
    for idx, item in enumerate(skills_left):
        draw_para(c, item, x, start - idx * row_gap, col_w, BODY_BLACK)
    for idx, item in enumerate(skills_right):
        draw_para(c, item, x + col_w + 16 * mm, start - idx * row_gap, col_w, BODY_BLACK)
    return start - len(skills_left) * row_gap + 4


def languages_content(c, _left_x, x, y, _label_w, width):
    y = draw_para(c, "<b>English</b>", x, y, width, BODY_BOLD)
    return draw_para(
        c,
        "(Intermediate level, with good reading<br/>comprehension of IT-related<br/>documentation.)",
        x,
        y,
        57 * mm,
        para_style("language_note", 8.8, 10.2, color=LIGHT),
    )


def interests_content(c, _left_x, x, y, _label_w, width):
    items = [
        "Proactively exploring and learning<br/>new technologies.",
        "Eager to learn, ready to face<br/>challenges in a real working<br/>environment.",
        "Growth-minded, seeing each project<br/>as a chance to improve and<br/>contribute value.",
        "Highly adaptable.",
    ]
    col_w = (width - 14 * mm) / 2
    y1 = draw_para(c, f"<b>{items[0]}</b>", x, y, col_w, BODY_BOLD)
    y2 = draw_para(c, f"<b>{items[1]}</b>", x + col_w + 14 * mm, y, col_w, BODY_BOLD)
    y3 = draw_para(c, f"<b>{items[2]}</b>", x, min(y1, y2) - 14, col_w, BODY_BOLD)
    y4 = draw_para(c, f"<b>{items[3]}</b>", x + col_w + 14 * mm, min(y1, y2) - 14, col_w, BODY_BOLD)
    return min(y3, y4)


def build():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    c = canvas.Canvas(str(OUTPUT), pagesize=A4)
    c.setTitle("Le Viet Manh, Java Developer")

    y = draw_header(c)
    y = section(c, y, "Summary", summary_content)
    y = section(c, y, "Work Experience", work_content)
    y = section(c, y, "Education", education_content)
    y = section(c, y, "Skills", skills_content)
    y = section(c, y, "Languages", languages_content)
    y = section(c, y, "Interests", interests_content)

    c.showPage()
    c.save()
    print(OUTPUT)


if __name__ == "__main__":
    build()

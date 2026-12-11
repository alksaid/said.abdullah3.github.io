#!/usr/bin/env python3
"""Generate assets/documents/Said-Abdullah-Resume.pdf from the current resume wording.

Does not replace assets/documents/resume.pdf. That file is the previous one-page PDF.
"""

import os
from pathlib import Path

try:
    from fpdf import FPDF
    from fpdf.enums import XPos, YPos
except ImportError:
    raise SystemExit(
        "Install fpdf2 first:  pip install fpdf2\n"
        "Then run:  python scripts/generate-resume-pdf.py"
    )

ROOT = Path(__file__).resolve().parents[1]
# New file on purpose. assets/documents/resume.pdf is the previous PDF and is left in place.
OUT = ROOT / "assets" / "documents" / "Said-Abdullah-Resume.pdf"
NEXT_LINE = {"new_x": XPos.LMARGIN, "new_y": YPos.NEXT}


def register_font(pdf: FPDF) -> str:
    """Core fonts such as Helvetica cannot draw en dashes or bullets."""
    fonts = Path(os.environ.get("WINDIR", r"C:\Windows")) / "Fonts"
    candidates = (
        ("Calibri", "calibri.ttf", "calibrib.ttf"),
        ("Arial", "arial.ttf", "arialbd.ttf"),
        ("Segoe", "segoeui.ttf", "segoeuib.ttf"),
    )
    for family, regular, bold in candidates:
        regular_path = fonts / regular
        bold_path = fonts / bold
        if regular_path.is_file() and bold_path.is_file():
            pdf.add_font(family, "", str(regular_path))
            pdf.add_font(family, "B", str(bold_path))
            return family
    raise SystemExit(
        "No Unicode TTF found in the Windows Fonts folder "
        "(tried Calibri, Arial, and Segoe UI)."
    )


class ResumePDF(FPDF):
    def __init__(self) -> None:
        super().__init__()
        self.font_family = register_font(self)

    def header(self) -> None:
        pass

    def footer(self) -> None:
        self.set_y(-12)
        self.set_font(self.font_family, "", 8)
        self.set_text_color(120, 120, 120)
        self.cell(
            0,
            8,
            f"Said Abdullah — Resume  |  Page {self.page_no()}",
            align="C",
        )


def section_title(pdf: ResumePDF, title: str) -> None:
    pdf.ln(3)
    pdf.set_font(pdf.font_family, "B", 10)
    pdf.set_text_color(30, 30, 30)
    pdf.cell(0, 6, title.upper(), **NEXT_LINE)
    pdf.set_draw_color(200, 200, 200)
    pdf.line(pdf.l_margin, pdf.get_y(), pdf.w - pdf.r_margin, pdf.get_y())
    pdf.ln(4)


def paragraph(pdf: ResumePDF, text: str, height: float = 5) -> None:
    # fpdf2 leaves x at the right edge after multi_cell unless told otherwise.
    pdf.multi_cell(0, height, text, **NEXT_LINE)


def bullet_list(pdf: ResumePDF, items: list[str]) -> None:
    pdf.set_font(pdf.font_family, "", 10)
    pdf.set_text_color(50, 50, 50)
    for item in items:
        paragraph(pdf, f"  •  {item}")


def main() -> None:
    pdf = ResumePDF()
    pdf.set_auto_page_break(auto=True, margin=14)
    pdf.set_margins(16, 14, 16)
    pdf.add_page()

    pdf.set_font(pdf.font_family, "B", 20)
    pdf.set_text_color(0, 0, 0)
    pdf.cell(0, 10, "Said Abdullah", **NEXT_LINE)
    pdf.set_font(pdf.font_family, "B", 11)
    pdf.set_text_color(60, 60, 60)
    pdf.cell(0, 6, "Software Engineer", **NEXT_LINE)
    pdf.set_font(pdf.font_family, "", 9)
    pdf.set_text_color(80, 80, 80)
    paragraph(
        pdf,
        "Malang, East Java, Indonesia  |  said.abdullah3@gmail.com  |  +62 852 3022 6810\n"
        "linkedin.com/in/said-abdullah-595045105  |  http://said-abdullah.my.id/",
    )
    pdf.ln(2)

    pdf.set_title("Said Abdullah - Resume")
    pdf.set_author("Said Abdullah")

    section_title(pdf, "Summary")
    pdf.set_font(pdf.font_family, "", 10)
    paragraph(
        pdf,
        "Software engineer with 10+ years building client web applications for analytics, "
        "MIS (management information systems), data quality, and reporting. Recent work is Go, "
        "MongoDB, and React, including Python services kept behind the same API. Based in Malang. "
        "Most recently Software Engineer at EACIIT (remote, Sep 2020-Sep 2026). Earlier experience "
        "includes C#/ASP.NET, Vue, Knockout.js, Kendo UI, and SQL. "
        "Project notes: http://said-abdullah.my.id/",
    )

    section_title(pdf, "Skills")
    pdf.set_font(pdf.font_family, "", 9)
    paragraph(
        pdf,
        "Backend: Go (Gin), REST, WebSockets, webhooks, ZeroMQ, C#, ASP.NET MVC, Java, PHP, Node.js\n"
        "Frontend: React, Vue, JavaScript, HTML/CSS, Knockout.js, Kendo UI\n"
        "Databases: MongoDB, MySQL, PostgreSQL, SQL Server (PT Epson Batam)\n"
        "Python: Python, FastAPI, LangGraph, AWS Bedrock\n"
        "Data and operations: Apache Drill, Apache Hive, Solr (Melon and TBC / TBOMS), DolphinScheduler, Git, Docker, Nginx, production support",
    )

    section_title(pdf, "Experience")

    jobs = [
        (
            "Software Engineer, EACIIT",
            "Sep 2020 - Sep 2026  |  Remote",
            "Client products for analytics, MIS, data quality, and reporting.",
            [
                "Built sales-planning screens, a data browser, APIs, and MongoDB aggregations with caching for JK Lakshmi Cement's sales and dealer analytics platform (Go, React, MongoDB), including ESF forecast runs (simple exponential smoothing with MAPE-based alpha optimization and business-rule adjustments) shown in the UI.",
                "Connected Ask EPM, the platform's language-query feature, from the Go API to a Python service (FastAPI, LangGraph, AWS Bedrock).",
                "Built and supported Healthium Optimus, an MIS for Healthium Medtech: file ingestion and validation, multi-entity reconciliation, receivables, and CEO/CFO/CXO reporting, released through development, UAT, and production.",
                "Worked with the team on the design of SmartDQ and built the services and UI for profiling, configurable data-quality rules, and scheduled checks on Hive and other analytical sources through Apache Drill.",
                "Built and maintained Standard Chartered's Data Mapping Tool with the SCB-DMT team (Go, MongoDB, Knockout.js, Kendo UI): source-to-target mapping, gap analysis, and repeatable export to Informatica, through versioned releases including v1.0.3.",
                "Developed AMALIA, an anti-money-laundering search application: company and officer lookup, ownership networks, and entity resolution, with MongoDB indexing and lazy-loaded relationship charts on multi-million-record collections.",
                "Maintained the Al Mansoori Directional Drilling Services (DDS) Reporter, and contributed to TBC / TBOMS (True Buddy Operations Management System; Solr search) and to RIDE on the PetroAnalytica line.",
                "Built and integrated shared modules - user management, usage analytics, chat (WebSocket and ZeroMQ), and file upload - used by more than one product.",
            ],
        ),
        (
            "Software Engineer, PT KANO",
            "Apr 2020 - Aug 2020  |  Surabaya",
            None,
            ["Built features with Go, MongoDB, React, and C# alongside the rest of an active delivery team."],
        ),
        (
            "Software Engineer, PT Wiyasa Teknologi Nusantara",
            "Feb 2016 - Mar 2020  |  Surabaya",
            None,
            [
                "Delivered client web applications for Melon (Solr search), Ostro Contract Management, Nagarjuna Fertilizers, and SCB Pay.",
                "Built and maintained REST APIs, React, Vue, and Knockout.js front ends, and MongoDB-backed workflows, including fixes after go-live.",
            ],
        ),
        (
            "Staff Programmer, PT Epson Batam",
            "Aug 2013 - Nov 2015  |  Batam",
            None,
            [
                "Contributed to ELOBBY and GAPURO System Web and Mobile, and supported SWA Analysis, using C#, ASP.NET MVC, PHP, JavaScript, and SQL Server.",
            ],
        ),
        (
            "Programmer, CV Software Indonesia",
            "Apr 2011 - Oct 2011  |  Malang",
            None,
            ["Developed application features with Java, PHP, JavaScript, and MySQL, including data-mining work on this job."],
        ),
    ]

    for title, meta, sub, bullets in jobs:
        pdf.set_font(pdf.font_family, "B", 10)
        pdf.set_text_color(0, 0, 0)
        pdf.cell(0, 5, title, **NEXT_LINE)
        pdf.set_font(pdf.font_family, "", 9)
        pdf.set_text_color(90, 90, 90)
        pdf.cell(0, 4, meta, **NEXT_LINE)
        if sub:
            pdf.set_text_color(70, 70, 70)
            paragraph(pdf, sub, 4)
        bullet_list(pdf, bullets)
        pdf.ln(2)

    section_title(pdf, "Education")
    pdf.set_font(pdf.font_family, "", 10)
    pdf.set_text_color(50, 50, 50)
    paragraph(
        pdf,
        "Bachelor's degree, Information Technology (S.Kom) - STMIK PPKIA Pradnya Paramita, "
        "Malang - 2006-2010",
    )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(OUT))
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()

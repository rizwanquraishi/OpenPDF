import io
import json
import zipfile
import pytest
from fastapi.testclient import TestClient
import pymupdf
from PIL import Image, ImageDraw
from app.main import app

client = TestClient(app)

def create_sample_pdf(page_count: int = 2, text_prefix: str = "Test Document Page") -> bytes:
    doc = pymupdf.open()
    for i in range(1, page_count + 1):
        page = doc.new_page(width=595, height=842)
        page.insert_text((72, 72), f"{text_prefix} {i}", fontsize=18)
        page.insert_text((72, 120), "Confidential and sensitive data secret123", fontsize=12)
    pdf_bytes = doc.tobytes()
    doc.close()
    return pdf_bytes

def create_sample_signature_png() -> bytes:
    img = Image.new("RGBA", (150, 60), color=(255, 255, 255, 0))
    d = ImageDraw.Draw(img)
    d.text((10, 20), "John Doe", fill=(0, 0, 150, 255))
    bio = io.BytesIO()
    img.save(bio, format="PNG")
    return bio.getvalue()

# --- Health check test ---
def test_health_check_v3():
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["version"] == "3.0.0"
    assert data["tools_count"] == 80

# --- Tool 51: Sign PDF ---
def test_sign_pdf():
    pdf = create_sample_pdf()
    sig_png = create_sample_signature_png()
    res = client.post(
        "/api/sign-pdf",
        files={
            "file": ("doc.pdf", pdf, "application/pdf"),
            "signature_file": ("sig.png", sig_png, "image/png")
        },
        data={"x": "100", "y": "100", "width": "150", "height": "60", "pages": "1"}
    )
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/pdf"
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(doc) == 2
    # Check that image was inserted onto page 0
    imgs = doc[0].get_images()
    assert len(imgs) >= 1
    doc.close()

# --- Tool 52: Redact PDF ---
def test_redact_pdf():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/redact-pdf",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"search_text": "secret123", "fill_color": "#000000", "pages": "all"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    for page in doc:
        text = page.get_text()
        assert "secret123" not in text
    doc.close()

# --- Tool 53: Highlight PDF ---
def test_highlight_pdf():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/highlight-pdf",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"search_text": "Document", "color": "#FFFF00", "pages": "all"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    page = doc[0]
    annots = list(page.annots())
    assert len(annots) >= 1
    assert "highlight" in annots[0].type[1].lower()
    doc.close()

# --- Tool 54: Underline PDF ---
def test_underline_pdf():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/underline-pdf",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"search_text": "Document", "color": "#0000FF", "pages": "all"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    page = doc[0]
    annots = list(page.annots())
    assert len(annots) >= 1
    assert "underline" in annots[0].type[1].lower()
    doc.close()

# --- Tool 55: Strikethrough PDF ---
def test_strikethrough_pdf():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/strikethrough-pdf",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"search_text": "sensitive", "color": "#FF0000", "pages": "all"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    page = doc[0]
    annots = list(page.annots())
    assert len(annots) >= 1
    assert "strike" in annots[0].type[1].lower()
    doc.close()

# --- Tool 56: Add Comments to PDF ---
def test_add_comments():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/add-comments",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"text": "Review this paragraph carefully", "author": "Supervisor", "page": "1", "x": "100", "y": "100"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    page = doc[0]
    annots = list(page.annots())
    assert len(annots) >= 1
    info = annots[0].info
    assert "Review this paragraph" in info.get("content", "")
    assert info.get("title") == "Supervisor"
    doc.close()

# --- Tool 57: Draw on PDF ---
def test_draw_pdf():
    pdf = create_sample_pdf()
    drawings = [
        {"type": "freehand", "page": 1, "points": [[50, 50], [60, 60], [70, 50]], "color": "#FF0000", "width": 2},
        {"type": "rect", "page": 1, "x": 100, "y": 100, "w": 80, "h": 40, "color": "#00FF00"}
    ]
    res = client.post(
        "/api/draw-pdf",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"drawings": json.dumps(drawings)}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    page = doc[0]
    annots = list(page.annots())
    assert len(annots) >= 2
    doc.close()

# --- Tool 58: Header and Footer ---
def test_add_header_footer():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/add-header-footer",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={
            "header_text": "CONFIDENTIAL - {date}",
            "footer_text": "Page {page} of {total}",
            "header_align": "center",
            "footer_align": "right",
            "font_size": "10",
            "color": "#111111"
        }
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    text = doc[0].get_text()
    assert "CONFIDENTIAL" in text
    assert "Page 1 of 2" in text
    doc.close()

# --- Tool 59: Add Background ---
def test_add_background():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/add-background",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"color": "#E6F0FA", "pages": "all"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(doc) == 2
    doc.close()

# --- Tool 60: Flatten PDF ---
def test_flatten_pdf():
    pdf = create_sample_pdf()
    # Add an annot first
    doc = pymupdf.open(stream=pdf, filetype="pdf")
    doc[0].add_highlight_annot(pymupdf.Rect(50, 50, 150, 70))
    annotated_pdf = doc.tobytes()
    doc.close()

    res = client.post(
        "/api/flatten-pdf",
        files={"file": ("doc.pdf", annotated_pdf, "application/pdf")},
        data={"flatten_forms": "true", "flatten_annotations": "true"}
    )
    assert res.status_code == 200
    doc2 = pymupdf.open(stream=res.content, filetype="pdf")
    # Annotations should be baked into permanent page content
    assert len(list(doc2[0].annots())) == 0
    doc2.close()

# --- Tool 61: Remove Annotations ---
def test_remove_annotations():
    pdf = create_sample_pdf()
    doc = pymupdf.open(stream=pdf, filetype="pdf")
    doc[0].add_highlight_annot(pymupdf.Rect(50, 50, 150, 70))
    doc[0].add_text_annot(pymupdf.Point(80, 80), "Sticky Note")
    annotated_pdf = doc.tobytes()
    doc.close()

    res = client.post(
        "/api/remove-annotations",
        files={"file": ("doc.pdf", annotated_pdf, "application/pdf")},
        data={"annot_type": "all", "pages": "all"}
    )
    assert res.status_code == 200
    assert int(res.headers.get("X-Removed-Count", "0")) >= 2
    doc2 = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(list(doc2[0].annots())) == 0
    doc2.close()

# --- Tool 62: Add Attachments ---
def test_add_attachments():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/add-attachments",
        files=[
            ("file", ("doc.pdf", pdf, "application/pdf")),
            ("attachments", ("notes.txt", b"Embedded meeting notes", "text/plain"))
        ],
        data={"description": "Project documentation"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert "notes.txt" in doc.embfile_names()
    doc.close()

# --- Tool 63: Extract Annotations ---
def test_extract_annotations():
    pdf = create_sample_pdf()
    doc = pymupdf.open(stream=pdf, filetype="pdf")
    annot = doc[0].add_text_annot(pymupdf.Point(100, 100), "Critical Comment")
    annot.set_info(title="Auditor")
    annot.update()
    annotated_pdf = doc.tobytes()
    doc.close()

    res = client.post(
        "/api/extract-annotations",
        files={"file": ("doc.pdf", annotated_pdf, "application/pdf")},
        data={"format": "json"}
    )
    assert res.status_code == 200
    data = res.json()
    assert isinstance(data, list)
    assert len(data) >= 1
    assert data[0]["content"] == "Critical Comment"
    assert data[0]["author"] == "Auditor"

# --- Tool 64: PDF to HTML ---
def test_pdf_to_html():
    pdf = create_sample_pdf()
    res = client.post("/api/pdf-to-html", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    assert "<!DOCTYPE html>" in res.text
    assert "Test Document Page" in res.text

# --- Tool 65: PDF to Markdown ---
def test_pdf_to_markdown():
    pdf = create_sample_pdf()
    res = client.post("/api/pdf-to-markdown", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    assert "Test Document Page" in res.text

# --- Tool 66: PDF to RTF ---
def test_pdf_to_rtf():
    pdf = create_sample_pdf()
    res = client.post("/api/pdf-to-rtf", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    assert "{\\rtf1" in res.text
    assert "Test Document Page" in res.text

# --- Tool 67: PDF to SVG ---
def test_pdf_to_svg():
    pdf = create_sample_pdf(page_count=1)
    res = client.post("/api/pdf-to-svg", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    assert "<svg" in res.text

# --- Tool 68: PDF to BMP ---
def test_pdf_to_bmp():
    pdf = create_sample_pdf(page_count=1)
    res = client.post("/api/pdf-to-bmp", files={"file": ("doc.pdf", pdf, "application/pdf")}, data={"dpi": "100"})
    assert res.status_code == 200
    assert res.content[:2] == b"BM"

# --- Tool 69: Convert to Grayscale ---
def test_pdf_to_grayscale():
    pdf = create_sample_pdf()
    res = client.post("/api/pdf-to-grayscale", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(doc) == 2
    doc.close()

# --- Tool 70: Convert to Black and White ---
def test_pdf_to_black_white():
    pdf = create_sample_pdf()
    res = client.post("/api/pdf-to-black-white", files={"file": ("doc.pdf", pdf, "application/pdf")}, data={"threshold": "128"})
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(doc) == 2
    doc.close()

# --- Tool 71: N-up PDF ---
def test_n_up_pdf():
    pdf = create_sample_pdf(page_count=4)
    res = client.post(
        "/api/n-up-pdf",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"pages_per_sheet": "2", "orientation": "landscape"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(doc) == 2 # 4 pages in 2-up = 2 sheets
    doc.close()

# --- Tool 72: Create Booklet ---
def test_create_booklet():
    pdf = create_sample_pdf(page_count=3) # should be padded to 4
    res = client.post("/api/create-booklet", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert len(doc) == 2 # 4 pages in 2-up front/back = 2 sheets
    doc.close()

# --- Tool 73: Add Margins ---
def test_add_margins():
    pdf = create_sample_pdf(page_count=1)
    res = client.post(
        "/api/add-margins",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"top": "50", "bottom": "50", "left": "40", "right": "40"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    p = doc[0]
    assert round(p.rect.width) == 595 + 80
    assert round(p.rect.height) == 842 + 100
    doc.close()

# --- Tool 74: Remove Margins ---
def test_remove_margins():
    pdf = create_sample_pdf(page_count=1)
    res = client.post(
        "/api/remove-margins",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"mode": "manual", "crop_top": "20", "crop_bottom": "20", "crop_left": "20", "crop_right": "20"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    cb = doc[0].cropbox
    assert cb.x0 == 20
    assert cb.y0 == 20
    doc.close()

# --- Tool 75: Change Page Size ---
def test_change_page_size():
    pdf = create_sample_pdf(page_count=1)
    res = client.post(
        "/api/change-page-size",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"target_size": "letter", "orientation": "landscape"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert round(doc[0].rect.width) == 792
    assert round(doc[0].rect.height) == 612
    doc.close()

# --- Tool 76: Add Bleed & Crop Marks ---
def test_add_bleed_crop_marks():
    pdf = create_sample_pdf(page_count=1)
    res = client.post(
        "/api/add-bleed-crop-marks",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"bleed_pt": "9", "margin_pt": "36"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    # Margin is 45 on each side, so width increases by 90
    assert round(doc[0].rect.width) == 595 + 90
    doc.close()

# --- Tool 77: Accessibility Check ---
def test_accessibility_check():
    pdf = create_sample_pdf()
    res = client.post("/api/accessibility-check", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    data = res.json()
    assert "score" in data
    assert "issues" in data
    assert "passed_checks" in data

# --- Tool 78: Add Accessibility Tags ---
def test_add_accessibility_tags():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/add-accessibility-tags",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"title": "Certified Accessible Document", "language": "en-US"}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert doc.metadata.get("title") == "Certified Accessible Document"
    cat = doc.pdf_catalog()
    assert "en-US" in str(doc.xref_get_key(cat, "Lang"))
    doc.close()

# --- Tool 79: PDF to XML ---
def test_pdf_to_xml():
    pdf = create_sample_pdf()
    res = client.post("/api/pdf-to-xml", files={"file": ("doc.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    assert "<pdf-document" in res.text
    assert "<page" in res.text

# --- Tool 80: PDF to EPUB ---
def test_pdf_to_epub():
    pdf = create_sample_pdf()
    res = client.post(
        "/api/pdf-to-epub",
        files={"file": ("doc.pdf", pdf, "application/pdf")},
        data={"title": "My eBook", "author": "OpenPDF Author"}
    )
    assert res.status_code == 200
    # Verify it is a valid ZIP and contains EPUB files
    z = zipfile.ZipFile(io.BytesIO(res.content))
    assert "mimetype" in z.namelist()
    assert z.read("mimetype") == b"application/epub+zip"
    assert "META-INF/container.xml" in z.namelist()
    assert "OEBPS/content.opf" in z.namelist()

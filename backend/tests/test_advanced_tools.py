import io
import json
import pytest
from fastapi.testclient import TestClient
import pymupdf
from PIL import Image, ImageDraw
from app.main import app

client = TestClient(app)

def create_sample_pdf(page_count: int = 2, text_prefix: str = "Test Page") -> bytes:
    doc = pymupdf.open()
    for i in range(1, page_count + 1):
        page = doc.new_page(width=595, height=842)
        page.insert_text((72, 72), f"{text_prefix} {i}", fontsize=18)
    pdf_bytes = doc.tobytes()
    doc.close()
    return pdf_bytes

def create_image_pdf(text: str = "OCR SAMPLE TEXT") -> bytes:
    img = Image.new("RGB", (500, 150), color=(255, 255, 255))
    d = ImageDraw.Draw(img)
    d.text((30, 50), text, fill=(0, 0, 0))
    bio = io.BytesIO()
    img.save(bio, format="PNG")

    doc = pymupdf.open()
    page = doc.new_page(width=500, height=150)
    page.insert_image(page.rect, stream=bio.getvalue())
    pdf_bytes = doc.tobytes()
    doc.close()
    return pdf_bytes

def test_ocr_endpoint():
    pdf = create_image_pdf("HELLO OPENPDF OCR")
    res = client.post("/api/ocr", files={"file": ("test.pdf", pdf, "application/pdf")}, data={"language": "eng"})
    assert res.status_code == 200
    assert "HELLO" in res.text or "OPENPDF" in res.text or "OCR" in res.text

def test_searchable_pdf_endpoint():
    pdf = create_image_pdf("SEARCHABLE KEYWORD")
    res = client.post("/api/searchable-pdf", files={"file": ("test.pdf", pdf, "application/pdf")}, data={"language": "eng"})
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    extracted_text = doc[0].get_text()
    assert "SEARCHABLE" in extracted_text or "KEYWORD" in extracted_text
    doc.close()

def test_extract_images_endpoint():
    pdf = create_image_pdf("EMBEDDED IMAGE TEST")
    res = client.post("/api/extract-images", files={"file": ("test.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    assert len(res.content) > 0

def test_extract_tables_endpoint():
    doc = pymupdf.open()
    page = doc.new_page()
    page.insert_text((50, 50), "Name   Age   City\nAlice   25   Paris\nBob   30   London")
    pdf_bytes = doc.tobytes()
    doc.close()

    res = client.post("/api/extract-tables", files={"file": ("test.pdf", pdf_bytes, "application/pdf")}, data={"export_format": "xlsx"})
    assert res.status_code == 200
    assert len(res.content) > 0

def test_compare_pdfs_endpoint():
    pdf1 = create_sample_pdf(2, "Original Text")
    pdf2 = create_sample_pdf(2, "Modified Version")
    res = client.post(
        "/api/compare-pdf",
        files={
            "file1": ("doc1.pdf", pdf1, "application/pdf"),
            "file2": ("doc2.pdf", pdf2, "application/pdf")
        }
    )
    assert res.status_code == 200
    data = res.json()
    assert data["identical"] is False
    assert data["pages_with_differences"] >= 1

def test_repair_pdf_endpoint():
    pdf = create_sample_pdf(2, "Repair Target")
    res = client.post("/api/repair-pdf", files={"file": ("broken.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert doc.page_count == 2
    doc.close()

def test_metadata_viewer_and_edit():
    pdf = create_sample_pdf(2, "Meta Target")
    res_edit = client.post(
        "/api/edit-metadata",
        files={"file": ("test.pdf", pdf, "application/pdf")},
        data={"title": "Custom OpenPDF Title", "author": "OpenPDF Engineer"}
    )
    assert res_edit.status_code == 200
    updated_pdf = res_edit.content

    res_view = client.post(
        "/api/metadata-viewer",
        files={"file": ("updated.pdf", updated_pdf, "application/pdf")}
    )
    assert res_view.status_code == 200
    meta = res_view.json()
    assert meta["title"] == "Custom OpenPDF Title"
    assert meta["author"] == "OpenPDF Engineer"

def test_bookmarks_workflow():
    pdf = create_sample_pdf(4, "Page")
    bookmarks = [
        {"title": "Section 1", "page": 1, "level": 1},
        {"title": "Section 2", "page": 3, "level": 1}
    ]
    # Add bookmarks
    res_add = client.post(
        "/api/add-bookmarks",
        files={"file": ("test.pdf", pdf, "application/pdf")},
        data={"bookmarks_json": json.dumps(bookmarks)}
    )
    assert res_add.status_code == 200
    bookmarked_bytes = res_add.content

    # Split by bookmarks
    res_split = client.post(
        "/api/split-by-bookmarks",
        files={"file": ("bookmarked.pdf", bookmarked_bytes, "application/pdf")},
        data={"level": 1}
    )
    assert res_split.status_code == 200
    assert res_split.headers["content-type"] == "application/zip"

    # Remove bookmarks
    res_remove = client.post(
        "/api/remove-bookmarks",
        files={"file": ("bookmarked.pdf", bookmarked_bytes, "application/pdf")}
    )
    assert res_remove.status_code == 200
    doc = pymupdf.open(stream=res_remove.content, filetype="pdf")
    assert len(doc.get_toc()) == 0
    doc.close()

def test_form_creation_and_fill():
    pdf = create_sample_pdf(1, "Form Base")
    fields = [
        {"page": 1, "name": "applicant_name", "type": "text", "x": 50, "y": 100, "w": 200, "h": 25},
        {"page": 1, "name": "accept_terms", "type": "checkbox", "x": 50, "y": 140, "w": 20, "h": 20}
    ]
    # 1. Create fillable PDF
    res_create = client.post(
        "/api/create-fillable-pdf",
        files={"file": ("test.pdf", pdf, "application/pdf")},
        data={"fields_json": json.dumps(fields)}
    )
    assert res_create.status_code == 200
    fillable_pdf = res_create.content

    # 2. Extract form data
    res_ext = client.post(
        "/api/extract-form-data",
        files={"file": ("fillable.pdf", fillable_pdf, "application/pdf")}
    )
    assert res_ext.status_code == 200
    assert res_ext.json()["field_count"] >= 2

    # 3. Fill form
    values = {"applicant_name": "John Doe", "accept_terms": "Yes"}
    res_fill = client.post(
        "/api/fill-form",
        files={"file": ("fillable.pdf", fillable_pdf, "application/pdf")},
        data={"form_values_json": json.dumps(values), "flatten": "true"}
    )
    assert res_fill.status_code == 200

def test_attachments_endpoint():
    doc = pymupdf.open()
    doc.new_page()
    doc.embfile_add("notes.txt", b"OpenPDF Attachment Content", filename="notes.txt")
    pdf_bytes = doc.tobytes()
    doc.close()

    res = client.post("/api/extract-attachments", files={"file": ("test.pdf", pdf_bytes, "application/pdf")})
    assert res.status_code == 200
    assert res.content == b"OpenPDF Attachment Content"

def test_font_inspector_endpoint():
    pdf = create_sample_pdf(2, "Font Check")
    res = client.post("/api/font-inspector", files={"file": ("test.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    data = res.json()
    assert "total_fonts_count" in data

def test_link_checker_endpoint():
    doc = pymupdf.open()
    page = doc.new_page()
    page.insert_link({"kind": pymupdf.LINK_URI, "uri": "https://openpdf.dev", "from": pymupdf.Rect(50, 50, 150, 70)})
    page.insert_link({"kind": pymupdf.LINK_GOTO, "page": 0, "from": pymupdf.Rect(50, 80, 150, 100)})
    pdf_bytes = doc.tobytes()
    doc.close()

    res = client.post("/api/link-checker", files={"file": ("test.pdf", pdf_bytes, "application/pdf")})
    assert res.status_code == 200
    data = res.json()
    assert data["total_links"] == 2
    assert data["external_links_count"] == 1
    assert data["internal_links_count"] == 1

def test_pdf_to_tiff_endpoint():
    pdf = create_sample_pdf(2, "TIFF Page")
    res = client.post(
        "/api/pdf-to-tiff",
        files={"file": ("test.pdf", pdf, "application/pdf")},
        data={"dpi": 100, "grayscale": "false"}
    )
    assert res.status_code == 200
    assert res.headers["content-type"] == "image/tiff"
    assert len(res.content) > 0

def test_page_labels_endpoint():
    pdf = create_sample_pdf(3, "Label Page")
    res = client.post(
        "/api/page-labels",
        files={"file": ("test.pdf", pdf, "application/pdf")},
        data={"style": "r", "start_page": 1, "first_num": 1}
    )
    assert res.status_code == 200
    doc = pymupdf.open(stream=res.content, filetype="pdf")
    assert doc[0].get_label() == "i"
    doc.close()

def test_signature_verification_endpoint():
    pdf = create_sample_pdf(2, "Unsigned")
    res = client.post("/api/verify-signature", files={"file": ("test.pdf", pdf, "application/pdf")})
    assert res.status_code == 200
    data = res.json()
    assert data["has_signatures"] is False

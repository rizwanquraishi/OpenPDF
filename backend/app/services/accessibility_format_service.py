import io
import uuid
import zipfile
import xml.etree.ElementTree as ET
from xml.dom import minidom
import pymupdf as fitz
from typing import Any

def check_pdf_accessibility(pdf_bytes: bytes) -> dict[str, Any]:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    issues = []
    passed = []
    score = 100

    # 1. Title Check
    meta = doc.metadata or {}
    title = meta.get("title", "").strip()
    if not title:
        score -= 15
        issues.append({
            "severity": "critical",
            "rule": "Document Title",
            "message": "Document lacks a descriptive Title in metadata.",
            "page": "Global"
        })
    else:
        passed.append(f"Document has a defined title: '{title}'")

    # 2. Language Check
    cat_xref = doc.pdf_catalog()
    lang_info = doc.xref_get_key(cat_xref, "Lang")
    has_lang = lang_info[0] != "null" and bool(lang_info[1].strip())
    if not has_lang:
        score -= 15
        issues.append({
            "severity": "critical",
            "rule": "Document Language",
            "message": "Document does not specify a primary language (/Lang attribute in catalog).",
            "page": "Global"
        })
    else:
        passed.append(f"Document language is declared: {lang_info[1]}")

    # 3. Tagged PDF / MarkInfo Check
    mark_info = doc.xref_get_key(cat_xref, "MarkInfo")
    is_tagged = mark_info[0] != "null" and "marked" in mark_info[1].lower() and "true" in mark_info[1].lower()
    if not is_tagged:
        score -= 20
        issues.append({
            "severity": "critical",
            "rule": "Tagged PDF",
            "message": "Document is not marked as a Tagged PDF. Assistive technologies require structure tags.",
            "page": "Global"
        })
    else:
        passed.append("Document is flagged as a Tagged PDF (/MarkInfo).")

    # 4. Bookmarks Check for Long Documents
    toc = doc.get_toc()
    if total_pages >= 10 and not toc:
        score -= 10
        issues.append({
            "severity": "warning",
            "rule": "Bookmarks Navigation",
            "message": f"Document has {total_pages} pages but no bookmarks (Table of Contents) for navigation.",
            "page": "Global"
        })
    elif toc:
        passed.append(f"Document contains navigation bookmarks ({len(toc)} entries).")

    # 5. Image Alt Text / Text Equivalents
    images_without_alt = 0
    total_images = 0
    for pno, page in enumerate(doc):
        imgs = page.get_images()
        total_images += len(imgs)
        # Check drawings/images
        for img in imgs:
            # Look up xref of image for /Alt
            xref = img[0]
            alt = doc.xref_get_key(xref, "Alt")
            if alt[0] == "null":
                images_without_alt += 1

    if images_without_alt > 0:
        penalty = min(20, images_without_alt * 5)
        score -= penalty
        issues.append({
            "severity": "warning",
            "rule": "Image Alternative Text",
            "message": f"Found {images_without_alt} embedded image(s) missing explicit alternative text (/Alt).",
            "page": "Multiple"
        })
    elif total_images > 0:
        passed.append(f"All {total_images} embedded images have associated descriptions.")

    # 6. Form Fields Label Check
    unlabeled_fields = 0
    total_fields = 0
    for pno, page in enumerate(doc):
        for w in page.widgets():
            total_fields += 1
            if not (w.field_name or "").strip():
                unlabeled_fields += 1
    if unlabeled_fields > 0:
        score -= 10
        issues.append({
            "severity": "critical",
            "rule": "Form Field Labels",
            "message": f"{unlabeled_fields} interactive form field(s) lack accessible field names/labels.",
            "page": "Forms"
        })
    elif total_fields > 0:
        passed.append(f"All {total_fields} interactive form fields have accessible names.")

    score = max(0, min(100, score))

    doc.close()
    return {
        "score": score,
        "is_accessible": score >= 80,
        "total_pages": total_pages,
        "total_images": total_images,
        "total_fields": total_fields,
        "passed_checks": passed,
        "issues": issues,
        "disclaimer": "This automated check evaluates core structural PDF accessibility markers. Full PDF/UA and WCAG compliance may also require manual human review of reading order, contrast, and complex charts."
    }

def add_accessibility_tags(
    pdf_bytes: bytes,
    document_title: str = "",
    language: str = "en-US"
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    if len(doc) == 0:
        raise ValueError("Document contains no pages")

    cat_xref = doc.pdf_catalog()

    # 1. Set Language in Catalog
    clean_lang = language.strip() or "en-US"
    doc.xref_set_key(cat_xref, "Lang", f"({clean_lang})")

    # 2. Set MarkInfo in Catalog
    doc.xref_set_key(cat_xref, "MarkInfo", "<</Marked true>>")

    # 3. Update Title and metadata
    meta = doc.metadata or {}
    if document_title.strip():
        meta["title"] = document_title.strip()
    elif not meta.get("title", "").strip():
        meta["title"] = "Accessible Document"
    doc.set_metadata(meta)

    # 4. Ensure ViewerPreferences has DisplayDocTitle = true
    doc.xref_set_key(cat_xref, "ViewerPreferences", "<</DisplayDocTitle true>>")

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def convert_pdf_to_xml(pdf_bytes: bytes, page_target: str = "all") -> str:
    """
    Extracts structured XML hierarchy from PDF pages with coordinates, fonts, and text.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    target_pages = range(total_pages)
    if page_target.strip().lower() != "all":
        try:
            target_pages = [int(p.strip()) - 1 for p in page_target.split(",") if p.strip().isdigit() and 1 <= int(p.strip()) <= total_pages]
        except Exception:
            target_pages = range(total_pages)

    root = ET.Element("pdf-document", {
        "pages": str(total_pages),
        "title": doc.metadata.get("title", "") if doc.metadata else "",
        "author": doc.metadata.get("author", "") if doc.metadata else ""
    })

    for pno in target_pages:
        page = doc[pno]
        page_elem = ET.SubElement(root, "page", {
            "number": str(pno + 1),
            "width": str(round(page.rect.width, 2)),
            "height": str(round(page.rect.height, 2))
        })

        # Text blocks
        text_page = page.get_text("dict")
        for b in text_page.get("blocks", []):
            if b.get("type") == 0: # text block
                block_elem = ET.SubElement(page_elem, "block", {
                    "bbox": ",".join(str(round(c, 2)) for c in b.get("bbox", []))
                })
                for line in b.get("lines", []):
                    line_elem = ET.SubElement(block_elem, "line", {
                        "bbox": ",".join(str(round(c, 2)) for c in line.get("bbox", []))
                    })
                    for span in line.get("spans", []):
                        span_text = span.get("text", "")
                        if span_text:
                            s_elem = ET.SubElement(line_elem, "span", {
                                "font": span.get("font", ""),
                                "size": str(round(span.get("size", 10), 1)),
                                "color": hex(span.get("color", 0))
                            })
                            s_elem.text = span_text
            elif b.get("type") == 1: # image block
                ET.SubElement(page_elem, "image", {
                    "bbox": ",".join(str(round(c, 2)) for c in b.get("bbox", [])),
                    "width": str(b.get("width", 0)),
                    "height": str(b.get("height", 0))
                })

    doc.close()
    xml_str = ET.tostring(root, encoding="utf-8")
    parsed = minidom.parseString(xml_str)
    return parsed.toprettyxml(indent="  ", encoding="utf-8").decode("utf-8")

def convert_pdf_to_epub(
    pdf_bytes: bytes,
    title: str = "OpenPDF E-Book",
    author: str = "OpenPDF",
    page_target: str = "all"
) -> bytes:
    """
    Converts PDF pages into a standard, fully compliant EPUB 3.0 container.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    target_pages = range(total_pages)
    if page_target.strip().lower() != "all":
        try:
            target_pages = [int(p.strip()) - 1 for p in page_target.split(",") if p.strip().isdigit() and 1 <= int(p.strip()) <= total_pages]
        except Exception:
            target_pages = range(total_pages)

    meta = doc.metadata or {}
    book_title = title.strip() or meta.get("title", "").strip() or "Untitled Document"
    book_author = author.strip() or meta.get("author", "").strip() or "OpenPDF"
    book_id = str(uuid.uuid4())

    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        # 1. mimetype: uncompressed, first in archive
        z.writestr("mimetype", "application/epub+zip", compress_type=zipfile.ZIP_STORED)

        # 2. META-INF/container.xml
        container_xml = """<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>"""
        z.writestr("META-INF/container.xml", container_xml)

        # 3. CSS Stylesheet
        css_content = """
body { font-family: sans-serif; line-height: 1.6; margin: 1.5em; color: #1a1a1a; }
h1, h2, h3 { color: #0f172a; }
p { margin-bottom: 1em; text-align: justify; }
.page-header { font-size: 0.85em; color: #64748b; border-bottom: 1px solid #cbd5e1; margin-bottom: 1.5em; padding-bottom: 0.5em; }
"""
        z.writestr("OEBPS/stylesheet.css", css_content)

        manifest_items = [
            '<item id="style" href="stylesheet.css" media-type="text/css"/>',
            '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>'
        ]
        spine_items = []
        nav_list = []

        # 4. Generate Chapter XHTML for each page
        for idx, pno in enumerate(target_pages):
            page = doc[pno]
            ch_id = f"chapter_{idx + 1}"
            ch_href = f"{ch_id}.xhtml"

            manifest_items.append(f'<item id="{ch_id}" href="{ch_href}" media-type="application/xhtml+xml"/>')
            spine_items.append(f'<itemref idref="{ch_id}"/>')
            nav_list.append(f'<li><a href="{ch_href}">Page {pno + 1}</a></li>')

            # Extract paragraphs from text blocks
            blocks = page.get_text("blocks")
            content_html_parts = []
            for b in blocks:
                btext = b[4].strip()
                if btext:
                    escaped_lines = [line.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;") for line in btext.split("\n")]
                    content_html_parts.append(f"<p>{'<br/>'.join(escaped_lines)}</p>")

            body_inner = "\n".join(content_html_parts) if content_html_parts else "<p><em>[Blank Page or Vector/Image Only]</em></p>"

            ch_html = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head>
  <meta charset="utf-8" />
  <title>Page {pno + 1}</title>
  <link rel="stylesheet" type="text/css" href="stylesheet.css" />
</head>
<body>
  <div class="page-header">Page {pno + 1} of {total_pages}</div>
  {body_inner}
</body>
</html>"""
            z.writestr(f"OEBPS/{ch_href}", ch_html)

        # 5. nav.xhtml
        nav_xhtml = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops">
<head>
  <meta charset="utf-8" />
  <title>Table of Contents</title>
  <link rel="stylesheet" type="text/css" href="stylesheet.css" />
</head>
<body>
  <nav epub:type="toc" id="toc">
    <h1>Table of Contents</h1>
    <ol>
      {''.join(nav_list)}
    </ol>
  </nav>
</body>
</html>"""
        z.writestr("OEBPS/nav.xhtml", nav_xhtml)

        # 6. content.opf
        escaped_title = book_title.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
        escaped_author = book_author.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")

        content_opf = f"""<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="3.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:title>{escaped_title}</dc:title>
    <dc:creator>{escaped_author}</dc:creator>
    <dc:language>en</dc:language>
    <dc:identifier id="BookId">{book_id}</dc:identifier>
    <meta property="dcterms:modified">2026-11-09T00:00:00Z</meta>
  </metadata>
  <manifest>
    {chr(10).join(manifest_items)}
  </manifest>
  <spine>
    {chr(10).join(spine_items)}
  </spine>
</package>"""
        z.writestr("OEBPS/content.opf", content_opf)

    doc.close()
    return buf.getvalue()

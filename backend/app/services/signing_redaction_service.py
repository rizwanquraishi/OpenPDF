import base64
import io
import json
import pymupdf as fitz
from PIL import Image

def hex_to_rgb_float(hex_code: str) -> tuple[float, float, float]:
    hex_code = hex_code.lstrip("#")
    if len(hex_code) == 3:
        hex_code = "".join(c * 2 for c in hex_code)
    if len(hex_code) != 6:
        return (0.0, 0.0, 0.0)
    r = int(hex_code[0:2], 16) / 255.0
    g = int(hex_code[2:4], 16) / 255.0
    b = int(hex_code[4:6], 16) / 255.0
    return (r, g, b)

def sign_pdf(
    pdf_bytes: bytes,
    signature_img_bytes: bytes,
    x: float = 100.0,
    y: float = 100.0,
    width: float = 150.0,
    height: float = 60.0,
    page_target: str = "1",
    rotation: int = 0
) -> bytes:
    """
    Places a visible signature image onto one, multiple, or all pages.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    # Determine pages
    target_pages = []
    if page_target.strip().lower() == "all":
        target_pages = list(range(total_pages))
    else:
        for part in page_target.split(","):
            part = part.strip()
            if "-" in part:
                s, e = part.split("-", 1)
                if s.strip().isdigit() and e.strip().isdigit():
                    start = max(1, int(s.strip()))
                    end = min(total_pages, int(e.strip()))
                    target_pages.extend(range(start - 1, end))
            elif part.isdigit():
                p = int(part)
                if 1 <= p <= total_pages:
                    target_pages.append(p - 1)
    if not target_pages:
        target_pages = [0]

    rect = fitz.Rect(x, y, x + width, y + height)

    for pno in set(target_pages):
        page = doc[pno]
        # Ensure within page bounds
        target_rect = rect & page.rect
        if target_rect.is_empty:
            target_rect = rect
        page.insert_image(rect, stream=signature_img_bytes, rotate=rotation)

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def redact_pdf(
    pdf_bytes: bytes,
    redaction_rects_json: str = "",
    search_text: str = "",
    fill_color_hex: str = "#000000",
    page_target: str = "all"
) -> bytes:
    """
    Permanently removes text and graphics under redaction regions using PyMuPDF's
    built-in apply_redactions(). This destroys underlying text so it cannot be extracted.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    fill_color = hex_to_rgb_float(fill_color_hex)

    # Process search_text if provided
    if search_text.strip():
        for page in doc:
            matches = page.search_for(search_text.strip())
            for m in matches:
                page.add_redact_annot(m, fill=fill_color)
            page.apply_redactions()

    # Process explicit coordinates if provided
    if redaction_rects_json.strip():
        try:
            rects_data = json.loads(redaction_rects_json)
            if isinstance(rects_data, list):
                for item in rects_data:
                    pno = int(item.get("page", 1)) - 1
                    if 0 <= pno < total_pages:
                        page = doc[pno]
                        rx = float(item.get("x", 0))
                        ry = float(item.get("y", 0))
                        rw = float(item.get("width", item.get("w", 100)))
                        rh = float(item.get("height", item.get("h", 30)))
                        r = fitz.Rect(rx, ry, rx + rw, ry + rh)
                        page.add_redact_annot(r, fill=fill_color)
                for page in doc:
                    page.apply_redactions()
        except Exception as e:
            if not search_text.strip():
                raise ValueError(f"Invalid redactions payload: {str(e)}")

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

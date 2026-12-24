from datetime import datetime
import pymupdf as fitz
from PIL import Image
import io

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

def add_header_footer(
    pdf_bytes: bytes,
    header_text: str = "",
    footer_text: str = "",
    header_align: str = "center", # "left", "center", "right"
    footer_align: str = "center",
    font_size: float = 10.0,
    color_hex: str = "#555555",
    top_margin: float = 30.0,
    bottom_margin: float = 30.0,
    page_target: str = "all"
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    color = hex_to_rgb_float(color_hex)
    now_str = datetime.now().strftime("%Y-%m-%d")

    target_pages = range(total_pages)
    if page_target.strip().lower() != "all":
        try:
            target_pages = [int(p.strip()) - 1 for p in page_target.split(",") if p.strip().isdigit() and 1 <= int(p.strip()) <= total_pages]
        except Exception:
            target_pages = range(total_pages)

    for pno in target_pages:
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height

        # Header
        if header_text.strip():
            htext = (header_text.replace("{page}", str(pno + 1))
                               .replace("{total}", str(total_pages))
                               .replace("{date}", now_str))
            text_len = fitz.get_text_length(htext, fontname="helv", fontsize=font_size)
            if header_align == "left":
                hx = 36.0
            elif header_align == "right":
                hx = max(10.0, pw - text_len - 36.0)
            else: # center
                hx = max(10.0, (pw - text_len) / 2.0)
            hy = top_margin
            page.insert_text(fitz.Point(hx, hy), htext, fontname="helv", fontsize=font_size, color=color)

        # Footer
        if footer_text.strip():
            ftext = (footer_text.replace("{page}", str(pno + 1))
                               .replace("{total}", str(total_pages))
                               .replace("{date}", now_str))
            text_len = fitz.get_text_length(ftext, fontname="helv", fontsize=font_size)
            if footer_align == "left":
                fx = 36.0
            elif footer_align == "right":
                fx = max(10.0, pw - text_len - 36.0)
            else: # center
                fx = max(10.0, (pw - text_len) / 2.0)
            fy = ph - bottom_margin
            page.insert_text(fitz.Point(fx, fy), ftext, fontname="helv", fontsize=font_size, color=color)

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def add_pdf_background(
    pdf_bytes: bytes,
    bg_color_hex: str = "",
    bg_image_bytes: bytes | None = None,
    opacity: float = 1.0,
    page_target: str = "all"
) -> bytes:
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

    color = hex_to_rgb_float(bg_color_hex) if bg_color_hex else None

    for pno in target_pages:
        page = doc[pno]
        if bg_image_bytes:
            # If opacity < 1.0, we can apply opacity with PIL
            img_to_insert = bg_image_bytes
            if opacity < 0.99:
                try:
                    pil_img = Image.open(io.BytesIO(bg_image_bytes)).convert("RGBA")
                    alpha = pil_img.split()[3]
                    alpha = alpha.point(lambda p: int(p * opacity))
                    pil_img.putalpha(alpha)
                    out_img_buf = io.BytesIO()
                    pil_img.save(out_img_buf, format="PNG")
                    img_to_insert = out_img_buf.getvalue()
                except Exception:
                    img_to_insert = bg_image_bytes
            page.insert_image(page.rect, stream=img_to_insert, overlay=False)
        elif color:
            page.draw_rect(page.rect, color=color, fill=color, overlay=False)

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def flatten_pdf(
    pdf_bytes: bytes,
    flatten_forms: bool = True,
    flatten_annotations: bool = True
) -> bytes:
    """
    Bakes form fields and annotations into static page content.
    Interactive elements become permanent vector/text graphics.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    if len(doc) == 0:
        raise ValueError("Document contains no pages")

    doc.bake(annots=flatten_annotations, widgets=flatten_forms)
    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def add_attachments_to_pdf(
    pdf_bytes: bytes,
    attachments: list[tuple[str, bytes, str]] # list of (filename, file_bytes, description)
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    if len(doc) == 0:
        raise ValueError("Document contains no pages")

    for fname, data, desc in attachments:
        doc.embfile_add(fname, data, filename=fname, ufilename=fname, desc=desc)

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

import io
import math
import pymupdf as fitz
from PIL import Image

STANDARD_PAGE_SIZES = {
    "a4": (595.28, 841.89),
    "a3": (841.89, 1190.55),
    "a5": (419.53, 595.28),
    "letter": (612.0, 792.0),
    "legal": (612.0, 1008.0),
    "tabloid": (792.0, 1224.0)
}

def convert_pdf_to_grayscale(pdf_bytes: bytes, page_target: str = "all", dpi: int = 150) -> bytes:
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

    out_doc = fitz.open()
    for pno in range(total_pages):
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height
        new_page = out_doc.new_page(width=pw, height=ph)

        if pno in target_pages:
            pix = page.get_pixmap(colorspace=fitz.csGRAY, dpi=dpi)
            new_page.insert_image(fitz.Rect(0, 0, pw, ph), stream=pix.tobytes("png"))
        else:
            new_page.show_pdf_page(fitz.Rect(0, 0, pw, ph), doc, pno)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    out_doc.close()
    return output

def convert_pdf_to_black_and_white(pdf_bytes: bytes, threshold: int = 128, page_target: str = "all", dpi: int = 150) -> bytes:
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

    out_doc = fitz.open()
    for pno in range(total_pages):
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height
        new_page = out_doc.new_page(width=pw, height=ph)

        if pno in target_pages:
            pix = page.get_pixmap(colorspace=fitz.csGRAY, dpi=dpi)
            pil_img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("L")
            bw_img = pil_img.point(lambda x: 255 if x > threshold else 0, mode="1")
            buf = io.BytesIO()
            bw_img.save(buf, format="PNG")
            new_page.insert_image(fitz.Rect(0, 0, pw, ph), stream=buf.getvalue())
        else:
            new_page.show_pdf_page(fitz.Rect(0, 0, pw, ph), doc, pno)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    out_doc.close()
    return output

def n_up_pdf(
    pdf_bytes: bytes,
    pages_per_sheet: int = 2,
    orientation: str = "auto", # "auto", "portrait", "landscape"
    margin: float = 20.0,
    spacing: float = 10.0
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    if pages_per_sheet == 2:
        rows, cols = 1, 2
        force_orient = "landscape"
    elif pages_per_sheet == 4:
        rows, cols = 2, 2
        force_orient = "portrait"
    elif pages_per_sheet == 6:
        rows, cols = 2, 3
        force_orient = "landscape"
    elif pages_per_sheet == 8:
        rows, cols = 2, 4
        force_orient = "landscape"
    elif pages_per_sheet == 9:
        rows, cols = 3, 3
        force_orient = "portrait"
    else:
        rows, cols = 1, 2
        force_orient = "landscape"

    if orientation in ("portrait", "landscape"):
        effective_orient = orientation
    else:
        effective_orient = force_orient

    # Base sheet: A4 standard
    a4_w, a4_h = STANDARD_PAGE_SIZES["a4"]
    if effective_orient == "landscape":
        sheet_w, sheet_h = max(a4_w, a4_h), min(a4_w, a4_h)
    else:
        sheet_w, sheet_h = min(a4_w, a4_h), max(a4_w, a4_h)

    out_doc = fitz.open()
    chunk_size = rows * cols

    for i in range(0, total_pages, chunk_size):
        chunk = list(range(i, min(i + chunk_size, total_pages)))
        sheet = out_doc.new_page(width=sheet_w, height=sheet_h)

        usable_w = sheet_w - (2 * margin) - ((cols - 1) * spacing)
        usable_h = sheet_h - (2 * margin) - ((rows - 1) * spacing)
        cell_w = usable_w / cols
        cell_h = usable_h / rows

        for idx, src_pno in enumerate(chunk):
            r = idx // cols
            c = idx % cols
            cell_x0 = margin + c * (cell_w + spacing)
            cell_y0 = margin + r * (cell_h + spacing)
            cell_rect = fitz.Rect(cell_x0, cell_y0, cell_x0 + cell_w, cell_y0 + cell_h)
            sheet.show_pdf_page(cell_rect, doc, src_pno)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    out_doc.close()
    return output

def create_pdf_booklet(pdf_bytes: bytes, page_size: str = "a4") -> bytes:
    """
    Arranges PDF pages in a 2-up duplex saddle-stitch booklet order.
    Pads to multiple of 4 pages.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    # Pad to multiple of 4
    padded_doc = fitz.open()
    for p in doc:
        pw, ph = p.rect.width, p.rect.height
        new_p = padded_doc.new_page(width=pw, height=ph)
        new_p.show_pdf_page(p.rect, doc, p.number)

    remainder = total_pages % 4
    if remainder != 0:
        needed = 4 - remainder
        sample_w, sample_h = doc[0].rect.width, doc[0].rect.height
        for _ in range(needed):
            padded_doc.new_page(width=sample_w, height=sample_h)

    booklet_total = len(padded_doc)
    sheets = booklet_total // 4

    # Determine booklet sheet dimensions (landscape, 2x page width)
    sample_w = padded_doc[0].rect.width
    sample_h = padded_doc[0].rect.height
    sheet_w = sample_w * 2.0
    sheet_h = sample_h

    out_doc = fitz.open()

    for s in range(sheets):
        # Front side: Left = total - 2*s, Right = 2*s + 1 (1-indexed)
        front_left = booklet_total - 2 * s - 1
        front_right = 2 * s
        front_sheet = out_doc.new_page(width=sheet_w, height=sheet_h)
        front_sheet.show_pdf_page(fitz.Rect(0, 0, sample_w, sheet_h), padded_doc, front_left)
        front_sheet.show_pdf_page(fitz.Rect(sample_w, 0, sheet_w, sheet_h), padded_doc, front_right)

        # Back side: Left = 2*s + 2, Right = total - 2*s - 1 (1-indexed)
        back_left = 2 * s + 1
        back_right = booklet_total - 2 * s - 2
        back_sheet = out_doc.new_page(width=sheet_w, height=sheet_h)
        back_sheet.show_pdf_page(fitz.Rect(0, 0, sample_w, sheet_h), padded_doc, back_left)
        back_sheet.show_pdf_page(fitz.Rect(sample_w, 0, sheet_w, sheet_h), padded_doc, back_right)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    padded_doc.close()
    out_doc.close()
    return output

def add_pdf_margins(
    pdf_bytes: bytes,
    top: float = 36.0,
    bottom: float = 36.0,
    left: float = 36.0,
    right: float = 36.0,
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

    out_doc = fitz.open()
    for pno in range(total_pages):
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height

        if pno in target_pages:
            new_w = pw + left + right
            new_h = ph + top + bottom
            new_page = out_doc.new_page(width=new_w, height=new_h)
            target_rect = fitz.Rect(left, top, left + pw, top + ph)
            new_page.show_pdf_page(target_rect, doc, pno)
        else:
            new_page = out_doc.new_page(width=pw, height=ph)
            new_page.show_pdf_page(page.rect, doc, pno)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    out_doc.close()
    return output

def remove_pdf_margins(
    pdf_bytes: bytes,
    mode: str = "auto", # "auto" or "manual"
    crop_top: float = 0.0,
    crop_bottom: float = 0.0,
    crop_left: float = 0.0,
    crop_right: float = 0.0,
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

    for pno in target_pages:
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height

        if mode.lower() == "auto":
            # Auto-detect content bbox
            bbox = fitz.Rect()
            # Check text blocks
            for b in page.get_text("blocks"):
                bbox |= fitz.Rect(b[:4])
            # Check drawings
            for d in page.get_drawings():
                bbox |= d["rect"]
            # Check images
            for img_info in page.get_images():
                try:
                    for img_rect in page.get_image_rects(img_info[0]):
                        bbox |= img_rect
                except Exception:
                    pass

            if not bbox.is_empty and bbox.width > 20 and bbox.height > 20:
                # Add 15pt safety padding around detected content
                pad = 15.0
                crop_rect = fitz.Rect(
                    max(0, bbox.x0 - pad),
                    max(0, bbox.y0 - pad),
                    min(pw, bbox.x1 + pad),
                    min(ph, bbox.y1 + pad)
                )
                page.set_cropbox(crop_rect)
        else: # manual
            crop_rect = fitz.Rect(
                crop_left,
                crop_top,
                max(crop_left + 20, pw - crop_right),
                max(crop_top + 20, ph - crop_bottom)
            )
            page.set_cropbox(crop_rect)

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def change_pdf_page_size(
    pdf_bytes: bytes,
    target_size: str = "a4",
    orientation: str = "portrait", # "portrait", "landscape"
    custom_width: float = 595.0,
    custom_height: float = 842.0
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    size_key = target_size.strip().lower()
    if size_key in STANDARD_PAGE_SIZES:
        base_w, base_h = STANDARD_PAGE_SIZES[size_key]
    elif size_key == "custom":
        base_w, base_h = custom_width, custom_height
    else:
        base_w, base_h = STANDARD_PAGE_SIZES["a4"]

    if orientation.lower() == "landscape":
        target_w = max(base_w, base_h)
        target_h = min(base_w, base_h)
    else:
        target_w = min(base_w, base_h)
        target_h = max(base_w, base_h)

    out_doc = fitz.open()
    for pno in range(total_pages):
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height

        # Calculate scale to fit preserving aspect ratio
        scale = min(target_w / pw, target_h / ph)
        fit_w = pw * scale
        fit_h = ph * scale
        offset_x = (target_w - fit_w) / 2.0
        offset_y = (target_h - fit_h) / 2.0

        target_rect = fitz.Rect(offset_x, offset_y, offset_x + fit_w, offset_y + fit_h)
        new_page = out_doc.new_page(width=target_w, height=target_h)
        new_page.show_pdf_page(target_rect, doc, pno)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    out_doc.close()
    return output

def add_bleed_crop_marks(
    pdf_bytes: bytes,
    bleed_pt: float = 9.0, # ~3.175 mm
    margin_pt: float = 36.0 # margin for crop marks
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    out_doc = fitz.open()

    for pno in range(total_pages):
        page = doc[pno]
        pw = page.rect.width
        ph = page.rect.height

        total_margin = margin_pt + bleed_pt
        sheet_w = pw + 2 * total_margin
        sheet_h = ph + 2 * total_margin

        new_page = out_doc.new_page(width=sheet_w, height=sheet_h)

        # Place original content in center trim box
        trim_rect = fitz.Rect(total_margin, total_margin, total_margin + pw, total_margin + ph)
        new_page.show_pdf_page(trim_rect, doc, pno)

        # Draw crop marks at the 4 trim corners outside trim box
        # Line length = 18 pt, stroke = 0.5 pt
        line_len = 18.0
        gap = 4.0
        stroke_color = (0.1, 0.1, 0.1)

        x0, y0 = trim_rect.x0, trim_rect.y0
        x1, y1 = trim_rect.x1, trim_rect.y1

        # Top-left corner marks
        new_page.draw_line(fitz.Point(x0, y0 - gap - line_len), fitz.Point(x0, y0 - gap), color=stroke_color, width=0.5)
        new_page.draw_line(fitz.Point(x0 - gap - line_len, y0), fitz.Point(x0 - gap, y0), color=stroke_color, width=0.5)

        # Top-right corner marks
        new_page.draw_line(fitz.Point(x1, y0 - gap - line_len), fitz.Point(x1, y0 - gap), color=stroke_color, width=0.5)
        new_page.draw_line(fitz.Point(x1 + gap, y0), fitz.Point(x1 + gap + line_len, y0), color=stroke_color, width=0.5)

        # Bottom-left corner marks
        new_page.draw_line(fitz.Point(x0, y1 + gap), fitz.Point(x0, y1 + gap + line_len), color=stroke_color, width=0.5)
        new_page.draw_line(fitz.Point(x0 - gap - line_len, y1), fitz.Point(x0 - gap, y1), color=stroke_color, width=0.5)

        # Bottom-right corner marks
        new_page.draw_line(fitz.Point(x1, y1 + gap), fitz.Point(x1, y1 + gap + line_len), color=stroke_color, width=0.5)
        new_page.draw_line(fitz.Point(x1 + gap, y1), fitz.Point(x1 + gap + line_len, y1), color=stroke_color, width=0.5)

    output = out_doc.tobytes(deflate=True)
    doc.close()
    out_doc.close()
    return output

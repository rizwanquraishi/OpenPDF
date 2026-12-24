import csv
import io
import json
import pymupdf as fitz
from typing import Any

def hex_to_rgb_float(hex_code: str) -> tuple[float, float, float]:
    hex_code = hex_code.lstrip("#")
    if len(hex_code) == 3:
        hex_code = "".join(c * 2 for c in hex_code)
    if len(hex_code) != 6:
        return (1.0, 1.0, 0.0) # default yellow
    r = int(hex_code[0:2], 16) / 255.0
    g = int(hex_code[2:4], 16) / 255.0
    b = int(hex_code[4:6], 16) / 255.0
    return (r, g, b)

def apply_text_markup_annotation(
    pdf_bytes: bytes,
    annot_kind: str = "highlight", # "highlight", "underline", "strikeout"
    search_text: str = "",
    rects_json: str = "",
    color_hex: str = "#FFFF00",
    opacity: float = 1.0,
    page_target: str = "all"
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    color = hex_to_rgb_float(color_hex)

    # Search-based markup
    if search_text.strip():
        for page in doc:
            quads = page.search_for(search_text.strip(), quads=True)
            if not quads:
                rects = page.search_for(search_text.strip())
                for r in rects:
                    if annot_kind == "highlight":
                        annot = page.add_highlight_annot(r)
                    elif annot_kind == "underline":
                        annot = page.add_underline_annot(r)
                    elif annot_kind == "strikeout":
                        annot = page.add_strikeout_annot(r)
                    else:
                        annot = page.add_highlight_annot(r)
                    annot.set_colors(stroke=color)
                    annot.set_opacity(opacity)
                    annot.update()
            else:
                for q in quads:
                    if annot_kind == "highlight":
                        annot = page.add_highlight_annot(q)
                    elif annot_kind == "underline":
                        annot = page.add_underline_annot(q)
                    elif annot_kind == "strikeout":
                        annot = page.add_strikeout_annot(q)
                    else:
                        annot = page.add_highlight_annot(q)
                    annot.set_colors(stroke=color)
                    annot.set_opacity(opacity)
                    annot.update()

    # Rect-based markup
    if rects_json.strip():
        try:
            rects_list = json.loads(rects_json)
            for item in rects_list:
                pno = int(item.get("page", 1)) - 1
                if 0 <= pno < total_pages:
                    page = doc[pno]
                    rx = float(item.get("x", 0))
                    ry = float(item.get("y", 0))
                    rw = float(item.get("width", item.get("w", 100)))
                    rh = float(item.get("height", item.get("h", 20)))
                    r = fitz.Rect(rx, ry, rx + rw, ry + rh)
                    if annot_kind == "highlight":
                        annot = page.add_highlight_annot(r)
                    elif annot_kind == "underline":
                        annot = page.add_underline_annot(r)
                    elif annot_kind == "strikeout":
                        annot = page.add_strikeout_annot(r)
                    else:
                        annot = page.add_highlight_annot(r)
                    annot.set_colors(stroke=color)
                    annot.set_opacity(opacity)
                    annot.update()
        except Exception:
            pass

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def add_comments_to_pdf(
    pdf_bytes: bytes,
    comments_json: str = "",
    text: str = "",
    x: float = 50.0,
    y: float = 50.0,
    page_num: int = 1,
    author: str = "OpenPDF User",
    color_hex: str = "#FFCC00"
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    color = hex_to_rgb_float(color_hex)

    # Batch comments
    if comments_json.strip():
        try:
            items = json.loads(comments_json)
            for c in items:
                pno = int(c.get("page", 1)) - 1
                if 0 <= pno < total_pages:
                    page = doc[pno]
                    px = float(c.get("x", 50))
                    py = float(c.get("y", 50))
                    comm_text = str(c.get("text", "")).strip()
                    comm_author = str(c.get("author", author)).strip()
                    if comm_text:
                        annot = page.add_text_annot(fitz.Point(px, py), comm_text)
                        annot.set_info(content=comm_text, title=comm_author)
                        annot.set_colors(stroke=color)
                        annot.update()
        except Exception:
            pass

    # Single comment
    if text.strip():
        pno = max(0, min(total_pages - 1, page_num - 1))
        page = doc[pno]
        annot = page.add_text_annot(fitz.Point(x, y), text.strip())
        annot.set_info(content=text.strip(), title=author)
        annot.set_colors(stroke=color)
        annot.update()

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def draw_on_pdf(
    pdf_bytes: bytes,
    drawings_json: str = ""
) -> bytes:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    if drawings_json.strip():
        try:
            drawings = json.loads(drawings_json)
            if not isinstance(drawings, list):
                drawings = [drawings]

            for item in drawings:
                try:
                    pno = int(item.get("page", 1)) - 1
                    if not (0 <= pno < total_pages):
                        continue
                    page = doc[pno]
                    dtype = item.get("type", "freehand").lower()
                    color = hex_to_rgb_float(item.get("color", "#FF0000"))
                    width = float(item.get("width", 2.0))

                    if dtype in ("freehand", "ink"):
                        points = item.get("points", [])
                        if len(points) >= 2:
                            stroke = [(float(pt[0]), float(pt[1])) for pt in points]
                            annot = page.add_ink_annot([stroke])
                            annot.set_colors(stroke=color)
                            annot.set_border(width=width)
                            annot.update()
                    elif dtype == "line":
                        p1 = item.get("p1", [0, 0])
                        p2 = item.get("p2", [100, 100])
                        annot = page.add_line_annot(fitz.Point(p1[0], p1[1]), fitz.Point(p2[0], p2[1]))
                        annot.set_colors(stroke=color)
                        annot.set_border(width=width)
                        annot.update()
                    elif dtype in ("rect", "rectangle"):
                        rx = float(item.get("x", 10))
                        ry = float(item.get("y", 10))
                        rw = float(item.get("w", item.get("width", 100)))
                        rh = float(item.get("h", item.get("height", 60)))
                        r = fitz.Rect(rx, ry, rx + rw, ry + rh)
                        annot = page.add_rect_annot(r)
                        annot.set_colors(stroke=color)
                        if item.get("fill_color"):
                            annot.set_colors(stroke=color, fill=hex_to_rgb_float(item.get("fill_color")))
                        annot.set_border(width=width)
                        annot.update()
                    elif dtype in ("circle", "ellipse"):
                        cx = float(item.get("cx", item.get("x", 50)))
                        cy = float(item.get("cy", item.get("y", 50)))
                        rad = float(item.get("radius", item.get("r", 30)))
                        r = fitz.Rect(cx - rad, cy - rad, cx + rad, cy + rad)
                        annot = page.add_circle_annot(r)
                        annot.set_colors(stroke=color)
                        if item.get("fill_color"):
                            annot.set_colors(stroke=color, fill=hex_to_rgb_float(item.get("fill_color")))
                        annot.set_border(width=width)
                        annot.update()
                    elif dtype == "arrow":
                        p1 = item.get("p1", [0, 0])
                        p2 = item.get("p2", [100, 100])
                        annot = page.add_line_annot(fitz.Point(p1[0], p1[1]), fitz.Point(p2[0], p2[1]))
                        annot.set_colors(stroke=color)
                        annot.set_line_ends(fitz.PDF_ANNOT_LE_NONE, fitz.PDF_ANNOT_LE_CLOSED_ARROW)
                        annot.set_border(width=width)
                        annot.update()
                except Exception:
                    continue
        except Exception:
            pass

    output = doc.tobytes(deflate=True)
    doc.close()
    return output

def remove_annotations_from_pdf(
    pdf_bytes: bytes,
    annot_filter: str = "all", # "all", "highlight", "underline", "strikeout", "text", "ink", "shapes"
    page_target: str = "all"
) -> tuple[bytes, int]:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    filter_lower = annot_filter.lower().strip()
    removed_count = 0

    target_pages = range(total_pages)
    if page_target.strip().lower() != "all":
        try:
            target_pages = [int(p.strip()) - 1 for p in page_target.split(",") if p.strip().isdigit() and 1 <= int(p.strip()) <= total_pages]
        except Exception:
            target_pages = range(total_pages)

    for pno in target_pages:
        page = doc[pno]
        annots = list(page.annots())
        for annot in annots:
            kind_name = annot.type[1].lower() if annot.type and len(annot.type) > 1 else ""
            should_delete = False

            if filter_lower == "all":
                should_delete = True
            elif filter_lower in ("highlight", "highlights") and "highlight" in kind_name:
                should_delete = True
            elif filter_lower in ("underline", "underlines") and "underline" in kind_name:
                should_delete = True
            elif filter_lower in ("strikeout", "strikethrough") and ("strikeout" in kind_name or "strike" in kind_name):
                should_delete = True
            elif filter_lower in ("text", "comment", "comments", "sticky") and "text" in kind_name:
                should_delete = True
            elif filter_lower in ("ink", "drawing", "drawings") and "ink" in kind_name:
                should_delete = True
            elif filter_lower in ("shapes", "shape") and any(s in kind_name for s in ("square", "circle", "line", "poly")):
                should_delete = True

            if should_delete:
                page.delete_annot(annot)
                removed_count += 1

    output = doc.tobytes(deflate=True)
    doc.close()
    return output, removed_count

def extract_annotations_from_pdf(pdf_bytes: bytes) -> list[dict[str, Any]]:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    extracted = []
    for pno, page in enumerate(doc):
        for annot in page.annots():
            kind = annot.type[1] if annot.type and len(annot.type) > 1 else "Unknown"
            info = annot.info or {}
            extracted.append({
                "page": pno + 1,
                "type": kind,
                "content": info.get("content", ""),
                "author": info.get("title", ""),
                "creation_date": info.get("creationDate", ""),
                "mod_date": info.get("modDate", ""),
                "rect": [round(c, 2) for c in annot.rect]
            })
    doc.close()
    return extracted

def annotations_to_csv(annotations: list[dict[str, Any]]) -> str:
    output = io.StringIO()
    writer = csv.DictWriter(output, fieldnames=["page", "type", "content", "author", "creation_date", "mod_date", "rect"])
    writer.writeheader()
    for row in annotations:
        writer.writerow({
            "page": row["page"],
            "type": row["type"],
            "content": row["content"],
            "author": row["author"],
            "creation_date": row["creation_date"],
            "mod_date": row["mod_date"],
            "rect": str(row["rect"])
        })
    return output.getvalue()

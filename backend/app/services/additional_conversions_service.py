import io
import pymupdf as fitz
from PIL import Image
from ..services.pdf_organize import package_as_zip

def convert_pdf_to_html(pdf_bytes: bytes, page_target: str = "all") -> str:
    """
    Converts PDF pages into clean HTML with embedded CSS styling.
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

    html_parts = []
    html_parts.append("""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>OpenPDF Document</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 20px; }
  .pdf-container { max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; }
  .pdf-page { background: #ffffff; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1); border-radius: 8px; padding: 32px; overflow: hidden; position: relative; }
  .page-num { font-size: 12px; color: #94a3b8; text-align: right; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
  p { margin: 0 0 12px 0; line-height: 1.6; color: #1e293b; }
  img { max-width: 100%; height: auto; }
</style>
</head>
<body>
<div class="pdf-container">
""")

    for pno in target_pages:
        page = doc[pno]
        page_html = page.get_text("html")
        html_parts.append(f'<div class="pdf-page">\n<div class="page-num">Page {pno + 1} of {total_pages}</div>\n')
        html_parts.append(page_html)
        html_parts.append('</div>\n')

    html_parts.append("""</div>
</body>
</html>
""")
    doc.close()
    return "".join(html_parts)

def convert_pdf_to_markdown(pdf_bytes: bytes, page_target: str = "all") -> str:
    """
    Converts PDF text structure into Markdown.
    Uses pymupdf4llm for superior heading, list, and table extraction.
    """
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    total_pages = len(doc)
    if total_pages == 0:
        raise ValueError("Document contains no pages")

    try:
        import pymupdf4llm
        # Determine page chunks if needed
        if page_target.strip().lower() != "all":
            pages_list = [int(p.strip()) - 1 for p in page_target.split(",") if p.strip().isdigit() and 1 <= int(p.strip()) <= total_pages]
            md_text = pymupdf4llm.to_markdown(doc, pages=pages_list)
        else:
            md_text = pymupdf4llm.to_markdown(doc)
        doc.close()
        return md_text
    except Exception:
        # Fallback block extraction
        md_lines = []
        for pno, page in enumerate(doc):
            md_lines.append(f"\n## Page {pno + 1}\n\n")
            blocks = page.get_text("blocks")
            for b in blocks:
                text = b[4].strip()
                if text:
                    md_lines.append(f"{text}\n\n")
        doc.close()
        return "".join(md_lines)

def convert_pdf_to_rtf(pdf_bytes: bytes, page_target: str = "all") -> str:
    """
    Generates a valid standard Rich Text Format (.rtf) file from PDF content.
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

    def escape_rtf(text: str) -> str:
        res = []
        for c in text:
            if c == "\\": res.append("\\\\")
            elif c == "{": res.append("\\{")
            elif c == "}": res.append("\\}")
            elif ord(c) > 127:
                res.append(f"\\u{ord(c)}?")
            else:
                res.append(c)
        return "".join(res)

    rtf_parts = [
        "{\\rtf1\\ansi\\ansicpg1252\\deff0\\nouicompat\\deflang1033",
        "{\\fonttbl{\\f0\\fnil\\fcharset0 Arial;}{\\f1\\fnil\\fcharset0 Times New Roman;}}",
        "{\\colortbl ;\\red0\\green0\\blue0;\\red100\\green100\\blue100;}",
        "\\viewkind4\\uc1\\pard\\cf1\\f0\\fs22 "
    ]

    for pno in target_pages:
        page = doc[pno]
        rtf_parts.append(f"\\par\\cf2\\fs18 --- Page {pno + 1} ---\\cf1\\fs22\\par ")
        blocks = page.get_text("blocks")
        for b in blocks:
            btext = b[4].strip()
            if btext:
                for line in btext.split("\n"):
                    rtf_parts.append(escape_rtf(line) + "\\par\n")
                rtf_parts.append("\\par\n")

    rtf_parts.append("}")
    doc.close()
    return "".join(rtf_parts)

def convert_pdf_to_svg(pdf_bytes: bytes, page_target: str = "all") -> tuple[list[tuple[str, bytes]], bytes]:
    """
    Converts PDF pages into vector SVG files.
    Returns list of (filename, svg_bytes) and packaged zip bytes.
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

    svg_files = []
    for pno in target_pages:
        page = doc[pno]
        svg_str = page.get_svg_image()
        svg_bytes = svg_str.encode("utf-8")
        svg_files.append((f"page_{pno + 1}.svg", svg_bytes))

    doc.close()
    zip_bytes = package_as_zip(svg_files) if len(svg_files) > 1 else b""
    return svg_files, zip_bytes

def convert_pdf_to_bmp(
    pdf_bytes: bytes,
    dpi: int = 150,
    colorspace: str = "rgb", # "rgb" or "gray"
    page_target: str = "all"
) -> tuple[list[tuple[str, bytes]], bytes]:
    """
    Converts PDF pages into BMP image files.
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

    cs = fitz.csGRAY if colorspace.lower() == "gray" else fitz.csRGB
    bmp_files = []

    for pno in target_pages:
        page = doc[pno]
        pix = page.get_pixmap(dpi=dpi, colorspace=cs)
        pil_img = Image.open(io.BytesIO(pix.tobytes("png")))
        buf = io.BytesIO()
        pil_img.save(buf, format="BMP")
        bmp_files.append((f"page_{pno + 1}.bmp", buf.getvalue()))

    doc.close()
    zip_bytes = package_as_zip(bmp_files) if len(bmp_files) > 1 else b""
    return bmp_files, zip_bytes

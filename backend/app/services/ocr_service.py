import io
from pathlib import Path
import pymupdf

TESSDATA_DIR = str(Path(__file__).resolve().parent.parent.parent / "tessdata")

def run_ocr_text(pdf_bytes: bytes, language: str = "eng", pages: list[int] | None = None) -> str:
    # PyMuPDF supports language codes like "eng", "hin", etc.
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    target_pages = set(pages) if pages else set(range(1, doc.page_count + 1))
    results = []

    for p in range(1, doc.page_count + 1):
        if p in target_pages:
            page = doc[p - 1]
            try:
                tp = page.get_textpage_ocr(language=language, tessdata=TESSDATA_DIR, dpi=150)
                text = tp.extractText()
            except Exception:
                # Fallback to standard text extraction if OCR fails or text already present
                text = page.get_text()
                
            results.append(f"--- Page {p} ---\n\n{text.strip()}\n")

    doc.close()
    return "\n".join(results)

def make_searchable_pdf(pdf_bytes: bytes, language: str = "eng", pages: list[int] | None = None) -> bytes:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    target_pages = set(pages) if pages else set(range(1, doc.page_count + 1))

    for p in range(1, doc.page_count + 1):
        if p in target_pages:
            page = doc[p - 1]
            # Check if page already has text
            existing_text = page.get_text().strip()
            if len(existing_text) > 30:
                continue

            try:
                tp = page.get_textpage_ocr(language=language, tessdata=TESSDATA_DIR, dpi=150)
                words = tp.extractWORDS()
                for w in words:
                    rect = pymupdf.Rect(w[:4])
                    # insert text with render_mode=3 (invisible text layer)
                    # Coordinates bl is bottom-left
                    page.insert_text(
                        rect.bl,
                        w[4],
                        fontsize=max(6, rect.height * 0.8),
                        render_mode=3
                    )
            except Exception:
                pass

    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

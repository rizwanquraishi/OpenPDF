import pymupdf
import re

def sanitize_title(title: str) -> str:
    cleaned = re.sub(r'[^a-zA-Z0-9_\- ]', '_', title).strip()
    return cleaned[:50] or "section"

def add_bookmarks_to_pdf(pdf_bytes: bytes, bookmarks: list[dict]) -> bytes:
    # bookmarks: [{"title": "Chapter 1", "page": 1, "level": 1}, ...]
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    total_pages = doc.page_count

    toc = []
    for b in bookmarks:
        lvl = int(b.get("level", 1))
        title = str(b.get("title", "Bookmark")).strip()
        page = max(1, min(total_pages, int(b.get("page", 1))))
        toc.append([lvl, title, page])

    doc.set_toc(toc)
    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

def remove_bookmarks_from_pdf(pdf_bytes: bytes) -> bytes:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    doc.set_toc([])
    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

def get_bookmarks_from_pdf(pdf_bytes: bytes) -> list[dict]:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    raw_toc = doc.get_toc()
    doc.close()
    return [{"level": item[0], "title": item[1], "page": item[2]} for item in raw_toc]

def split_pdf_by_bookmarks(pdf_bytes: bytes, target_level: int = 1) -> list[tuple[str, bytes]]:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    raw_toc = doc.get_toc()
    total_pages = doc.page_count

    # Filter bookmarks by level
    bookmarks = [item for item in raw_toc if item[0] <= target_level]
    if not bookmarks:
        # Fallback: split in half or return original
        doc.close()
        raise ValueError("No bookmarks found at the selected level to split by.")

    results = []
    for idx, bm in enumerate(bookmarks):
        level, title, start_page = bm
        if idx + 1 < len(bookmarks):
            next_start = bookmarks[idx + 1][2]
            end_page = max(start_page, next_start - 1)
        else:
            end_page = total_pages

        start_idx = max(0, start_page - 1)
        end_idx = min(total_pages - 1, end_page - 1)

        if start_idx <= end_idx:
            sub_doc = pymupdf.open()
            sub_doc.insert_pdf(doc, from_page=start_idx, to_page=end_idx)
            safe_name = f"{idx + 1}_{sanitize_title(title)}.pdf"
            results.append((safe_name, sub_doc.tobytes(deflate=True)))
            sub_doc.close()

    doc.close()
    return results

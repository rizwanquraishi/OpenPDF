import io
import difflib
import pymupdf
import pypdf

def compare_two_pdfs(pdf1_bytes: bytes, pdf2_bytes: bytes) -> dict:
    doc1 = pymupdf.open(stream=pdf1_bytes, filetype="pdf")
    doc2 = pymupdf.open(stream=pdf2_bytes, filetype="pdf")

    p1_count = doc1.page_count
    p2_count = doc2.page_count
    max_pages = max(p1_count, p2_count)

    page_diffs = []
    total_added = 0
    total_removed = 0
    total_modified = 0

    for i in range(max_pages):
        text1 = doc1[i].get_text().splitlines() if i < p1_count else []
        text2 = doc2[i].get_text().splitlines() if i < p2_count else []

        differ = difflib.unified_diff(
            text1, text2,
            fromfile=f"Doc 1 (Page {i + 1})",
            tofile=f"Doc 2 (Page {i + 1})",
            lineterm=""
        )
        diff_lines = list(differ)

        added = sum(1 for line in diff_lines if line.startswith("+") and not line.startswith("+++"))
        removed = sum(1 for line in diff_lines if line.startswith("-") and not line.startswith("---"))
        total_added += added
        total_removed += removed

        has_diff = len(diff_lines) > 0
        if has_diff:
            total_modified += 1

        page_diffs.append({
            "page": i + 1,
            "has_differences": has_diff,
            "added_lines": added,
            "removed_lines": removed,
            "diff_preview": "\n".join(diff_lines[:30])
        })

    doc1.close()
    doc2.close()

    return {
        "identical": (total_added == 0 and total_removed == 0 and p1_count == p2_count),
        "doc1_pages": p1_count,
        "doc2_pages": p2_count,
        "total_added_lines": total_added,
        "total_removed_lines": total_removed,
        "pages_with_differences": total_modified,
        "page_details": page_diffs
    }

def repair_pdf(pdf_bytes: bytes) -> tuple[bytes, dict]:
    report = {
        "repaired": False,
        "pages_recovered": 0,
        "original_size": len(pdf_bytes),
        "notes": []
    }

    # Attempt 1: PyMuPDF repair & xref reconstruction
    try:
        doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
        page_count = doc.page_count
        report["pages_recovered"] = page_count
        
        # Rewrite clean xref and streams
        repaired_bytes = doc.tobytes(
            garbage=4,
            deflate=True,
            clean=True
        )
        doc.close()
        report["repaired"] = True
        report["notes"].append("Rebuilt cross-reference tables and sanitized object streams.")
        return repaired_bytes, report
    except Exception as e:
        report["notes"].append(f"PyMuPDF repair encountered: {str(e)}")

    # Attempt 2: pypdf robust reader/writer
    try:
        reader = pypdf.PdfReader(io.BytesIO(pdf_bytes), strict=False)
        writer = pypdf.PdfWriter()
        for p in reader.pages:
            writer.add_page(p)
        bio = io.BytesIO()
        writer.write(bio)
        repaired = bio.getvalue()
        report["repaired"] = True
        report["pages_recovered"] = len(writer.pages)
        report["notes"].append("Reconstructed document structure using pypdf parser.")
        return repaired, report
    except Exception as e2:
        report["notes"].append(f"pypdf recovery encountered: {str(e2)}")

    raise ValueError("The PDF document is critically damaged and cannot be recovered.")

def view_pdf_metadata(pdf_bytes: bytes) -> dict:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    meta = doc.metadata or {}

    info = {
        "title": meta.get("title", ""),
        "author": meta.get("author", ""),
        "subject": meta.get("subject", ""),
        "keywords": meta.get("keywords", ""),
        "creator": meta.get("creator", ""),
        "producer": meta.get("producer", ""),
        "creation_date": meta.get("creationDate", ""),
        "modification_date": meta.get("modDate", ""),
        "pdf_format": meta.get("format", ""),
        "page_count": doc.page_count,
        "is_encrypted": doc.is_encrypted,
        "file_size": len(pdf_bytes),
        "embedded_files": doc.embfile_names() if hasattr(doc, "embfile_names") else []
    }
    doc.close()
    return info

def edit_pdf_metadata(
    pdf_bytes: bytes,
    title: str | None = None,
    author: str | None = None,
    subject: str | None = None,
    keywords: str | None = None,
    creator: str | None = None,
    producer: str | None = None
) -> bytes:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    current_meta = doc.metadata or {}

    new_meta = dict(current_meta)
    if title is not None:
        new_meta["title"] = title
    if author is not None:
        new_meta["author"] = author
    if subject is not None:
        new_meta["subject"] = subject
    if keywords is not None:
        new_meta["keywords"] = keywords
    if creator is not None:
        new_meta["creator"] = creator
    if producer is not None:
        new_meta["producer"] = producer

    doc.set_metadata(new_meta)
    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

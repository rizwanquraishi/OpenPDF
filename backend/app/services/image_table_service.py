import io
import pymupdf
import pdfplumber
import openpyxl

def extract_images_from_pdf(pdf_bytes: bytes) -> list[tuple[str, bytes, dict]]:
    # Returns list of (filename, image_bytes, metadata_dict)
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    extracted = []
    seen_xrefs = set()
    img_idx = 1

    for page_num, page in enumerate(doc, 1):
        image_list = page.get_images(full=True)
        for img in image_list:
            xref = img[0]
            if xref in seen_xrefs:
                continue
            seen_xrefs.add(xref)

            try:
                base_img = doc.extract_image(xref)
                if not base_img:
                    continue
                img_data = base_img["image"]
                ext = base_img.get("ext", "png")
                w = base_img.get("width", 0)
                h = base_img.get("height", 0)
                colorspace = base_img.get("colorspace", "RGB")

                filename = f"image_{img_idx}_p{page_num}.{ext}"
                meta = {
                    "width": w,
                    "height": h,
                    "format": ext.upper(),
                    "colorspace": colorspace,
                    "page": page_num
                }
                extracted.append((filename, img_data, meta))
                img_idx += 1
            except Exception:
                continue

    doc.close()
    return extracted

def extract_tables_from_pdf(pdf_bytes: bytes) -> tuple[bytes, str, list[dict]]:
    # Returns (xlsx_bytes, csv_string, preview_tables_list)
    wb = openpyxl.Workbook()
    # Remove default sheet
    default_sheet = wb.active
    wb.remove(default_sheet)

    csv_lines = []
    preview_tables = []
    table_count = 0

    # Try pdfplumber first for precise table borders and cell alignment
    try:
        with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
            for page_idx, page in enumerate(pdf.pages, 1):
                tables = page.extract_tables()
                for t_idx, table in enumerate(tables, 1):
                    if not table or len(table) == 0:
                        continue
                    table_count += 1
                    sheet_name = f"P{page_idx}_Table{t_idx}"[:31]
                    ws = wb.create_sheet(title=sheet_name)
                    
                    clean_rows = []
                    for row in table:
                        clean_row = [str(c or "").strip() for c in row]
                        ws.append(clean_row)
                        csv_lines.append(",".join(f'"{c}"' for c in clean_row))
                        clean_rows.append(clean_row)
                    csv_lines.append("")

                    preview_tables.append({
                        "name": sheet_name,
                        "page": page_idx,
                        "rows_count": len(clean_rows),
                        "cols_count": len(clean_rows[0]) if clean_rows else 0,
                        "data": clean_rows[:15] # preview top 15 rows
                    })
    except Exception:
        pass

    # Fallback to PyMuPDF find_tables if pdfplumber found no tables
    if table_count == 0:
        doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
        for page_idx, page in enumerate(doc, 1):
            tabs = page.find_tables()
            if tabs.tables:
                for t_idx, tab in enumerate(tabs.tables, 1):
                    table_count += 1
                    sheet_name = f"P{page_idx}_Table{t_idx}"[:31]
                    ws = wb.create_sheet(title=sheet_name)
                    data = tab.extract()
                    clean_rows = []
                    for row in data:
                        clean_row = [str(c or "").strip() for c in row]
                        ws.append(clean_row)
                        csv_lines.append(",".join(f'"{c}"' for c in clean_row))
                        clean_rows.append(clean_row)
                    csv_lines.append("")

                    preview_tables.append({
                        "name": sheet_name,
                        "page": page_idx,
                        "rows_count": len(clean_rows),
                        "cols_count": len(clean_rows[0]) if clean_rows else 0,
                        "data": clean_rows[:15]
                    })
        doc.close()

    # If still no tables found, extract lines as a single fallback table
    if table_count == 0:
        doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
        ws = wb.create_sheet(title="Extracted Data")
        rows = []
        for page in doc:
            for line in page.get_text().splitlines():
                if line.strip():
                    parts = [p.strip() for p in line.split("   ") if p.strip()] or [line.strip()]
                    ws.append(parts)
                    rows.append(parts)
                    csv_lines.append(",".join(f'"{p}"' for p in parts))
        doc.close()
        preview_tables.append({
            "name": "Text Lines",
            "page": 1,
            "rows_count": len(rows),
            "cols_count": 1,
            "data": rows[:15]
        })

    bio = io.BytesIO()
    wb.save(bio)
    return bio.getvalue(), "\n".join(csv_lines), preview_tables

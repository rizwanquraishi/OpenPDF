import json
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Response
from ..config import MAX_UPLOAD_SIZE_BYTES
from ..utils.file_validation import validate_pdf_upload, sanitize_filename
from ..services.pdf_organize import package_as_zip
from ..services.ocr_service import run_ocr_text, make_searchable_pdf
from ..services.image_table_service import extract_images_from_pdf, extract_tables_from_pdf
from ..services.analysis_service import (
    compare_two_pdfs, repair_pdf, view_pdf_metadata, edit_pdf_metadata
)
from ..services.bookmark_service import (
    add_bookmarks_to_pdf, remove_bookmarks_from_pdf, split_pdf_by_bookmarks
)
from ..services.form_attachment_service import (
    fill_pdf_forms, create_fillable_pdf, extract_form_data, extract_pdf_attachments
)
from ..services.advanced_service import (
    inspect_pdf_fonts, check_pdf_links, convert_pdf_to_tiff,
    set_pdf_page_labels, verify_pdf_signatures
)

router = APIRouter(prefix="/api", tags=["Advanced Tools"])

# --- CATEGORY A: OCR & EXTRACTION ---

@router.post("/ocr")
async def api_ocr_pdf(
    file: UploadFile = File(...),
    language: str = Form("eng"),
    pages: str = Form("")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")
    page_numbers = None
    if pages.strip():
        try:
            page_numbers = json.loads(pages) if pages.startswith("[") else [int(p.strip()) for p in pages.split(",") if p.strip().isdigit()]
        except Exception:
            pass

    try:
        text_result = run_ocr_text(pdf_bytes, language=language, pages=page_numbers)
        return Response(
            content=text_result.encode("utf-8"),
            media_type="text/plain; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_ocr.txt"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"OCR recognition failed: {str(e)}")

@router.post("/searchable-pdf")
async def api_make_searchable_pdf(
    file: UploadFile = File(...),
    language: str = Form("eng"),
    pages: str = Form("")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")
    page_numbers = None
    if pages.strip():
        try:
            page_numbers = json.loads(pages) if pages.startswith("[") else [int(p.strip()) for p in pages.split(",") if p.strip().isdigit()]
        except Exception:
            pass

    try:
        searchable_bytes = make_searchable_pdf(pdf_bytes, language=language, pages=page_numbers)
        return Response(
            content=searchable_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_searchable.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to generate searchable PDF: {str(e)}")

@router.post("/extract-images")
async def api_extract_images(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        images = extract_images_from_pdf(pdf_bytes)
        if not images:
            raise HTTPException(status_code=400, detail="No embedded raster images found in this PDF.")

        if len(images) == 1:
            fname, data, _ = images[0]
            return Response(
                content=data,
                media_type="image/png",
                headers={"Content-Disposition": f'attachment; filename="{fname}"'}
            )
        else:
            files_to_zip = [(img[0], img[1]) for img in images]
            zip_bytes = package_as_zip(files_to_zip)
            return Response(
                content=zip_bytes,
                media_type="application/zip",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_images.zip"'}
            )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to extract images: {str(e)}")

@router.post("/extract-tables")
async def api_extract_tables(
    file: UploadFile = File(...),
    export_format: str = Form("xlsx") # xlsx or csv
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        xlsx_bytes, csv_str, preview = extract_tables_from_pdf(pdf_bytes)
        if export_format.lower() == "csv":
            return Response(
                content=csv_str.encode("utf-8"),
                media_type="text/csv",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_tables.csv"'}
            )
        else:
            return Response(
                content=xlsx_bytes,
                media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_tables.xlsx"'}
            )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to extract tables: {str(e)}")

# --- CATEGORY B: DOCUMENT ANALYSIS ---

@router.post("/compare-pdf")
async def api_compare_pdfs(
    file1: UploadFile = File(...),
    file2: UploadFile = File(...)
):
    b1 = await validate_pdf_upload(file1, MAX_UPLOAD_SIZE_BYTES)
    b2 = await validate_pdf_upload(file2, MAX_UPLOAD_SIZE_BYTES)

    try:
        report = compare_two_pdfs(b1, b2)
        return report
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to compare PDFs: {str(e)}")

@router.post("/repair-pdf")
async def api_repair_pdf(file: UploadFile = File(...)):
    raw = await file.read()
    if len(raw) == 0:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        repaired_bytes, report = repair_pdf(raw)
        return Response(
            content=repaired_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_repaired.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Repair failed: {str(e)}")

@router.post("/metadata-viewer")
async def api_metadata_viewer(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    try:
        info = view_pdf_metadata(pdf_bytes)
        return info
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to read metadata: {str(e)}")

@router.post("/edit-metadata")
async def api_edit_metadata(
    file: UploadFile = File(...),
    title: str = Form(None),
    author: str = Form(None),
    subject: str = Form(None),
    keywords: str = Form(None),
    creator: str = Form(None),
    producer: str = Form(None)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf")

    try:
        updated_bytes = edit_pdf_metadata(
            pdf_bytes,
            title=title,
            author=author,
            subject=subject,
            keywords=keywords,
            creator=creator,
            producer=producer
        )
        return Response(
            content=updated_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="updated_{base_name}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to update metadata: {str(e)}")

# --- CATEGORY C: BOOKMARKS ---

@router.post("/add-bookmarks")
async def api_add_bookmarks(
    file: UploadFile = File(...),
    bookmarks_json: str = Form(...) # JSON list of {"title": "Ch 1", "page": 1, "level": 1}
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf")

    try:
        bm_list = json.loads(bookmarks_json)
        updated = add_bookmarks_to_pdf(pdf_bytes, bm_list)
        return Response(
            content=updated,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="bookmarked_{base_name}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add bookmarks: {str(e)}")

@router.post("/remove-bookmarks")
async def api_remove_bookmarks(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf")

    try:
        updated = remove_bookmarks_from_pdf(pdf_bytes)
        return Response(
            content=updated,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="no_bookmarks_{base_name}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to remove bookmarks: {str(e)}")

@router.post("/split-by-bookmarks")
async def api_split_by_bookmarks(
    file: UploadFile = File(...),
    level: int = Form(1)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        parts = split_pdf_by_bookmarks(pdf_bytes, target_level=level)
        if not parts:
            raise HTTPException(status_code=400, detail="No split bookmarks found.")
        zip_bytes = package_as_zip(parts)
        return Response(
            content=zip_bytes,
            media_type="application/zip",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_bookmark_split.zip"'}
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to split by bookmarks: {str(e)}")

# --- CATEGORY D: FORMS & ATTACHMENTS ---

@router.post("/fill-form")
async def api_fill_form(
    file: UploadFile = File(...),
    form_values_json: str = Form(...), # JSON object: {"field_name": "value"}
    flatten: bool = Form(False)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "form.pdf")

    try:
        val_map = json.loads(form_values_json)
        filled = fill_pdf_forms(pdf_bytes, val_map, flatten=flatten)
        return Response(
            content=filled,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="filled_{base_name}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to fill form: {str(e)}")

@router.post("/create-fillable-pdf")
async def api_create_fillable(
    file: UploadFile = File(...),
    fields_json: str = Form(...) # JSON list of field definitions
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf")

    try:
        field_defs = json.loads(fields_json)
        fillable = create_fillable_pdf(pdf_bytes, field_defs)
        return Response(
            content=fillable,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="fillable_{base_name}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create fillable fields: {str(e)}")

@router.post("/extract-form-data")
async def api_extract_form_data(
    file: UploadFile = File(...),
    export_format: str = Form("json")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "form.pdf").replace(".pdf", "")

    try:
        data_dict, csv_str = extract_form_data(pdf_bytes)
        if export_format.lower() == "csv":
            return Response(
                content=csv_str.encode("utf-8"),
                media_type="text/csv",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_data.csv"'}
            )
        else:
            return data_dict
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to extract form data: {str(e)}")

@router.post("/extract-attachments")
async def api_extract_attachments(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        attachments = extract_pdf_attachments(pdf_bytes)
        if not attachments:
            raise HTTPException(status_code=400, detail="No embedded file attachments found in this PDF.")

        if len(attachments) == 1:
            name, data, _ = attachments[0]
            return Response(
                content=data,
                media_type="application/octet-stream",
                headers={"Content-Disposition": f'attachment; filename="{name}"'}
            )
        else:
            zip_files = [(att[0], att[1]) for att in attachments]
            zip_bytes = package_as_zip(zip_files)
            return Response(
                content=zip_bytes,
                media_type="application/zip",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_attachments.zip"'}
            )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to extract attachments: {str(e)}")

# --- CATEGORY E: SIGNATURES & ADVANCED ---

@router.post("/verify-signature")
async def api_verify_signature(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    try:
        report = verify_pdf_signatures(pdf_bytes)
        return report
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Signature verification error: {str(e)}")

@router.post("/font-inspector")
async def api_font_inspector(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    try:
        report = inspect_pdf_fonts(pdf_bytes)
        return report
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to inspect fonts: {str(e)}")

@router.post("/link-checker")
async def api_link_checker(
    file: UploadFile = File(...),
    verify_online: bool = Form(False)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    try:
        report, csv_str = check_pdf_links(pdf_bytes, verify_online=verify_online)
        return report
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Link extraction error: {str(e)}")

@router.post("/pdf-to-tiff")
async def api_pdf_to_tiff(
    file: UploadFile = File(...),
    dpi: int = Form(150),
    grayscale: bool = Form(False),
    pages: str = Form("")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")
    page_numbers = None
    if pages.strip():
        try:
            page_numbers = json.loads(pages) if pages.startswith("[") else [int(p.strip()) for p in pages.split(",") if p.strip().isdigit()]
        except Exception:
            pass

    try:
        tiff_bytes = convert_pdf_to_tiff(pdf_bytes, dpi=dpi, grayscale=grayscale, pages=page_numbers)
        return Response(
            content=tiff_bytes,
            media_type="image/tiff",
            headers={"Content-Disposition": f'attachment; filename="{base_name}.tiff"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert to TIFF: {str(e)}")

@router.post("/page-labels")
async def api_page_labels(
    file: UploadFile = File(...),
    style: str = Form("D"), # D, r, R, a, A
    prefix: str = Form(""),
    start_page: int = Form(1),
    first_num: int = Form(1)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf")

    try:
        labeled = set_pdf_page_labels(
            pdf_bytes,
            style=style,
            prefix=prefix,
            start_page=start_page,
            first_num=first_num
        )
        return Response(
            content=labeled,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="labeled_{base_name}"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to set page labels: {str(e)}")

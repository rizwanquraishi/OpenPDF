import base64
import json
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Response
from ..config import MAX_UPLOAD_SIZE_BYTES
from ..utils.file_validation import validate_pdf_upload, sanitize_filename
from ..services.pdf_organize import package_as_zip
from ..services.signing_redaction_service import sign_pdf, redact_pdf
from ..services.annotation_drawing_service import (
    apply_text_markup_annotation, add_comments_to_pdf, draw_on_pdf,
    remove_annotations_from_pdf, extract_annotations_from_pdf, annotations_to_csv
)
from ..services.layout_editing_service import (
    add_header_footer, add_pdf_background, flatten_pdf, add_attachments_to_pdf
)
from ..services.additional_conversions_service import (
    convert_pdf_to_html, convert_pdf_to_markdown, convert_pdf_to_rtf,
    convert_pdf_to_svg, convert_pdf_to_bmp
)
from ..services.image_printing_service import (
    convert_pdf_to_grayscale, convert_pdf_to_black_and_white, n_up_pdf,
    create_pdf_booklet, add_pdf_margins, remove_pdf_margins,
    change_pdf_page_size, add_bleed_crop_marks
)
from ..services.accessibility_format_service import (
    check_pdf_accessibility, add_accessibility_tags,
    convert_pdf_to_xml, convert_pdf_to_epub
)

router = APIRouter(prefix="/api", tags=["Version 3.0 Tools"])

# =========================================================================
# CATEGORY A: SIGNING, REDACTION & ANNOTATIONS (TOOLS 51-57)
# =========================================================================

@router.post("/sign-pdf")
async def api_sign_pdf(
    file: UploadFile = File(...),
    signature_file: UploadFile | None = File(None),
    signature_data: str = Form(""),
    x: float = Form(100.0),
    y: float = Form(100.0),
    width: float = Form(150.0),
    height: float = Form(60.0),
    pages: str = Form("1"),
    rotation: int = Form(0)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    sig_bytes = None
    if signature_file:
        sig_bytes = await signature_file.read()
    elif signature_data.strip():
        # Handle data URL e.g. "data:image/png;base64,..."
        raw = signature_data.strip()
        if "," in raw:
            raw = raw.split(",", 1)[1]
        try:
            sig_bytes = base64.b64decode(raw)
        except Exception:
            raise HTTPException(status_code=400, detail="Invalid signature data URL.")

    if not sig_bytes:
        # Generate default typed signature image placeholder if none provided
        from PIL import Image, ImageDraw
        img = Image.new("RGBA", (int(width * 2), int(height * 2)), (255, 255, 255, 0))
        d = ImageDraw.Draw(img)
        d.text((10, 10), "Signed with OpenPDF", fill=(0, 0, 128, 255))
        import io
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        sig_bytes = buf.getvalue()

    try:
        signed_bytes = sign_pdf(
            pdf_bytes,
            sig_bytes,
            x=x,
            y=y,
            width=width,
            height=height,
            page_target=pages,
            rotation=rotation
        )
        return Response(
            content=signed_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_signed.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to sign PDF: {str(e)}")


@router.post("/redact-pdf")
async def api_redact_pdf(
    file: UploadFile = File(...),
    redactions: str = Form(""),
    search_text: str = Form(""),
    fill_color: str = Form("#000000"),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    if not search_text.strip() and not redactions.strip():
        raise HTTPException(status_code=400, detail="Please provide either search text or redaction areas.")

    try:
        sanitized_bytes = redact_pdf(
            pdf_bytes,
            redaction_rects_json=redactions,
            search_text=search_text,
            fill_color_hex=fill_color,
            page_target=pages
        )
        return Response(
            content=sanitized_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_redacted.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to redact PDF: {str(e)}")


@router.post("/highlight-pdf")
async def api_highlight_pdf(
    file: UploadFile = File(...),
    search_text: str = Form(""),
    rects: str = Form(""),
    color: str = Form("#FFFF00"),
    opacity: float = Form(0.6),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    if not search_text.strip() and not rects.strip():
        raise HTTPException(status_code=400, detail="Please provide text to highlight or highlight coordinates.")

    try:
        out_bytes = apply_text_markup_annotation(
            pdf_bytes,
            annot_kind="highlight",
            search_text=search_text,
            rects_json=rects,
            color_hex=color,
            opacity=opacity,
            page_target=pages
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_highlighted.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to highlight PDF: {str(e)}")


@router.post("/underline-pdf")
async def api_underline_pdf(
    file: UploadFile = File(...),
    search_text: str = Form(""),
    rects: str = Form(""),
    color: str = Form("#0000FF"),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    if not search_text.strip() and not rects.strip():
        raise HTTPException(status_code=400, detail="Please provide text to underline or coordinates.")

    try:
        out_bytes = apply_text_markup_annotation(
            pdf_bytes,
            annot_kind="underline",
            search_text=search_text,
            rects_json=rects,
            color_hex=color,
            opacity=1.0,
            page_target=pages
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_underlined.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to underline PDF: {str(e)}")


@router.post("/strikethrough-pdf")
async def api_strikethrough_pdf(
    file: UploadFile = File(...),
    search_text: str = Form(""),
    rects: str = Form(""),
    color: str = Form("#FF0000"),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    if not search_text.strip() and not rects.strip():
        raise HTTPException(status_code=400, detail="Please provide text to strikethrough or coordinates.")

    try:
        out_bytes = apply_text_markup_annotation(
            pdf_bytes,
            annot_kind="strikeout",
            search_text=search_text,
            rects_json=rects,
            color_hex=color,
            opacity=1.0,
            page_target=pages
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_strikethrough.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to apply strikethrough: {str(e)}")


@router.post("/add-comments")
async def api_add_comments(
    file: UploadFile = File(...),
    comments: str = Form(""),
    text: str = Form(""),
    x: float = Form(50.0),
    y: float = Form(50.0),
    page: int = Form(1),
    author: str = Form("OpenPDF User"),
    color: str = Form("#FFCC00")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = add_comments_to_pdf(
            pdf_bytes,
            comments_json=comments,
            text=text,
            x=x,
            y=y,
            page_num=page,
            author=author,
            color_hex=color
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_comments.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add comments: {str(e)}")


@router.post("/draw-pdf")
async def api_draw_pdf(
    file: UploadFile = File(...),
    drawings: str = Form("")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = draw_on_pdf(pdf_bytes, drawings_json=drawings)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_drawn.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to apply drawings: {str(e)}")


# =========================================================================
# CATEGORY B: DOCUMENT LAYOUT & EDITING (TOOLS 58-63)
# =========================================================================

@router.post("/add-header-footer")
async def api_add_header_footer(
    file: UploadFile = File(...),
    header_text: str = Form(""),
    footer_text: str = Form(""),
    header_align: str = Form("center"),
    footer_align: str = Form("center"),
    font_size: float = Form(10.0),
    color: str = Form("#555555"),
    top_margin: float = Form(30.0),
    bottom_margin: float = Form(30.0),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = add_header_footer(
            pdf_bytes,
            header_text=header_text,
            footer_text=footer_text,
            header_align=header_align,
            footer_align=footer_align,
            font_size=font_size,
            color_hex=color,
            top_margin=top_margin,
            bottom_margin=bottom_margin,
            page_target=pages
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_header_footer.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add header and footer: {str(e)}")


@router.post("/add-background")
async def api_add_background(
    file: UploadFile = File(...),
    bg_image: UploadFile | None = File(None),
    color: str = Form(""),
    opacity: float = Form(1.0),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    img_bytes = None
    if bg_image:
        img_bytes = await bg_image.read()

    try:
        out_bytes = add_pdf_background(
            pdf_bytes,
            bg_color_hex=color,
            bg_image_bytes=img_bytes,
            opacity=opacity,
            page_target=pages
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_background.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add background: {str(e)}")


@router.post("/flatten-pdf")
async def api_flatten_pdf(
    file: UploadFile = File(...),
    flatten_forms: bool = Form(True),
    flatten_annotations: bool = Form(True)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = flatten_pdf(pdf_bytes, flatten_forms=flatten_forms, flatten_annotations=flatten_annotations)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_flattened.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to flatten PDF: {str(e)}")


@router.post("/remove-annotations")
async def api_remove_annotations(
    file: UploadFile = File(...),
    annot_type: str = Form("all"),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes, count = remove_annotations_from_pdf(pdf_bytes, annot_filter=annot_type, page_target=pages)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={
                "Content-Disposition": f'attachment; filename="{base_name}_cleaned.pdf"',
                "X-Removed-Count": str(count)
            }
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to remove annotations: {str(e)}")


@router.post("/add-attachments")
async def api_add_attachments(
    file: UploadFile = File(...),
    attachments: list[UploadFile] = File(...),
    description: str = Form("Attached via OpenPDF")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    files_to_embed = []
    for att in attachments:
        att_name = sanitize_filename(att.filename or "attachment.dat")
        data = await att.read()
        files_to_embed.append((att_name, data, description))

    try:
        out_bytes = add_attachments_to_pdf(pdf_bytes, files_to_embed)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_attached.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to embed attachments: {str(e)}")


@router.post("/extract-annotations")
async def api_extract_annotations(
    file: UploadFile = File(...),
    format: str = Form("json") # "json" or "csv"
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        annots = extract_annotations_from_pdf(pdf_bytes)
        if format.lower() == "csv":
            csv_str = annotations_to_csv(annots)
            return Response(
                content=csv_str.encode("utf-8"),
                media_type="text/csv; charset=utf-8",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_annotations.csv"'}
            )
        else:
            json_str = json.dumps(annots, indent=2)
            return Response(
                content=json_str.encode("utf-8"),
                media_type="application/json; charset=utf-8",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_annotations.json"'}
            )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to extract annotations: {str(e)}")


# =========================================================================
# CATEGORY C: ADDITIONAL CONVERSIONS (TOOLS 64-68)
# =========================================================================

@router.post("/pdf-to-html")
async def api_pdf_to_html(
    file: UploadFile = File(...),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        html_str = convert_pdf_to_html(pdf_bytes, page_target=pages)
        return Response(
            content=html_str.encode("utf-8"),
            media_type="text/html; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{base_name}.html"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to HTML: {str(e)}")


@router.post("/pdf-to-markdown")
async def api_pdf_to_markdown(
    file: UploadFile = File(...),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        md_str = convert_pdf_to_markdown(pdf_bytes, page_target=pages)
        return Response(
            content=md_str.encode("utf-8"),
            media_type="text/markdown; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{base_name}.md"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to Markdown: {str(e)}")


@router.post("/pdf-to-rtf")
async def api_pdf_to_rtf(
    file: UploadFile = File(...),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        rtf_str = convert_pdf_to_rtf(pdf_bytes, page_target=pages)
        return Response(
            content=rtf_str.encode("ascii", errors="replace"),
            media_type="application/rtf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}.rtf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to RTF: {str(e)}")


@router.post("/pdf-to-svg")
async def api_pdf_to_svg(
    file: UploadFile = File(...),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        svg_files, zip_bytes = convert_pdf_to_svg(pdf_bytes, page_target=pages)
        if len(svg_files) == 1:
            return Response(
                content=svg_files[0][1],
                media_type="image/svg+xml",
                headers={"Content-Disposition": f'attachment; filename="{base_name}.svg"'}
            )
        else:
            return Response(
                content=zip_bytes,
                media_type="application/zip",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_svg.zip"'}
            )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to SVG: {str(e)}")


@router.post("/pdf-to-bmp")
async def api_pdf_to_bmp(
    file: UploadFile = File(...),
    dpi: int = Form(150),
    colorspace: str = Form("rgb"),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        bmp_files, zip_bytes = convert_pdf_to_bmp(pdf_bytes, dpi=dpi, colorspace=colorspace, page_target=pages)
        if len(bmp_files) == 1:
            return Response(
                content=bmp_files[0][1],
                media_type="image/bmp",
                headers={"Content-Disposition": f'attachment; filename="{base_name}.bmp"'}
            )
        else:
            return Response(
                content=zip_bytes,
                media_type="application/zip",
                headers={"Content-Disposition": f'attachment; filename="{base_name}_bmp.zip"'}
            )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to BMP: {str(e)}")


# =========================================================================
# CATEGORY D: IMAGE PROCESSING & PRINTING (TOOLS 69-76)
# =========================================================================

@router.post("/pdf-to-grayscale")
async def api_pdf_to_grayscale(
    file: UploadFile = File(...),
    pages: str = Form("all"),
    dpi: int = Form(150)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = convert_pdf_to_grayscale(pdf_bytes, page_target=pages, dpi=dpi)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_grayscale.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert to grayscale: {str(e)}")


@router.post("/pdf-to-black-white")
async def api_pdf_to_black_white(
    file: UploadFile = File(...),
    threshold: int = Form(128),
    pages: str = Form("all"),
    dpi: int = Form(150)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = convert_pdf_to_black_and_white(pdf_bytes, threshold=threshold, page_target=pages, dpi=dpi)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_black_and_white.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert to black and white: {str(e)}")


@router.post("/n-up-pdf")
async def api_n_up_pdf(
    file: UploadFile = File(...),
    pages_per_sheet: int = Form(2),
    orientation: str = Form("auto"),
    margin: float = Form(20.0),
    spacing: float = Form(10.0)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = n_up_pdf(
            pdf_bytes,
            pages_per_sheet=pages_per_sheet,
            orientation=orientation,
            margin=margin,
            spacing=spacing
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_{pages_per_sheet}up.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create N-up PDF: {str(e)}")


@router.post("/create-booklet")
async def api_create_booklet(
    file: UploadFile = File(...),
    page_size: str = Form("a4")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = create_pdf_booklet(pdf_bytes, page_size=page_size)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_booklet.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to create PDF booklet: {str(e)}")


@router.post("/add-margins")
async def api_add_margins(
    file: UploadFile = File(...),
    top: float = Form(36.0),
    bottom: float = Form(36.0),
    left: float = Form(36.0),
    right: float = Form(36.0),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = add_pdf_margins(pdf_bytes, top=top, bottom=bottom, left=left, right=right, page_target=pages)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_margins.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add margins: {str(e)}")


@router.post("/remove-margins")
async def api_remove_margins(
    file: UploadFile = File(...),
    mode: str = Form("auto"),
    crop_top: float = Form(0.0),
    crop_bottom: float = Form(0.0),
    crop_left: float = Form(0.0),
    crop_right: float = Form(0.0),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = remove_pdf_margins(
            pdf_bytes,
            mode=mode,
            crop_top=crop_top,
            crop_bottom=crop_bottom,
            crop_left=crop_left,
            crop_right=crop_right,
            page_target=pages
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_cropped.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to remove margins: {str(e)}")


@router.post("/change-page-size")
async def api_change_page_size(
    file: UploadFile = File(...),
    target_size: str = Form("a4"),
    orientation: str = Form("portrait"),
    custom_width: float = Form(595.0),
    custom_height: float = Form(842.0)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = change_pdf_page_size(
            pdf_bytes,
            target_size=target_size,
            orientation=orientation,
            custom_width=custom_width,
            custom_height=custom_height
        )
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_{target_size}.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to change page size: {str(e)}")


@router.post("/add-bleed-crop-marks")
async def api_add_bleed_crop_marks(
    file: UploadFile = File(...),
    bleed_pt: float = Form(9.0),
    margin_pt: float = Form(36.0)
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = add_bleed_crop_marks(pdf_bytes, bleed_pt=bleed_pt, margin_pt=margin_pt)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_print_ready.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add bleed and crop marks: {str(e)}")


# =========================================================================
# CATEGORY E: ACCESSIBILITY & ADVANCED FORMATS (TOOLS 77-80)
# =========================================================================

@router.post("/accessibility-check")
async def api_accessibility_check(file: UploadFile = File(...)):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)

    try:
        report = check_pdf_accessibility(pdf_bytes)
        return report
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to check accessibility: {str(e)}")


@router.post("/add-accessibility-tags")
async def api_add_accessibility_tags(
    file: UploadFile = File(...),
    title: str = Form("Accessible Document"),
    language: str = Form("en-US")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        out_bytes = add_accessibility_tags(pdf_bytes, document_title=title, language=language)
        return Response(
            content=out_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f'attachment; filename="{base_name}_accessible.pdf"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to add accessibility tags: {str(e)}")


@router.post("/pdf-to-xml")
async def api_pdf_to_xml(
    file: UploadFile = File(...),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        xml_str = convert_pdf_to_xml(pdf_bytes, page_target=pages)
        return Response(
            content=xml_str.encode("utf-8"),
            media_type="application/xml; charset=utf-8",
            headers={"Content-Disposition": f'attachment; filename="{base_name}.xml"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to XML: {str(e)}")


@router.post("/pdf-to-epub")
async def api_pdf_to_epub(
    file: UploadFile = File(...),
    title: str = Form("OpenPDF Document"),
    author: str = Form("OpenPDF"),
    pages: str = Form("all")
):
    pdf_bytes = await validate_pdf_upload(file, MAX_UPLOAD_SIZE_BYTES)
    base_name = sanitize_filename(file.filename or "document.pdf").replace(".pdf", "")

    try:
        epub_bytes = convert_pdf_to_epub(pdf_bytes, title=title, author=author, page_target=pages)
        return Response(
            content=epub_bytes,
            media_type="application/epub+zip",
            headers={"Content-Disposition": f'attachment; filename="{base_name}.epub"'}
        )
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Failed to convert PDF to EPUB: {str(e)}")

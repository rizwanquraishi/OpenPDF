import io
import pymupdf

def fill_pdf_forms(pdf_bytes: bytes, field_values: dict[str, str], flatten: bool = False) -> bytes:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")

    for page in doc:
        for widget in page.widgets():
            fname = widget.field_name
            if fname in field_values:
                val = str(field_values[fname])
                widget.field_value = val
                if flatten:
                    widget.field_flags |= pymupdf.PDF_FIELD_IS_READ_ONLY
                widget.update()

    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

def create_fillable_pdf(pdf_bytes: bytes, fields: list[dict]) -> bytes:
    # fields: [{"page": 1, "name": "full_name", "type": "text", "x": 50, "y": 100, "w": 200, "h": 30, "required": True}, ...]
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    total_pages = doc.page_count

    for f in fields:
        page_num = max(1, min(total_pages, int(f.get("page", 1))))
        page = doc[page_num - 1]

        x = float(f.get("x", 50))
        y = float(f.get("y", 50))
        w = float(f.get("w", 150))
        h = float(f.get("h", 25))
        rect = pymupdf.Rect(x, y, x + w, y + h)

        widget = pymupdf.Widget()
        widget.rect = rect
        widget.field_name = str(f.get("name", f"field_{page_num}_{int(x)}"))
        
        ftype = str(f.get("type", "text")).lower()
        if ftype == "checkbox":
            widget.field_type = pymupdf.PDF_WIDGET_TYPE_CHECKBOX
            widget.field_value = "Off"
        elif ftype in ("dropdown", "combobox", "select"):
            widget.field_type = pymupdf.PDF_WIDGET_TYPE_COMBOBOX
            options = f.get("options", ["Option 1", "Option 2"])
            widget.choice_values = options
            if options:
                widget.field_value = options[0]
        else: # text
            widget.field_type = pymupdf.PDF_WIDGET_TYPE_TEXT
            widget.field_value = str(f.get("default_value", ""))

        if f.get("required"):
            widget.field_flags |= pymupdf.PDF_FIELD_IS_REQUIRED

        page.add_widget(widget)

    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

def extract_form_data(pdf_bytes: bytes) -> tuple[dict, str]:
    # Returns (fields_dict, csv_string)
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    fields = []
    csv_lines = ["Page,Field Name,Field Type,Field Value,Is Required"]

    type_map = {
        pymupdf.PDF_WIDGET_TYPE_TEXT: "Text",
        pymupdf.PDF_WIDGET_TYPE_CHECKBOX: "Checkbox",
        pymupdf.PDF_WIDGET_TYPE_RADIOBUTTON: "Radio Button",
        pymupdf.PDF_WIDGET_TYPE_COMBOBOX: "Dropdown",
        pymupdf.PDF_WIDGET_TYPE_LISTBOX: "Listbox",
        pymupdf.PDF_WIDGET_TYPE_SIGNATURE: "Signature",
        pymupdf.PDF_WIDGET_TYPE_BUTTON: "Button"
    }

    for p_num, page in enumerate(doc, 1):
        for widget in page.widgets():
            w_type = type_map.get(widget.field_type, "Unknown")
            fname = widget.field_name or "unnamed"
            fval = widget.field_value or ""
            is_req = bool(widget.field_flags & pymupdf.PDF_FIELD_IS_REQUIRED)

            fields.append({
                "page": p_num,
                "name": fname,
                "type": w_type,
                "value": fval,
                "required": is_req
            })
            csv_lines.append(f'{p_num},"{fname}","{w_type}","{fval}",{is_req}')

    doc.close()
    return {"field_count": len(fields), "fields": fields}, "\n".join(csv_lines)

def extract_pdf_attachments(pdf_bytes: bytes) -> list[tuple[str, bytes, dict]]:
    # Returns list of (filename, file_bytes, meta_dict)
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    names = doc.embfile_names() if hasattr(doc, "embfile_names") else []
    extracted = []

    for name in names:
        try:
            data = doc.embfile_get(name)
            meta = {
                "name": name,
                "size": len(data),
                "safe": not name.lower().endswith((".exe", ".bat", ".cmd", ".sh", ".vbs"))
            }
            extracted.append((name, data, meta))
        except Exception:
            continue

    doc.close()
    return extracted

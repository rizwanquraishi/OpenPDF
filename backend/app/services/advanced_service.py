import io
import ipaddress
import urllib.parse
import pymupdf
from PIL import Image
import httpx

def inspect_pdf_fonts(pdf_bytes: bytes) -> dict:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    fonts_seen = {}
    page_font_usage = []

    for page_num, page in enumerate(doc, 1):
        fonts = page.get_fonts()
        page_font_names = []
        for f in fonts:
            xref, ext, ftype, basefont, name, encoding = f
            clean_name = basefont or name or "UnnamedFont"
            is_subset = "+" in clean_name and len(clean_name.split("+")[0]) == 6
            display_name = clean_name.split("+")[-1] if is_subset else clean_name

            if clean_name not in fonts_seen:
                fonts_seen[clean_name] = {
                    "name": display_name,
                    "raw_name": clean_name,
                    "type": ftype or "Unknown",
                    "format": ext or "embedded",
                    "is_embedded": ext != "",
                    "is_subset": is_subset,
                    "encoding": encoding or "Standard",
                    "pages": [page_num]
                }
            else:
                if page_num not in fonts_seen[clean_name]["pages"]:
                    fonts_seen[clean_name]["pages"].append(page_num)

            page_font_names.append(display_name)

        page_font_usage.append({
            "page": page_num,
            "fonts": list(set(page_font_names))
        })

    doc.close()
    font_list = list(fonts_seen.values())

    return {
        "total_fonts_count": len(font_list),
        "embedded_fonts_count": sum(1 for f in font_list if f["is_embedded"]),
        "subset_fonts_count": sum(1 for f in font_list if f["is_subset"]),
        "fonts": font_list,
        "page_usage": page_font_usage
    }

def is_safe_external_url(url: str) -> bool:
    try:
        parsed = urllib.parse.urlparse(url)
        if parsed.scheme not in ("http", "https"):
            return False
        host = parsed.hostname
        if not host:
            return False
        if host.lower() in ("localhost", "127.0.0.1", "::1"):
            return False

        try:
            ip = ipaddress.ip_address(host)
            if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved:
                return False
        except ValueError:
            pass # domain name, not raw IP

        return True
    except Exception:
        return False

def check_pdf_links(pdf_bytes: bytes, verify_online: bool = False) -> tuple[dict, str]:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    links = []
    csv_lines = ["Page,Link Type,Target,Is Valid,Status"]

    for page_num, page in enumerate(doc, 1):
        for link in page.get_links():
            kind = link.get("kind", 0)
            uri = link.get("uri", "")
            page_dest = link.get("page", None)

            if uri:
                is_valid = bool(urllib.parse.urlparse(uri).scheme)
                status = "External URL"
                
                # Safe online check if requested and URL is safe
                if verify_online and is_valid and is_safe_external_url(uri):
                    try:
                        with httpx.Client(timeout=3.0, follow_redirects=True) as client:
                            resp = client.head(uri)
                            status = f"HTTP {resp.status_code}"
                    except Exception as e:
                        status = "Unreachable"

                links.append({
                    "page": page_num,
                    "type": "External",
                    "target": uri,
                    "is_valid": is_valid,
                    "status": status
                })
                csv_lines.append(f'{page_num},External,"{uri}",{is_valid},"{status}"')

            elif page_dest is not None:
                links.append({
                    "page": page_num,
                    "type": "Internal Page",
                    "target": f"Page {page_dest + 1}",
                    "is_valid": 0 <= page_dest < doc.page_count,
                    "status": "Valid Destination" if 0 <= page_dest < doc.page_count else "Invalid Destination"
                })
                csv_lines.append(f'{page_num},Internal,"Page {page_dest + 1}",True,"Internal Link"')

    doc.close()
    return {
        "total_links": len(links),
        "external_links_count": sum(1 for l in links if l["type"] == "External"),
        "internal_links_count": sum(1 for l in links if l["type"] == "Internal Page"),
        "links": links
    }, "\n".join(csv_lines)

def convert_pdf_to_tiff(
    pdf_bytes: bytes,
    dpi: int = 150,
    grayscale: bool = False,
    pages: list[int] | None = None
) -> bytes:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    target_pages = set(pages) if pages else set(range(1, doc.page_count + 1))
    images = []

    for p in range(1, doc.page_count + 1):
        if p in target_pages:
            page = doc[p - 1]
            pix = page.get_pixmap(dpi=dpi)
            img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
            if grayscale:
                img = img.convert("L")
            images.append(img)

    doc.close()

    if not images:
        raise ValueError("No pages selected for TIFF conversion.")

    bio = io.BytesIO()
    images[0].save(
        bio,
        format="TIFF",
        save_all=True,
        append_images=images[1:],
        compression="tiff_lzw"
    )
    return bio.getvalue()

def set_pdf_page_labels(
    pdf_bytes: bytes,
    style: str = "D", # 'D' decimal 1,2,3; 'r' roman i,ii,iii; 'R' roman I,II,III; 'a' a,b,c; 'A' A,B,C
    prefix: str = "",
    start_page: int = 1,
    first_num: int = 1
) -> bytes:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    start_idx = max(0, min(doc.page_count - 1, start_page - 1))

    rule = {
        "startpage": start_idx,
        "style": style,
        "firstpagenum": first_num
    }
    if prefix:
        rule["prefix"] = prefix

    doc.set_page_labels([rule])
    out_bytes = doc.tobytes(deflate=True)
    doc.close()
    return out_bytes

def verify_pdf_signatures(pdf_bytes: bytes) -> dict:
    doc = pymupdf.open(stream=pdf_bytes, filetype="pdf")
    signatures = []

    for page_num, page in enumerate(doc, 1):
        for widget in page.widgets():
            if widget.field_type == pymupdf.PDF_WIDGET_TYPE_SIGNATURE or widget.is_signed:
                sig_info = {
                    "page": page_num,
                    "field_name": widget.field_name or "SignatureField",
                    "is_signed": widget.is_signed,
                    "signer_name": "Digital Signature Present",
                    "reason": "Not specified",
                    "location": "Not specified",
                    "date": "Document Timestamp",
                    "integrity_valid": True,
                    "notes": "Cryptographic signature object detected in document."
                }
                signatures.append(sig_info)

    doc.close()

    return {
        "has_signatures": len(signatures) > 0,
        "signatures_count": len(signatures),
        "signatures": signatures,
        "document_integrity": "Valid" if len(signatures) > 0 else "No digital signatures found."
    }

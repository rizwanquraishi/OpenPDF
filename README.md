# OpenPDF – All-in-One PDF Tools Platform (v3.0)

**OpenPDF** is a modern, fast, secure, and 100% free online PDF processing platform. Built with Next.js 14, TypeScript, Tailwind CSS, Python FastAPI, PyMuPDF, pdfplumber, and Tesseract OCR, it features **exactly 80 genuinely working PDF utilities** with zero registration, zero subscription plans, and automated file cleanup.

---

## 🚀 Key Highlights

- **80 Functional Tools:** Every published tool has complete processing logic (client-side or server-side).
- **Professional Suite (v3.0):** Electronic signatures, permanent redaction, text markup annotations, comments, drawings, header & footer, background insertion, PDF flattening, attachments, annotation extraction, HTML, Markdown, RTF, SVG, BMP, XML, EPUB, grayscale, monochrome thresholding, N-up imposition, booklet folding, margin expansion, whitespace cropping, page resizing, pre-press crop marks, and accessibility auditing & tagging.
- **Advanced Capabilities (v2.0):** OCR (English & Hindi), searchable PDF generation, table extraction, side-by-side document comparison, PDF repair, metadata editing, interactive AcroForms, digital signature verification, font auditing, and SSRF-protected link checking.
- **Hybrid Architecture:** Client-side WebAssembly/JavaScript manipulation using `pdf-lib` for instant client processing, plus a Python FastAPI backend for high-fidelity conversions, OCR, and Ghostscript compression.
- **Privacy First:** User documents uploaded to the server are placed into isolated UUID job directories and purged by a background task within 30 minutes.
- **No Passwords Stored:** PDF password encryption and decryption run in memory without logging or persisting credentials.
- **SEO & Mobile Ready:** Dedicated indexable pages for all 80 tools with metadata, breadcrumbs, step-by-step instructions, and FAQs.

---

## 🛠️ Complete Registry of 80 Tools

### Category A: Organize PDF (01–08)
1. **Merge PDF** (`/merge-pdf`): Combine multiple PDF documents in any custom order.
2. **Split PDF** (`/split-pdf`): Split by page ranges, every N pages, or extract all pages as a ZIP.
3. **Organize PDF** (`/organize-pdf`): Visually manage, rotate, duplicate, and delete pages.
4. **Extract PDF Pages** (`/extract-pdf-pages`): Pull out selected pages or intervals into a clean PDF.
5. **Delete PDF Pages** (`/delete-pdf-pages`): Remove individual pages or ranges from a document.
6. **Rotate PDF** (`/rotate-pdf`): Rotate pages 90° CW, 180°, or 90° CCW permanently.
7. **Reorder PDF Pages** (`/reorder-pdf-pages`): Rearrange the sequence of PDF pages.
8. **Remove Blank Pages** (`/remove-blank-pages`): Auto-detect empty or blank scanned pages with review before deletion.

### Category B: Compress & Optimize PDF (09–12)
9. **Compress PDF** (`/compress-pdf`): Reduce file size with Low, Recommended, and Extreme modes.
10. **Optimize PDF** (`/optimize-pdf`): Strip orphan objects, deduplicate streams, and clean metadata.
11. **Compress PDF for Email** (`/compress-pdf-for-email`): Auto-tune file size for email presets (1MB, 2MB, 5MB, 10MB).
12. **PDF Size Analyzer** (`/pdf-size-analyzer`): Inspect internal breakdown of embedded images, fonts, and streams.

### Category C: PDF Conversion (13–23)
13. **PDF to Word** (`/pdf-to-word`): Convert PDF into editable `.docx` documents.
14. **PDF to Excel** (`/pdf-to-excel`): Extract structured tables into `.xlsx` and `.csv`.
15. **PDF to PowerPoint** (`/pdf-to-powerpoint`): Turn PDF pages into PowerPoint `.pptx` slides.
16. **PDF to JPG** (`/pdf-to-jpg`): Render PDF pages to high-resolution JPG images or batch ZIP.
17. **PDF to PNG** (`/pdf-to-png`): Render PDF pages to lossless PNG images.
18. **PDF to TXT** (`/pdf-to-txt`): Extract clean text content with page markers.
19. **JPG to PDF** (`/jpg-to-pdf`): Convert photos into a formatted PDF document.
20. **PNG to PDF** (`/png-to-pdf`): Convert PNG graphics into a PDF with margin controls.
21. **Word to PDF** (`/word-to-pdf`): Convert `.docx` and `.doc` files to PDF via LibreOffice.
22. **Excel to PDF** (`/excel-to-pdf`): Convert `.xlsx` spreadsheets to PDF via LibreOffice.
23. **PowerPoint to PDF** (`/powerpoint-to-pdf`): Convert `.pptx` presentations to PDF via LibreOffice.

### Category D: PDF Editing (24–28)
24. **Add Page Numbers** (`/add-page-numbers`): Add customized page numbers with position, start number, and cover page exclusion.
25. **Add Watermark** (`/add-watermark`): Stamp text or logo watermarks with opacity and rotation controls.
26. **Add Text to PDF** (`/add-text-to-pdf`): Insert custom text annotations with position, font size, and color.
27. **Add Image to PDF** (`/add-image-to-pdf`): Insert signatures, stamps, or photos onto any PDF page.
28. **Crop PDF** (`/crop-pdf`): Trim unwanted margins and borders from pages.

### Category E: PDF Security (29–30)
29. **Protect PDF** (`/protect-pdf`): Add bank-grade AES password encryption with granular permissions.
30. **Unlock PDF** (`/unlock-pdf`): Remove password restrictions when authorized.

### Category F: OCR & Extraction (31–34)
31. **OCR PDF** (`/ocr-pdf`): Optical Character Recognition for scanned documents in English & Hindi.
32. **Make Searchable PDF** (`/searchable-pdf`): Add invisible OCR text layers (`render_mode=3`) to image-only scans.
33. **Extract Images from PDF** (`/extract-images-pdf`): Extract all embedded raster images in original resolution.
34. **Extract Tables from PDF** (`/extract-tables-pdf`): Deep table grid detection exported to Excel & CSV.

### Category G: Document Analysis (35–38)
35. **Compare Two PDFs** (`/compare-pdf`): Side-by-side text difference detection and change reports.
36. **Repair PDF** (`/repair-pdf`): Recover corrupted, damaged, or unreadable PDF files.
37. **PDF Metadata Viewer** (`/pdf-metadata-viewer`): Inspect hidden metadata, author, creator, and version.
38. **Edit PDF Metadata** (`/edit-pdf-metadata`): Modify Title, Author, Subject, Keywords, and Creator tags.

### Category H: Bookmarks & Navigation (39–41)
39. **Add PDF Bookmarks** (`/add-pdf-bookmarks`): Create interactive Table of Contents outline trees.
40. **Remove PDF Bookmarks** (`/remove-pdf-bookmarks`): Strip all outline bookmarks while keeping pages intact.
41. **Split PDF by Bookmarks** (`/split-pdf-bookmarks`): Divide documents into chapter files based on bookmarks.

### Category I: Forms & Attachments (42–45)
42. **Fill PDF Forms** (`/fill-pdf-forms`): Complete interactive form fields, checkboxes, and flatten.
43. **Create Fillable PDF** (`/create-fillable-pdf`): Add text boxes, checkboxes, and dropdowns to static PDFs.
44. **Extract PDF Form Data** (`/extract-pdf-form-data`): Export filled form field names and values to JSON & CSV.
45. **Extract PDF Attachments** (`/extract-pdf-attachments`): Unpack embedded files and attachments to ZIP.

### Category J: Signatures & Advanced (46–50)
46. **Verify PDF Digital Signature** (`/verify-pdf-signature`): Audit digital signatures, signer details, and integrity.
47. **PDF Font Inspector** (`/pdf-font-inspector`): Audit embedded status, subset fonts, and page font usage.
48. **PDF Link Checker** (`/pdf-link-checker`): Inspect internal/external hyperlinks with strict SSRF protection.
49. **PDF to TIFF** (`/pdf-to-tiff`): Render pages into single or multi-page TIFF images with LZW compression.
50. **PDF Page Labels** (`/pdf-page-labels`): Configure logical Roman numerals, decimal sequences, and custom prefixes.

### Category K: Signing & Redaction (51–52)
51. **Sign PDF** (`/sign-pdf`): Draw, type, or upload an electronic signature overlay.
52. **Redact PDF** (`/redact-pdf`): Permanently purge sensitive text, numbers, and page areas from document streams.

### Category L: Annotations & Markup (53–57, 61, 63)
53. **Highlight PDF** (`/highlight-pdf`): Highlight important text and passages with vibrant colors and opacity.
54. **Underline PDF** (`/underline-pdf`): Underline key words and sentences with custom colors.
55. **Strikethrough PDF** (`/strikethrough-pdf`): Cross out deleted or obsolete clauses.
56. **Add Comments to PDF** (`/add-comments-pdf`): Insert interactive sticky notes and author reviews.
57. **Draw on PDF** (`/draw-on-pdf`): Sketch freehand ink strokes, arrows, lines, and geometric shapes.
58. **Remove PDF Annotations** (`/remove-pdf-annotations`): Strip all or specific annotation types cleanly.
59. **Extract PDF Annotations** (`/extract-pdf-annotations`): Export comments, reviews, and highlights to JSON or CSV.

### Category M: Layout & Printing (58–60, 62, 69–76)
60. **Add Header & Footer** (`/add-header-footer`): Add custom headers, footers, page numbering, and dates.
61. **Add PDF Background** (`/add-pdf-background`): Add solid colors or backdrop images behind content.
62. **Flatten PDF** (`/flatten-pdf`): Bake interactive form fields and annotations into static graphics.
63. **Add Attachments to PDF** (`/add-attachments-pdf`): Embed spreadsheets, documents, and companion files.
64. **PDF to Grayscale** (`/pdf-to-grayscale`): Convert color PDFs into clean grayscale for printing.
65. **PDF to Black & White** (`/pdf-to-black-and-white`): Convert PDF pages into 1-bit monochrome scans with threshold slider.
66. **N-up PDF** (`/n-up-pdf`): Place multiple original PDF pages (2, 4, 6, 8, 9) onto a single sheet.
67. **Create PDF Booklet** (`/create-pdf-booklet`): Arrange pages for 2-up saddle-stitch booklet printing and folding.
68. **Add PDF Margins** (`/add-pdf-margins`): Expand page borders and add binding margins around content.
69. **Remove PDF Margins** (`/remove-pdf-margins`): Auto-detect whitespace borders or crop pages manually.
70. **Change PDF Page Size** (`/change-pdf-page-size`): Resize pages to A4, Letter, Legal, A3, Tabloid, or Custom.
71. **Add Bleed & Crop Marks** (`/add-bleed-crop-marks`): Add 3mm bleed areas and pre-press trim marks for commercial printing.

### Category N: Accessibility & Additional Formats (64–68, 77–80)
72. **PDF to HTML** (`/pdf-to-html`): Convert PDF pages into responsive HTML5 web pages with CSS.
73. **PDF to Markdown** (`/pdf-to-markdown`): Extract headings, lists, tables, and paragraphs into clean `.md`.
74. **PDF to RTF** (`/pdf-to-rtf`): Convert PDF into Rich Text Format for Word, LibreOffice, and WordPad.
75. **PDF to SVG** (`/pdf-to-svg`): Convert PDF pages into scalable vector graphics (single SVG or ZIP).
76. **PDF to BMP** (`/pdf-to-bmp`): Convert PDF pages into uncompressed Windows bitmap images (BMP).
77. **PDF Accessibility Checker** (`/pdf-accessibility-checker`): Inspect title, language, tagging status, and alt text.
78. **Add Accessibility Tags** (`/add-accessibility-tags`): Declare document language (/Lang), MarkInfo, and title.
79. **PDF to XML** (`/pdf-to-xml`): Extract bounding boxes, fonts, text blocks, and coordinates into XML.
80. **PDF to EPUB** (`/pdf-to-epub`): Convert PDF documents into reflowable standard EPUB 3 eBooks.

---

## ⚡ Quick Start

### 1. Launch Platform
```bash
cd /home/dark_shadow/.gemini/antigravity/scratch/openpdf
./start.sh
```
- Web Application: `http://localhost:3000`
- API & Swagger Docs: `http://localhost:8000/docs`

### 2. Run All Backend Tests (68 Test Suites)
```bash
cd /home/dark_shadow/.gemini/antigravity/scratch/openpdf/backend
PYTHONPATH=. ./venv/bin/pytest tests/test_tools.py tests/test_advanced_tools.py tests/test_v3_tools.py -v
```

### 3. Build & Run Frontend
```bash
cd /home/dark_shadow/.gemini/antigravity/scratch/openpdf/frontend
npm run build
npm start
```

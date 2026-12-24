import { ToolDefinition, ToolCategory } from '@/types/tool';

export const CATEGORIES: { id: ToolCategory; name: string; description: string }[] = [
  { id: 'organize', name: 'Organize PDF', description: 'Merge, split, extract, rotate, and arrange pages.' },
  { id: 'optimize', name: 'Optimize PDF', description: 'Compress, optimize, reduce size for email, and analyze.' },
  { id: 'convert', name: 'Convert PDF', description: 'Convert to and from Word, Excel, PowerPoint, JPG, PNG, and TIFF.' },
  { id: 'edit', name: 'Edit PDF', description: 'Add page numbers, watermark, custom text, images, and crop.' },
  { id: 'security', name: 'PDF Security', description: 'Protect your PDFs with passwords or unlock existing ones.' },
  { id: 'ocr', name: 'OCR & Extraction', description: 'Recognize text from scans, extract images, tables, and make searchable PDFs.' },
  { id: 'analysis', name: 'Document Analysis', description: 'Compare PDFs, repair corrupt files, and inspect or edit metadata.' },
  { id: 'forms', name: 'Forms & Attachments', description: 'Fill interactive forms, create fillable fields, and extract form data.' },
  { id: 'advanced', name: 'Advanced & Bookmarks', description: 'Digital signatures, bookmarks, font inspection, link checker, and page labels.' },
  { id: 'signing', name: 'Sign & Redact', description: 'Place visible electronic signatures and permanently redact sensitive data.' },
  { id: 'annotations', name: 'Annotations & Markup', description: 'Highlight, underline, strikethrough, draw, comment, and manage annotations.' },
  { id: 'layout', name: 'Layout & Printing', description: 'Header & footer, backgrounds, flatten, n-up, booklets, page sizing, and print marks.' },
  { id: 'accessibility', name: 'Accessibility & Formats', description: 'Accessibility check, tags, HTML, Markdown, RTF, SVG, BMP, XML, and EPUB.' },
];

export const TOOLS: ToolDefinition[] = [
  // ==========================================
  // --- CATEGORY A: ORGANIZE PDF (TOOLS 01-08)
  // ==========================================
  {
    id: 'merge-pdf',
    name: 'Merge PDF',
    category: 'organize',
    shortDescription: 'Combine multiple PDFs into one unified document in seconds.',
    description: 'Merge multiple PDF files into a single, organized document. Arrange files in any order and combine instantly.',
    popular: true,
    icon: 'Layers',
    accept: '.pdf,application/pdf',
    multiple: true,
    endpoint: '/api/merge',
    clientSide: true,
    metaTitle: 'Merge PDF - Combine PDF Files Online for Free | OpenPDF',
    metaDescription: 'Easily combine multiple PDF files into one single PDF document online. 100% free, fast, and secure with no file limits.',
    howTo: [
      'Click Select PDF Files or drag and drop your PDFs into the upload area.',
      'Reorder files if needed by dragging them into your preferred sequence.',
      'Click the Merge PDF button to start combining.',
      'Download your merged PDF file instantly.'
    ],
    faqs: [
      { q: 'Is there a limit on how many files I can merge?', a: 'No, you can merge multiple PDF documents simultaneously without limits.' },
      { q: 'Will my original document quality be preserved?', a: 'Yes, OpenPDF preserves all original text, vectors, images, and formatting during merging.' }
    ],
    relatedTools: ['split-pdf', 'organize-pdf', 'reorder-pdf-pages', 'compress-pdf']
  },
  {
    id: 'split-pdf',
    name: 'Split PDF',
    category: 'organize',
    shortDescription: 'Divide a PDF into separate files by page ranges or individual pages.',
    description: 'Separate one or more pages from your PDF document. Split by page range, every N pages, or extract all pages as a ZIP.',
    popular: true,
    icon: 'Split',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/split',
    clientSide: true,
    metaTitle: 'Split PDF - Separate PDF Pages Online Free | OpenPDF',
    metaDescription: 'Split PDF files by page ranges, every N pages, or separate all pages into individual files. Fast and free.',
    howTo: [
      'Select and upload the PDF file you wish to split.',
      'Choose your split mode: Split All Pages, Page Ranges (e.g., 1-3, 4-6), or Every N Pages.',
      'Click Split PDF to process your document.',
      'Download your individual PDF or ZIP archive.'
    ],
    faqs: [
      { q: 'Can I split specific page ranges like 1-3 and 5-8?', a: 'Yes, simply choose the Custom Ranges option and enter your desired page intervals separated by commas.' },
      { q: 'How do I download multiple split documents?', a: 'When splitting results in multiple files, OpenPDF automatically packages them into a convenient ZIP archive.' }
    ],
    relatedTools: ['extract-pdf-pages', 'delete-pdf-pages', 'merge-pdf', 'organize-pdf']
  },
  {
    id: 'organize-pdf',
    name: 'Organize PDF',
    category: 'organize',
    shortDescription: 'Visually sort, rotate, duplicate, and delete pages inside your PDF.',
    description: 'A visual page manager for your document. Easily reorder pages, rotate sideways pages, delete unwanted pages, or duplicate pages.',
    popular: false,
    icon: 'LayoutGrid',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/organize',
    clientSide: true,
    metaTitle: 'Organize PDF - Reorder, Rotate & Delete Pages Visually | OpenPDF',
    metaDescription: 'Manage and organize pages in your PDF visually. Reorder, rotate, delete, or duplicate pages effortlessly.',
    howTo: [
      'Upload your PDF document to load all page thumbnails.',
      'Drag and drop pages to reorder them.',
      'Click the rotate icon to orient pages or trash icon to remove unwanted pages.',
      'Click Save & Download to export your newly organized PDF.'
    ],
    faqs: [
      { q: 'Does OpenPDF upload my document to the server for visual organization?', a: 'Page organization can be performed entirely in your browser using client-side processing for ultimate speed and privacy.' }
    ],
    relatedTools: ['reorder-pdf-pages', 'delete-pdf-pages', 'rotate-pdf', 'extract-pdf-pages']
  },
  {
    id: 'extract-pdf-pages',
    name: 'Extract PDF Pages',
    category: 'organize',
    shortDescription: 'Extract selected pages or ranges into a brand new PDF document.',
    description: 'Pull out specific pages from a large document into a new clean PDF. Enter page numbers or click thumbnails.',
    popular: false,
    icon: 'FileOutput',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/extract-pages',
    clientSide: true,
    metaTitle: 'Extract PDF Pages - Save Specific Pages to New PDF | OpenPDF',
    metaDescription: 'Extract specific pages from your PDF file and save them into a new document. Free and instant.',
    howTo: [
      'Upload your PDF document.',
      'Specify the pages you wish to extract (e.g. 1, 3, 5-7).',
      'Click Extract Pages to generate your new document.',
      'Download your extracted PDF immediately.'
    ],
    faqs: [
      { q: 'Does extracting pages modify the original PDF?', a: 'No, your original file remains untouched. A new document containing only the extracted pages is created.' }
    ],
    relatedTools: ['split-pdf', 'delete-pdf-pages', 'organize-pdf']
  },
  {
    id: 'delete-pdf-pages',
    name: 'Delete PDF Pages',
    category: 'organize',
    shortDescription: 'Remove unwanted pages and download a clean, trimmed PDF.',
    description: 'Quickly remove excess or blank pages from your PDF document. Select pages to delete and save.',
    popular: false,
    icon: 'Trash2',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/delete-pages',
    clientSide: true,
    metaTitle: 'Delete PDF Pages - Remove Pages from PDF Online | OpenPDF',
    metaDescription: 'Remove unwanted pages from your PDF file online. Delete individual pages or page ranges easily.',
    howTo: [
      'Upload the PDF file from your device.',
      'Enter page numbers or click the pages you want to remove.',
      'Click Delete Pages to process.',
      'Download your trimmed PDF.'
    ],
    faqs: [
      { q: 'Can I delete multiple pages at once?', a: 'Yes, you can enter comma-separated numbers like 2, 4, 6 or ranges like 2-5.' }
    ],
    relatedTools: ['remove-blank-pages', 'organize-pdf', 'extract-pdf-pages']
  },
  {
    id: 'rotate-pdf',
    name: 'Rotate PDF',
    category: 'organize',
    shortDescription: 'Rotate individual pages or your entire PDF document permanently.',
    description: 'Fix upside-down or sideways PDF pages. Rotate 90 degrees clockwise, counterclockwise, or 180 degrees.',
    popular: false,
    icon: 'RotateCw',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/rotate',
    clientSide: true,
    metaTitle: 'Rotate PDF - Rotate PDF Pages Permanently Online | OpenPDF',
    metaDescription: 'Rotate PDF pages permanently. Rotate 90, 180, or 270 degrees clockwise or counterclockwise online.',
    howTo: [
      'Upload the PDF document you want to rotate.',
      'Choose rotation angle (90° CW, 180°, 90° CCW).',
      'Choose whether to apply to all pages or specific pages.',
      'Click Rotate PDF and download.'
    ],
    faqs: [
      { q: 'Will the rotation remain permanent when opened in Acrobat or a browser?', a: 'Yes, the page orientation metadata is saved permanently into the PDF.' }
    ],
    relatedTools: ['organize-pdf', 'reorder-pdf-pages', 'crop-pdf']
  },
  {
    id: 'reorder-pdf-pages',
    name: 'Reorder PDF Pages',
    category: 'organize',
    shortDescription: 'Change the sequence and order of pages in your PDF document.',
    description: 'Rearrange PDF pages in any custom sequence. Move pages left, right, first, or last with intuitive controls.',
    popular: false,
    icon: 'ArrowUpDown',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/reorder',
    clientSide: true,
    metaTitle: 'Reorder PDF Pages - Change PDF Page Order Online | OpenPDF',
    metaDescription: 'Easily rearrange and reorder PDF pages online. Put pages in any custom order and download.',
    howTo: [
      'Upload your PDF file.',
      'Specify the new sequence order (e.g. 3, 1, 2) or drag pages.',
      'Click Reorder Pages.',
      'Download the rearranged document.'
    ],
    faqs: [
      { q: 'Can I undo my changes if I make a mistake?', a: 'Yes, you can reset the order back to the original layout at any time.' }
    ],
    relatedTools: ['organize-pdf', 'rotate-pdf', 'delete-pdf-pages']
  },
  {
    id: 'remove-blank-pages',
    name: 'Remove Blank Pages',
    category: 'organize',
    shortDescription: 'Detect and eliminate blank or empty pages from scanned PDFs.',
    description: 'Automatically scan documents for empty pages with little or no content. Review detected blank pages before removing them.',
    popular: false,
    icon: 'FileX',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/remove-blank-pages',
    clientSide: true,
    metaTitle: 'Remove Blank Pages from PDF - Auto Detect & Clean | OpenPDF',
    metaDescription: 'Automatically detect and remove blank pages from your scanned PDF documents. Review detected pages before deleting.',
    howTo: [
      'Upload your PDF document.',
      'The tool scans and flags detected blank pages.',
      'Review the flagged pages to confirm.',
      'Click Remove Blank Pages and download the cleaned PDF.'
    ],
    faqs: [
      { q: 'Will it accidentally delete pages with light pencil or faint text?', a: 'No, OpenPDF displays the detected pages for your review before deletion so you have full control.' }
    ],
    relatedTools: ['delete-pdf-pages', 'organize-pdf', 'compress-pdf']
  },

  // ====================================================
  // --- CATEGORY B: COMPRESS & OPTIMIZE (TOOLS 09-12)
  // ====================================================
  {
    id: 'compress-pdf',
    name: 'Compress PDF',
    category: 'optimize',
    shortDescription: 'Significantly reduce PDF file size while retaining crystal clear quality.',
    description: 'Reduce the file size of your PDF documents with customizable compression levels: Low, Recommended, and Extreme.',
    popular: true,
    icon: 'Minimize2',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/compress',
    metaTitle: 'Compress PDF - Reduce PDF File Size Online Free | OpenPDF',
    metaDescription: 'Compress PDF files online with maximum quality preservation. Choose from Low, Recommended, or Extreme compression.',
    howTo: [
      'Upload the PDF you want to compress.',
      'Select your preferred compression mode (Recommended, Low, or Extreme).',
      'Click Compress PDF to start processing.',
      'View your file size savings and download your optimized PDF.'
    ],
    faqs: [
      { q: 'How much can I reduce my PDF size?', a: 'Depending on the images and streams in your document, file size is typically reduced by 40% to 85%.' },
      { q: 'Does compression compromise text clarity?', a: 'Vector text and fonts remain 100% sharp; only embedded bitmap images are intelligently re-sampled.' }
    ],
    relatedTools: ['compress-pdf-for-email', 'optimize-pdf', 'pdf-size-analyzer']
  },
  {
    id: 'optimize-pdf',
    name: 'Optimize PDF',
    category: 'optimize',
    shortDescription: 'Streamline PDF structure, clean unused objects, and optimize streams.',
    description: 'Clean up bloated PDF internals. Strips orphan objects, optimizes internal streams, cleans metadata, and speeds up web rendering.',
    popular: false,
    icon: 'Sparkles',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/optimize',
    metaTitle: 'Optimize PDF - Clean Structure & Fast Web View | OpenPDF',
    metaDescription: 'Optimize PDF documents for web loading and viewing. Remove dead objects and compress internal streams.',
    howTo: [
      'Select and upload your PDF.',
      'Choose whether to strip non-essential metadata.',
      'Click Optimize PDF.',
      'Download your streamlined document.'
    ],
    faqs: [
      { q: 'What is the difference between Compress and Optimize?', a: 'Compress focuses heavily on resizing raster images, while Optimize cleans structural overhead and duplicate font streams.' }
    ],
    relatedTools: ['compress-pdf', 'pdf-size-analyzer', 'compress-pdf-for-email']
  },
  {
    id: 'compress-pdf-for-email',
    name: 'Compress PDF for Email',
    category: 'optimize',
    shortDescription: 'Target specific email attachment sizes: 1 MB, 2 MB, 5 MB, or 10 MB.',
    description: 'Prepare your large PDFs for email attachment limits. Select your target size and OpenPDF automatically achieves the best possible compression.',
    popular: false,
    icon: 'Mail',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/compress-email',
    metaTitle: 'Compress PDF for Email - Target 1MB, 2MB, 5MB Limits | OpenPDF',
    metaDescription: 'Compress PDF files to meet email attachment limits. Target 1MB, 2MB, 5MB, or 10MB presets with smart auto-tuning.',
    howTo: [
      'Upload the PDF you need to email.',
      'Choose your target maximum size (1 MB, 2 MB, 5 MB, or 10 MB).',
      'Click Compress for Email.',
      'Check the final size report and download.'
    ],
    faqs: [
      { q: 'What is standard email attachment limit?', a: 'Most email providers like Gmail and Outlook allow up to 25 MB, but corporate servers frequently limit incoming files to 5 MB or 10 MB.' }
    ],
    relatedTools: ['compress-pdf', 'optimize-pdf', 'pdf-size-analyzer']
  },
  {
    id: 'pdf-size-analyzer',
    name: 'PDF Size Analyzer',
    category: 'optimize',
    shortDescription: 'Inspect what makes your PDF heavy: images, fonts, metadata, and pages.',
    description: 'Deeply inspect what causes your PDF to be large. Get a detailed breakdown of embedded images, font weights, page count, and stream sizes.',
    popular: false,
    icon: 'PieChart',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/analyze-size',
    metaTitle: 'PDF Size Analyzer - Inspect Image, Font & Resource Weights | OpenPDF',
    metaDescription: 'Analyze the breakdown of your PDF document size. View image counts, font overhead, and content streams.',
    howTo: [
      'Upload the PDF you want to analyze.',
      'OpenPDF inspects all internal objects and streams.',
      'View the visual breakdown of images, fonts, and pages.',
      'Proceed with targeted compression or optimization.'
    ],
    faqs: [
      { q: 'Can this help me decide which compression mode to use?', a: 'Yes! If images take up 90% of the size, standard image compression will yield massive savings.' }
    ],
    relatedTools: ['compress-pdf', 'optimize-pdf', 'compress-pdf-for-email']
  },

  // ==========================================
  // --- CATEGORY C: PDF CONVERSION (TOOLS 13-23)
  // ==========================================
  {
    id: 'pdf-to-word',
    name: 'PDF to Word',
    category: 'convert',
    shortDescription: 'Convert PDF documents into fully editable Microsoft Word (.docx) files.',
    description: 'Turn your PDF documents into editable Word files with accurate layout, paragraph flow, and tables preserved.',
    popular: true,
    icon: 'FileText',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-word',
    metaTitle: 'PDF to Word Converter - Free Online PDF to DOCX | OpenPDF',
    metaDescription: 'Convert PDF to editable Word DOCX documents for free online. Preserves text formatting, images, and tables.',
    howTo: [
      'Upload the PDF you want to convert to Word.',
      'Click Convert to Word.',
      'Wait a moment while the layout and text are reconstructed.',
      'Download your editable .docx document.'
    ],
    faqs: [
      { q: 'Can I edit the output Word document in Microsoft Office or Google Docs?', a: 'Yes, the resulting .docx file is 100% compatible with MS Word, LibreOffice, and Google Docs.' }
    ],
    relatedTools: ['word-to-pdf', 'pdf-to-excel', 'pdf-to-powerpoint', 'pdf-to-txt']
  },
  {
    id: 'pdf-to-excel',
    name: 'PDF to Excel',
    category: 'convert',
    shortDescription: 'Extract tables and tabular data into editable Excel (.xlsx) spreadsheets.',
    description: 'Automatically detect and extract data tables from PDF reports, statements, and invoices into clean Excel and CSV formats.',
    popular: false,
    icon: 'Table',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-excel',
    metaTitle: 'PDF to Excel Converter - Extract PDF Tables to XLSX | OpenPDF',
    metaDescription: 'Convert PDF tables into editable Excel (.xlsx) spreadsheets online. Fast table extraction to Excel and CSV.',
    howTo: [
      'Upload your PDF containing tables or rows of data.',
      'Choose output format (Excel .xlsx or CSV).',
      'Click Convert to Excel.',
      'Download your organized spreadsheet.'
    ],
    faqs: [
      { q: 'Are multiple tables separated into distinct sheets?', a: 'Yes, each detected table is placed on its own sheet with page numbers clearly labeled.' }
    ],
    relatedTools: ['excel-to-pdf', 'pdf-to-word', 'pdf-to-txt']
  },
  {
    id: 'pdf-to-powerpoint',
    name: 'PDF to PowerPoint',
    category: 'convert',
    shortDescription: 'Convert PDF presentation slides into editable PowerPoint (.pptx) decks.',
    description: 'Turn PDF slides and pitch decks into PowerPoint presentations. Maintains original aspect ratios and dimensions.',
    popular: false,
    icon: 'Presentation',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-powerpoint',
    metaTitle: 'PDF to PowerPoint Converter - PDF to PPTX Online | OpenPDF',
    metaDescription: 'Convert PDF presentation slides into Microsoft PowerPoint PPTX decks online. Free and accurate.',
    howTo: [
      'Upload your PDF presentation.',
      'Click Convert to PowerPoint.',
      'Download your generated .pptx slide deck.'
    ],
    faqs: [
      { q: 'Does it support widescreen (16:9) slides?', a: 'Yes, OpenPDF automatically reads the exact dimensions of each PDF page and sets the PowerPoint slide dimensions to match.' }
    ],
    relatedTools: ['powerpoint-to-pdf', 'pdf-to-word', 'pdf-to-jpg']
  },
  {
    id: 'pdf-to-jpg',
    name: 'PDF to JPG',
    category: 'convert',
    shortDescription: 'Extract or render PDF pages into high-resolution JPG images.',
    description: 'Convert every page of your PDF into crisp JPG pictures. Download individual images or all pages in a single ZIP.',
    popular: false,
    icon: 'Image',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-jpg',
    metaTitle: 'PDF to JPG - Convert PDF Pages to JPG Images Online | OpenPDF',
    metaDescription: 'Convert PDF pages into high-resolution JPG images. Download single images or batch ZIP for free.',
    howTo: [
      'Upload the PDF document you want to convert.',
      'Select desired resolution (Standard 150 DPI or High 300 DPI).',
      'Click Convert to JPG.',
      'Download images or the complete ZIP archive.'
    ],
    faqs: [
      { q: 'Can I convert only specific pages?', a: 'Yes, you can specify page numbers like 1, 3, 5.' }
    ],
    relatedTools: ['pdf-to-png', 'jpg-to-pdf', 'pdf-to-word']
  },
  {
    id: 'pdf-to-png',
    name: 'PDF to PNG',
    category: 'convert',
    shortDescription: 'Render PDF pages into lossless, transparent-capable PNG images.',
    description: 'Convert PDF pages into lossless PNG graphics with ultra-sharp text and graphic clarity. Ideal for presentations and publishing.',
    popular: false,
    icon: 'FileImage',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-png',
    metaTitle: 'PDF to PNG Converter - High Resolution Lossless PNG | OpenPDF',
    metaDescription: 'Convert PDF to high quality PNG images online. Lossless rendering with custom DPI options.',
    howTo: [
      'Upload your PDF file.',
      'Choose image resolution (150 DPI or 300 DPI).',
      'Click Convert to PNG.',
      'Download your images or ZIP.'
    ],
    faqs: [
      { q: 'Why choose PNG over JPG?', a: 'PNG uses lossless compression, meaning text edges and vector graphics remain razor sharp with no compression artifacts.' }
    ],
    relatedTools: ['pdf-to-jpg', 'png-to-pdf', 'crop-pdf']
  },
  {
    id: 'pdf-to-txt',
    name: 'PDF to TXT',
    category: 'convert',
    shortDescription: 'Extract all readable text from your PDF into a clean plain text file.',
    description: 'Pull all text from your document without any formatting distractions. Great for coding, analysis, text mining, or reading on any device.',
    popular: false,
    icon: 'FileCode',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-txt',
    metaTitle: 'PDF to TXT - Extract Text from PDF Online Free | OpenPDF',
    metaDescription: 'Extract plain text from PDF documents quickly and easily. Download TXT file with page demarcations.',
    howTo: [
      'Upload the PDF document.',
      'Click Extract Text.',
      'Download the formatted .txt file.'
    ],
    faqs: [
      { q: 'Does it preserve page numbers in the text?', a: 'Yes, each page is clearly labeled with a separator header for easy reference.' }
    ],
    relatedTools: ['pdf-to-word', 'pdf-to-excel']
  },
  {
    id: 'jpg-to-pdf',
    name: 'JPG to PDF',
    category: 'convert',
    shortDescription: 'Convert one or multiple JPG images into a single organized PDF.',
    description: 'Combine photos, scans, and snapshots into a single polished PDF document. Customize page orientation, margins, and paper size.',
    popular: true,
    icon: 'FilePlus',
    accept: '.jpg,.jpeg,image/jpeg',
    multiple: true,
    endpoint: '/api/jpg-to-pdf',
    clientSide: true,
    metaTitle: 'JPG to PDF Converter - Convert Images to PDF Online | OpenPDF',
    metaDescription: 'Convert JPG images to PDF online for free. Combine multiple photos into one PDF with custom margins and layout.',
    howTo: [
      'Upload one or more JPG images.',
      'Arrange the image order by dragging.',
      'Select orientation (Portrait, Landscape, or Auto) and margin spacing.',
      'Click Convert to PDF and download.'
    ],
    faqs: [
      { q: 'Can I combine multiple pictures into one PDF?', a: 'Yes, you can upload dozens of photos and combine them into a single PDF album or document.' }
    ],
    relatedTools: ['png-to-pdf', 'pdf-to-jpg', 'merge-pdf']
  },
  {
    id: 'png-to-pdf',
    name: 'PNG to PDF',
    category: 'convert',
    shortDescription: 'Convert PNG graphics and illustrations into high quality PDF files.',
    description: 'Turn PNG images into PDF format with full fidelity. Adjust paper orientation, margins, and combine multiple images seamlessly.',
    popular: false,
    icon: 'ImagePlus',
    accept: '.png,image/png',
    multiple: true,
    endpoint: '/api/png-to-pdf',
    clientSide: true,
    metaTitle: 'PNG to PDF - Convert PNG Images to PDF Online Free | OpenPDF',
    metaDescription: 'Convert PNG files into PDF documents. Preserve image clarity and adjust margins and orientation.',
    howTo: [
      'Upload your PNG images.',
      'Set margins and paper orientation.',
      'Click Convert to PDF.',
      'Download your PDF document.'
    ],
    faqs: [
      { q: 'Does it support transparency in PNGs?', a: 'Yes, transparent backgrounds render cleanly onto the white PDF page canvas.' }
    ],
    relatedTools: ['jpg-to-pdf', 'pdf-to-png', 'merge-pdf']
  },
  {
    id: 'word-to-pdf',
    name: 'Word to PDF',
    category: 'convert',
    shortDescription: 'Convert DOCX and DOC documents into standard, printer-ready PDFs.',
    description: 'Convert Microsoft Word documents (.docx, .doc) into reliable PDF documents. Layouts, fonts, and images are preserved exactly as designed.',
    popular: false,
    icon: 'FileCheck',
    accept: '.docx,.doc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword',
    multiple: false,
    endpoint: '/api/word-to-pdf',
    metaTitle: 'Word to PDF Converter - Convert DOCX to PDF Online | OpenPDF',
    metaDescription: 'Convert Word DOCX documents to PDF online for free. Accurate layout and formatting preservation.',
    howTo: [
      'Upload your Word file (.docx or .doc).',
      'Click Convert to PDF.',
      'Download your ready-to-share PDF document.'
    ],
    faqs: [
      { q: 'Will my custom tables and headers look the same?', a: 'Yes, OpenPDF uses server-side office rendering engines to preserve page layout, headers, footers, and tables.' }
    ],
    relatedTools: ['pdf-to-word', 'excel-to-pdf', 'powerpoint-to-pdf']
  },
  {
    id: 'excel-to-pdf',
    name: 'Excel to PDF',
    category: 'convert',
    shortDescription: 'Convert Excel spreadsheets (.xlsx, .xls) into clean PDF sheets.',
    description: 'Convert Excel workbooks and spreadsheets into cleanly formatted PDF documents ready for printing, reporting, and sharing.',
    popular: false,
    icon: 'Sheet',
    accept: '.xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel',
    multiple: false,
    endpoint: '/api/excel-to-pdf',
    metaTitle: 'Excel to PDF Converter - Convert XLSX to PDF Online | OpenPDF',
    metaDescription: 'Convert Excel (.xlsx, .xls) spreadsheets to PDF online. Easy sharing and printable sheets.',
    howTo: [
      'Upload your Excel spreadsheet.',
      'Click Convert to PDF.',
      'Download the converted PDF file.'
    ],
    faqs: [
      { q: 'Will cell formulas be calculated before rendering?', a: 'Yes, the rendered PDF reflects current evaluated cell values and table layouts.' }
    ],
    relatedTools: ['pdf-to-excel', 'word-to-pdf', 'powerpoint-to-pdf']
  },
  {
    id: 'powerpoint-to-pdf',
    name: 'PowerPoint to PDF',
    category: 'convert',
    shortDescription: 'Convert PowerPoint slide decks (.pptx, .ppt) into PDF handouts.',
    description: 'Convert presentation slides into locked, universally readable PDFs. Ideal for conference handouts, email pitch decks, and printing.',
    popular: false,
    icon: 'FileSpreadsheet',
    accept: '.pptx,.ppt,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.ms-powerpoint',
    multiple: false,
    endpoint: '/api/powerpoint-to-pdf',
    metaTitle: 'PowerPoint to PDF - Convert PPTX Slides to PDF Online | OpenPDF',
    metaDescription: 'Convert PowerPoint PPTX presentations to PDF online. Lock formatting and share presentation slides easily.',
    howTo: [
      'Upload your PowerPoint file (.pptx or .ppt).',
      'Click Convert to PDF.',
      'Download your PDF presentation document.'
    ],
    faqs: [
      { q: 'Does each slide become a page in the PDF?', a: 'Yes, each slide is converted into an individual page with matched proportions.' }
    ],
    relatedTools: ['pdf-to-powerpoint', 'word-to-pdf', 'excel-to-pdf']
  },

  // ==========================================
  // --- CATEGORY D: PDF EDITING (TOOLS 24-28)
  // ==========================================
  {
    id: 'add-page-numbers',
    name: 'Add Page Numbers',
    category: 'edit',
    shortDescription: 'Insert customized page numbers with full control over position and format.',
    description: 'Add page numbers into your PDF. Choose top or bottom position (left, center, right), starting number, format (e.g. Page {n} of {total}), and exclude cover page.',
    popular: false,
    icon: 'Hash',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/page-numbers',
    clientSide: true,
    metaTitle: 'Add Page Numbers to PDF - Customize Position & Format | OpenPDF',
    metaDescription: 'Insert page numbers into your PDF documents online. Select position, font size, format, and skip the cover page.',
    howTo: [
      'Upload your PDF document.',
      'Choose the position (e.g. Bottom Center, Bottom Right, Top Right).',
      'Select numbering format and whether to exclude the cover page.',
      'Click Add Page Numbers and download.'
    ],
    faqs: [
      { q: 'Can I omit the number on the title page?', a: 'Yes, check "Exclude Cover Page" to leave page 1 unnumbered and begin numbering from page 2.' }
    ],
    relatedTools: ['add-watermark', 'add-text-to-pdf', 'organize-pdf']
  },
  {
    id: 'add-watermark',
    name: 'Add Watermark',
    category: 'edit',
    shortDescription: 'Stamp customized text or company logo watermarks onto your PDF pages.',
    description: 'Protect document ownership or classify documents with custom text (e.g. CONFIDENTIAL, DRAFT) or image logos with opacity and angle controls.',
    popular: false,
    icon: 'Stamp',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/watermark',
    metaTitle: 'Add Watermark to PDF - Text & Logo Watermarks Online | OpenPDF',
    metaDescription: 'Add text or logo watermarks to PDF files online. Adjust opacity, font size, and rotation angle.',
    howTo: [
      'Upload your PDF document.',
      'Enter watermark text or upload a transparent PNG logo.',
      'Adjust opacity, rotation angle (e.g., 45°), and text color.',
      'Click Add Watermark and download.'
    ],
    faqs: [
      { q: 'Can I apply the watermark only to specific pages?', a: 'Yes, you can choose to apply it across all pages or specify page numbers.' }
    ],
    relatedTools: ['add-text-to-pdf', 'protect-pdf', 'add-page-numbers']
  },
  {
    id: 'add-text-to-pdf',
    name: 'Add Text to PDF',
    category: 'edit',
    shortDescription: 'Type and insert custom text, annotations, or dates into any PDF page.',
    description: 'Quickly insert text annotations, names, dates, or notes onto any page of your PDF document with custom positioning, font size, and color.',
    popular: true,
    icon: 'Type',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-text',
    clientSide: true,
    metaTitle: 'Add Text to PDF - Type & Insert Text Online Free | OpenPDF',
    metaDescription: 'Add text to PDF documents online. Type custom text, set position, font size, and color directly on any page.',
    howTo: [
      'Upload your PDF file.',
      'Enter the text you want to insert.',
      'Choose the target page number and specify X/Y position.',
      'Click Add Text and download the modified PDF.'
    ],
    faqs: [
      { q: 'Can I add multiple lines of text?', a: 'Yes, you can insert multi-line paragraphs or form notes.' }
    ],
    relatedTools: ['add-image-to-pdf', 'add-watermark', 'crop-pdf']
  },
  {
    id: 'add-image-to-pdf',
    name: 'Add Image to PDF',
    category: 'edit',
    shortDescription: 'Insert signatures, stamps, badges, or pictures onto PDF pages.',
    description: 'Place images, official stamps, or signature scans onto any page of your PDF document. Control positioning and dimensions.',
    popular: false,
    icon: 'Image',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-image',
    metaTitle: 'Add Image to PDF - Insert Signatures, Logos & Photos | OpenPDF',
    metaDescription: 'Insert images, stamps, signatures, or photos into PDF documents online. Fast, secure, and free.',
    howTo: [
      'Upload your base PDF document.',
      'Upload the image or signature file you want to insert.',
      'Set target page, dimensions, and location.',
      'Click Add Image and download.'
    ],
    faqs: [
      { q: 'Does it support transparent PNG signatures?', a: 'Yes, transparent PNG signatures overlay naturally on top of existing PDF text.' }
    ],
    relatedTools: ['add-text-to-pdf', 'add-watermark', 'protect-pdf']
  },
  {
    id: 'crop-pdf',
    name: 'Crop PDF',
    category: 'edit',
    shortDescription: 'Trim unwanted white space and margins from PDF page borders.',
    description: 'Crop margins and extra white borders from PDF pages. Set top, bottom, left, and right margins to apply to single or all pages.',
    popular: false,
    icon: 'Crop',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/crop',
    clientSide: true,
    metaTitle: 'Crop PDF - Trim Page Margins & Borders Online | OpenPDF',
    metaDescription: 'Crop PDF pages online. Trim margins, remove unwanted whitespace, and adjust document dimensions.',
    howTo: [
      'Upload your PDF file.',
      'Specify crop margins in points (Top, Bottom, Left, Right).',
      'Select whether to apply to all pages or specific pages.',
      'Click Crop PDF and download.'
    ],
    faqs: [
      { q: 'Will cropping reduce the file size?', a: 'Cropping alters the visible viewport bounding box (cropbox) without discarding underlying vector data.' }
    ],
    relatedTools: ['rotate-pdf', 'organize-pdf', 'compress-pdf']
  },

  // ==========================================
  // --- CATEGORY E: PDF SECURITY (TOOLS 29-30)
  // ==========================================
  {
    id: 'protect-pdf',
    name: 'Protect PDF',
    category: 'security',
    shortDescription: 'Encrypt your PDF with strong password protection and permissions.',
    description: 'Add bank-grade encryption to confidential PDF documents. Set password requirements and configure permissions for printing and copying.',
    popular: true,
    icon: 'Lock',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/protect',
    metaTitle: 'Protect PDF - Encrypt PDF with Password Online Free | OpenPDF',
    metaDescription: 'Add strong password encryption to your PDF files online. Protect sensitive documents against unauthorized access.',
    howTo: [
      'Upload the PDF you want to password protect.',
      'Enter and confirm your chosen password.',
      'Select supported permissions (e.g., allow printing or text copying).',
      'Click Protect PDF and download your secure encrypted document.'
    ],
    faqs: [
      { q: 'Are passwords stored on the server?', a: 'Never. Passwords are never logged, stored, or retained anywhere.' },
      { q: 'Can anyone open the file without the password?', a: 'No, standard PDF readers will prompt for the password before allowing access.' }
    ],
    relatedTools: ['unlock-pdf', 'compress-pdf', 'add-watermark']
  },
  {
    id: 'unlock-pdf',
    name: 'Unlock PDF',
    category: 'security',
    shortDescription: 'Remove password restrictions when you supply the authorized password.',
    description: 'Permanently remove password encryption and editing restrictions from PDFs when you know the password, saving you from entering it every time.',
    popular: true,
    icon: 'Unlock',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/unlock',
    metaTitle: 'Unlock PDF - Remove PDF Password & Restrictions | OpenPDF',
    metaDescription: 'Remove password protection from PDF documents when authorized. Download an unencrypted copy of your PDF.',
    howTo: [
      'Upload your password-protected PDF.',
      'Enter the document password.',
      'Click Unlock PDF to remove encryption.',
      'Download your unlocked PDF file.'
    ],
    faqs: [
      { q: 'Does OpenPDF brute-force unknown passwords?', a: 'No, OpenPDF respects security ethics and requires you to provide the valid password to unlock the document.' }
    ],
    relatedTools: ['protect-pdf', 'organize-pdf', 'merge-pdf']
  },

  // =======================================================
  // --- VERSION 2.0: CATEGORY F - OCR & EXTRACTION (31-34)
  // =======================================================
  {
    id: 'ocr-pdf',
    name: 'OCR PDF',
    category: 'ocr',
    shortDescription: 'Recognize and extract text from scanned documents with Tesseract OCR.',
    description: 'Optical Character Recognition for scanned PDF files. Converts images of text into selectable, searchable, and exportable text in English, Hindi, and more.',
    popular: true,
    icon: 'ScanText',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/ocr',
    metaTitle: 'OCR PDF - Convert Scanned PDF to Text Online Free | OpenPDF',
    metaDescription: 'Extract text from scanned PDFs with OCR online for free. Supports English, Hindi, and multiple languages.',
    howTo: [
      'Upload your scanned PDF document.',
      'Select the OCR language (English, Hindi, etc.).',
      'Click Start OCR.',
      'Download your recognized text document.'
    ],
    faqs: [
      { q: 'Can it read handwritten notes?', a: 'OCR is optimized for printed text. Clear block handwriting may be recognized, but cursive script varies.' },
      { q: 'Does it support Indian languages like Hindi?', a: 'Yes, OpenPDF includes Tesseract Hindi language models.' }
    ],
    relatedTools: ['searchable-pdf', 'extract-tables-pdf', 'pdf-to-txt', 'extract-images-pdf']
  },
  {
    id: 'searchable-pdf',
    name: 'Make Searchable PDF',
    category: 'ocr',
    shortDescription: 'Add an invisible searchable text layer to scanned image-only PDFs.',
    description: 'Transform flat scanned PDF files into fully searchable documents. Injects an invisible text layer behind the original scanned image so you can search, copy, and select text.',
    popular: false,
    icon: 'SearchCheck',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/searchable-pdf',
    metaTitle: 'Make PDF Searchable - Add Invisible OCR Text Layer | OpenPDF',
    metaDescription: 'Make scanned PDFs searchable online for free. Add searchable and selectable text layers without changing visual document appearance.',
    howTo: [
      'Upload your image-only or scanned PDF.',
      'Choose the document language.',
      'Click Make Searchable.',
      'Download your searchable PDF document.'
    ],
    faqs: [
      { q: 'Will the visual appearance of the scan change?', a: 'No, the original scanned page appearance is 100% preserved; invisible text is layered precisely behind the images.' }
    ],
    relatedTools: ['ocr-pdf', 'compress-pdf', 'pdf-to-word']
  },
  {
    id: 'extract-images-pdf',
    name: 'Extract Images from PDF',
    category: 'ocr',
    shortDescription: 'Extract all embedded photos and raster images in their original quality.',
    description: 'Pull all embedded photographs, diagrams, and illustrations out of a PDF document in original resolution and format (PNG/JPG). Download individually or as a ZIP.',
    popular: false,
    icon: 'ImageDown',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/extract-images',
    metaTitle: 'Extract Images from PDF - Download Embedded Photos Free | OpenPDF',
    metaDescription: 'Extract all embedded images and pictures from PDF files online. Download single images or batch ZIP in high resolution.',
    howTo: [
      'Upload the PDF containing embedded images.',
      'Click Extract Images.',
      'Download extracted pictures individually or as a complete ZIP.'
    ],
    faqs: [
      { q: 'Does this extract vector drawings and lines?', a: 'This tool extracts embedded raster graphics (photos, scans, badges). To convert entire pages to images, use PDF to JPG.' }
    ],
    relatedTools: ['pdf-to-jpg', 'pdf-to-png', 'extract-attachments-pdf']
  },
  {
    id: 'extract-tables-pdf',
    name: 'Extract Tables from PDF',
    category: 'ocr',
    shortDescription: 'Accurately detect and extract data tables into Excel (.xlsx) and CSV.',
    description: 'Deeply scan PDF pages for grid borders and column alignments to extract clean structured tables into Excel workbooks or CSV spreadsheets.',
    popular: false,
    icon: 'TableProperties',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/extract-tables',
    metaTitle: 'Extract Tables from PDF - Export Tables to Excel & CSV | OpenPDF',
    metaDescription: 'Extract data tables from PDF documents into Excel (.xlsx) and CSV formats online. Fast table recognition and data export.',
    howTo: [
      'Upload your PDF statement, invoice, or report.',
      'Select output format (Excel .xlsx or CSV).',
      'Click Extract Tables.',
      'Download your clean structured spreadsheet.'
    ],
    faqs: [
      { q: 'Does it support multi-page tables?', a: 'Yes, tables across multiple pages are parsed and exported into separate sheets or combined CSVs.' }
    ],
    relatedTools: ['pdf-to-excel', 'ocr-pdf', 'extract-form-data']
  },

  // ========================================================
  // --- VERSION 2.0: CATEGORY G - DOCUMENT ANALYSIS (35-38)
  // ========================================================
  {
    id: 'compare-pdf',
    name: 'Compare Two PDFs',
    category: 'analysis',
    shortDescription: 'Identify text additions, removals, and modifications between two PDFs.',
    description: 'Upload two versions of a document to generate a side-by-side textual diff report highlighting added, deleted, and changed lines across all pages.',
    popular: false,
    icon: 'GitCompare',
    accept: '.pdf,application/pdf',
    multiple: true,
    endpoint: '/api/compare-pdf',
    metaTitle: 'Compare Two PDFs Online - Detect Document Differences | OpenPDF',
    metaDescription: 'Compare two PDF documents online to find text changes, added lines, and deletions. Fast side-by-side comparison report.',
    howTo: [
      'Upload the original PDF (File 1) and modified PDF (File 2).',
      'Click Compare PDFs.',
      'Review the page-by-page differences report and download the results.'
    ],
    faqs: [
      { q: 'Can it compare documents with different page counts?', a: 'Yes, OpenPDF compares up to the maximum page count and reports missing or extra pages.' }
    ],
    relatedTools: ['pdf-metadata-viewer', 'repair-pdf', 'pdf-size-analyzer']
  },
  {
    id: 'repair-pdf',
    name: 'Repair PDF',
    category: 'analysis',
    shortDescription: 'Recover damaged, corrupt, or unreadable PDF files.',
    description: 'Attempt recovery on corrupted PDF documents. Reconstructs damaged cross-reference tables (XREF), re-indexes broken trailers, and restores accessible page streams.',
    popular: false,
    icon: 'Wrench',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/repair-pdf',
    metaTitle: 'Repair PDF - Fix Corrupted & Damaged PDF Files Online | OpenPDF',
    metaDescription: 'Repair damaged or corrupted PDF files online for free. Recover pages, rebuild cross-reference tables, and fix unreadable files.',
    howTo: [
      'Upload the damaged or corrupted PDF.',
      'Click Repair PDF to initiate structural recovery.',
      'Download your reconstructed PDF document.'
    ],
    faqs: [
      { q: 'Can every corrupted PDF be saved?', a: 'Recovery depends on how severely damaged the file is. If page content streams remain intact, OpenPDF successfully rebuilds the document.' }
    ],
    relatedTools: ['optimize-pdf', 'compress-pdf', 'unlock-pdf']
  },
  {
    id: 'pdf-metadata-viewer',
    name: 'PDF Metadata Viewer',
    category: 'analysis',
    shortDescription: 'Inspect hidden metadata, author, creator, dates, and PDF version.',
    description: 'View the complete internal metadata dictionary of any PDF: Title, Author, Subject, Keywords, Creator application, Producer, Creation Date, Modification Date, and security status.',
    popular: false,
    icon: 'Info',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/metadata-viewer',
    metaTitle: 'PDF Metadata Viewer - Inspect Hidden PDF Info Online | OpenPDF',
    metaDescription: 'View PDF metadata online for free. Inspect author, creator, creation date, modification date, and PDF versions.',
    howTo: [
      'Upload your PDF document.',
      'Click Inspect Metadata.',
      'Review the structured report on screen or download as JSON/TXT.'
    ],
    faqs: [
      { q: 'Does inspecting metadata modify the document?', a: 'No, viewing metadata is completely non-destructive and read-only.' }
    ],
    relatedTools: ['edit-pdf-metadata', 'optimize-pdf', 'pdf-size-analyzer']
  },
  {
    id: 'edit-pdf-metadata',
    name: 'Edit PDF Metadata',
    category: 'analysis',
    shortDescription: 'Modify or update Title, Author, Subject, Keywords, and Creator fields.',
    description: 'Update metadata tags in your PDF for professional archiving, search engines, or document management systems.',
    popular: false,
    icon: 'FileEdit',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/edit-metadata',
    metaTitle: 'Edit PDF Metadata - Change Title, Author & Tags Online | OpenPDF',
    metaDescription: 'Edit and update PDF metadata online for free. Change title, author, subject, keywords, and producer fields.',
    howTo: [
      'Upload the PDF you want to update.',
      'Enter new values for Title, Author, Subject, or Keywords.',
      'Click Save Metadata and download your updated PDF.'
    ],
    faqs: [
      { q: 'Will this affect the visible text on the pages?', a: 'No, only document properties and metadata tags are updated.' }
    ],
    relatedTools: ['pdf-metadata-viewer', 'optimize-pdf', 'protect-pdf']
  },

  // ========================================================
  // --- VERSION 2.0: CATEGORY H - BOOKMARKS & NAV (39-41)
  // ========================================================
  {
    id: 'add-pdf-bookmarks',
    name: 'Add PDF Bookmarks',
    category: 'advanced',
    shortDescription: 'Create interactive outline bookmarks and navigation trees.',
    description: 'Add a clickable Table of Contents (TOC) and navigation bookmarks to your document. Readers can easily jump to chapters and sections in any PDF reader.',
    popular: false,
    icon: 'BookmarkPlus',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-bookmarks',
    metaTitle: 'Add Bookmarks to PDF - Create Table of Contents Online | OpenPDF',
    metaDescription: 'Add bookmarks and interactive outlines to PDF documents online. Create clickable navigation for chapters and sections.',
    howTo: [
      'Upload your PDF file.',
      'Configure bookmark titles and their corresponding page numbers.',
      'Click Add Bookmarks and download your indexed PDF.'
    ],
    faqs: [
      { q: 'Do these bookmarks appear in Adobe Acrobat and web browsers?', a: 'Yes, standard PDF outline bookmarks appear in the bookmarks sidebar of all major PDF viewers.' }
    ],
    relatedTools: ['remove-pdf-bookmarks', 'split-pdf-bookmarks', 'add-page-numbers']
  },
  {
    id: 'remove-pdf-bookmarks',
    name: 'Remove PDF Bookmarks',
    category: 'advanced',
    shortDescription: 'Strip all navigation bookmarks and outline trees from a PDF.',
    description: 'Cleanly remove all existing bookmarks, table of contents entries, and outline trees while leaving document pages and text completely untouched.',
    popular: false,
    icon: 'BookmarkX',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/remove-bookmarks',
    metaTitle: 'Remove PDF Bookmarks - Clear Table of Contents | OpenPDF',
    metaDescription: 'Remove all bookmarks and navigation outlines from PDF files online. Clean and sanitize document structure.',
    howTo: [
      'Upload the PDF document.',
      'Click Remove Bookmarks.',
      'Download your streamlined document.'
    ],
    faqs: [
      { q: 'Are pages or text removed?', a: 'No, only the navigation outline sidebar is removed.' }
    ],
    relatedTools: ['add-pdf-bookmarks', 'split-pdf-bookmarks', 'optimize-pdf']
  },
  {
    id: 'split-pdf-bookmarks',
    name: 'Split PDF by Bookmarks',
    category: 'advanced',
    shortDescription: 'Automatically divide a PDF into chapters based on its bookmarks.',
    description: 'Split books, reports, or manuals into separate files based on top-level outline bookmarks. Generates individual PDFs named after each section.',
    popular: false,
    icon: 'FolderTree',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/split-by-bookmarks',
    metaTitle: 'Split PDF by Bookmarks - Split Chapters to ZIP | OpenPDF',
    metaDescription: 'Split PDF documents by bookmarks online. Automatically divide files at chapter boundaries and download as ZIP.',
    howTo: [
      'Upload a PDF with existing bookmarks.',
      'Select the bookmark hierarchy level to split by.',
      'Click Split by Bookmarks.',
      'Download all chapter files as a ZIP archive.'
    ],
    faqs: [
      { q: 'What happens if my PDF has no bookmarks?', a: 'The tool will advise you that no outline bookmarks exist and recommend the standard Split PDF tool.' }
    ],
    relatedTools: ['split-pdf', 'add-pdf-bookmarks', 'extract-pdf-pages']
  },

  // ========================================================
  // --- VERSION 2.0: CATEGORY I - FORMS & ATTACHMENTS (42-45)
  // ========================================================
  {
    id: 'fill-pdf-forms',
    name: 'Fill PDF Forms',
    category: 'forms',
    shortDescription: 'Fill out interactive AcroForm fields, checkboxes, and text inputs.',
    description: 'Complete interactive PDF forms online. Fill text fields, check boxes, select dropdown items, and optionally flatten fields to prevent future tampering.',
    popular: false,
    icon: 'CheckSquare',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/fill-form',
    metaTitle: 'Fill PDF Forms Online - Complete & Flatten PDF Forms | OpenPDF',
    metaDescription: 'Fill interactive PDF forms online for free. Type into form fields, select checkboxes, and download completed documents.',
    howTo: [
      'Upload the interactive PDF form.',
      'Fill in the detected field inputs.',
      'Choose whether to flatten the form or keep it editable.',
      'Click Fill Form and download.'
    ],
    faqs: [
      { q: 'What does flattening a form mean?', a: 'Flattening bakes the entered text directly onto the page canvas so values can no longer be edited or changed.' }
    ],
    relatedTools: ['create-fillable-pdf', 'extract-pdf-form-data', 'add-text-to-pdf']
  },
  {
    id: 'create-fillable-pdf',
    name: 'Create Fillable PDF',
    category: 'forms',
    shortDescription: 'Add interactive text boxes, checkboxes, and dropdowns to any PDF.',
    description: 'Transform static PDFs into fillable forms. Add interactive text fields, signature boxes, checkboxes, and selection menus with customizable positions.',
    popular: false,
    icon: 'FormInput',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/create-fillable-pdf',
    metaTitle: 'Create Fillable PDF - Add Interactive Form Fields Online | OpenPDF',
    metaDescription: 'Create fillable PDF forms online. Add text fields, checkboxes, and dropdowns to any document easily.',
    howTo: [
      'Upload your static PDF document.',
      'Add desired form fields (Text Box, Checkbox, Dropdown).',
      'Set field names and positioning.',
      'Click Generate Fillable PDF and download.'
    ],
    faqs: [
      { q: 'Will the fields work in standard PDF viewers like Adobe Acrobat?', a: 'Yes, OpenPDF generates standard ISO AcroForms fully compatible with all modern PDF readers.' }
    ],
    relatedTools: ['fill-pdf-forms', 'extract-pdf-form-data', 'add-text-to-pdf']
  },
  {
    id: 'extract-pdf-form-data',
    name: 'Extract PDF Form Data',
    category: 'forms',
    shortDescription: 'Extract filled form values into structured JSON and CSV spreadsheets.',
    description: 'Pull all entered data from completed PDF forms. Ideal for processing applications, surveys, contracts, and tax returns in batch.',
    popular: false,
    icon: 'Database',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/extract-form-data',
    metaTitle: 'Extract PDF Form Data - Export Form Fields to CSV & JSON | OpenPDF',
    metaDescription: 'Extract form field data from PDF forms online. Export field names and values to JSON or CSV spreadsheets.',
    howTo: [
      'Upload your completed PDF form.',
      'Choose export format (JSON or CSV).',
      'Click Extract Data.',
      'Download your structured data export.'
    ],
    faqs: [
      { q: 'Can I export both field names and values?', a: 'Yes, both field identifiers and user-entered values are exported.' }
    ],
    relatedTools: ['fill-pdf-forms', 'extract-tables-pdf', 'pdf-to-excel']
  },
  {
    id: 'extract-pdf-attachments',
    name: 'Extract PDF Attachments',
    category: 'forms',
    shortDescription: 'Extract embedded files, spreadsheets, and documents from a PDF.',
    description: 'Unpack files embedded inside a PDF. View attachment names, sizes, and file types, and download individual files or a ZIP archive.',
    popular: false,
    icon: 'Paperclip',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/extract-attachments',
    metaTitle: 'Extract PDF Attachments - Download Embedded Files | OpenPDF',
    metaDescription: 'Extract embedded file attachments from PDF documents online. Download attachments individually or as a complete ZIP.',
    howTo: [
      'Upload the PDF containing embedded attachments.',
      'Review the list of embedded files.',
      'Download files individually or as a ZIP archive.'
    ],
    faqs: [
      { q: 'Are extracted attachments executed on the server?', a: 'Never. Files are safely handled as inert binary streams with strict validation.' }
    ],
    relatedTools: ['extract-images-pdf', 'pdf-metadata-viewer']
  },

  // ========================================================
  // --- VERSION 2.0: CATEGORY J - SIGNATURE & ADVANCED (46-50)
  // ========================================================
  {
    id: 'verify-pdf-signature',
    name: 'Verify PDF Digital Signature',
    category: 'advanced',
    shortDescription: 'Inspect digital signatures, signer certificates, and integrity status.',
    description: 'Verify cryptographic signatures in PDF documents. Inspect signer details, signing timestamps, reason, location, and verify whether the document has been altered since signing.',
    popular: false,
    icon: 'FileBadge2',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/verify-signature',
    metaTitle: 'Verify PDF Digital Signature - Check Signer & Certificate | OpenPDF',
    metaDescription: 'Verify digital signatures in PDF files online. Check signer information, certificate validity, and document integrity.',
    howTo: [
      'Upload your signed PDF document.',
      'Click Verify Signatures.',
      'Review the comprehensive cryptographic verification report.'
    ],
    faqs: [
      { q: 'Does cryptographic verification prove real-world identity?', a: 'Cryptographic verification confirms document integrity and certificate chain validity, but identity depends on trust in the issuing Certificate Authority (CA).' }
    ],
    relatedTools: ['protect-pdf', 'unlock-pdf', 'pdf-metadata-viewer']
  },
  {
    id: 'pdf-font-inspector',
    name: 'PDF Font Inspector',
    category: 'advanced',
    shortDescription: 'Audit embedded, subset, and system fonts used across all pages.',
    description: 'Inspect every font referenced in your document. Identify TrueType, Type 1, and CID fonts, check subset embedding, and detect missing font warnings.',
    popular: false,
    icon: 'CaseSensitive',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/font-inspector',
    metaTitle: 'PDF Font Inspector - Check Embedded & Missing Fonts | OpenPDF',
    metaDescription: 'Inspect and audit fonts in PDF documents online. View embedded status, subset fonts, and page-by-page font usage.',
    howTo: [
      'Upload your PDF document.',
      'Click Inspect Fonts.',
      'View the font report with embedding status and subset details.'
    ],
    faqs: [
      { q: 'Why are subset fonts common in PDFs?', a: 'Subsetting embeds only the specific characters used in the document, which saves file size.' }
    ],
    relatedTools: ['pdf-size-analyzer', 'optimize-pdf', 'pdf-metadata-viewer']
  },
  {
    id: 'pdf-link-checker',
    name: 'PDF Link Checker',
    category: 'advanced',
    shortDescription: 'Inspect internal and external hyperlinks for broken or malformed URLs.',
    description: 'Scan your document for all hyperlinks, web URLs, email links, and internal page destinations. Export the link manifest to CSV with SSRF-safe validation.',
    popular: false,
    icon: 'Link',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/link-checker',
    metaTitle: 'PDF Link Checker - Find Broken & Malformed URLs Online | OpenPDF',
    metaDescription: 'Inspect all internal and external hyperlinks in PDF files online. Extract and validate URLs with safe checking.',
    howTo: [
      'Upload your PDF document.',
      'Choose whether to run safe external link validation.',
      'Click Check Links.',
      'Review all detected URLs and export to CSV or JSON.'
    ],
    faqs: [
      { q: 'Is external link checking secure?', a: 'Yes, OpenPDF enforces strict SSRF protections, blocking localhost, internal IP ranges, and private subnets.' }
    ],
    relatedTools: ['add-pdf-bookmarks', 'pdf-metadata-viewer']
  },
  {
    id: 'pdf-to-tiff',
    name: 'PDF to TIFF',
    category: 'convert',
    shortDescription: 'Convert PDF pages into high-resolution single or multi-page TIFF images.',
    description: 'Convert PDF documents into TIFF (Tagged Image File Format) graphics. Choose single or multi-page TIFF, custom DPI (150 or 300), and grayscale or color.',
    popular: false,
    icon: 'FileImage',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-tiff',
    metaTitle: 'PDF to TIFF Converter - Convert PDF to Multi-Page TIFF | OpenPDF',
    metaDescription: 'Convert PDF documents into high resolution TIFF images online. Supports multi-page TIFF and LZW compression.',
    howTo: [
      'Upload the PDF file.',
      'Select resolution (150 or 300 DPI) and color mode (Color or Grayscale).',
      'Click Convert to TIFF.',
      'Download your TIFF image file.'
    ],
    faqs: [
      { q: 'Are all pages bundled into a single multi-page TIFF?', a: 'Yes, OpenPDF generates standard multi-page TIFFs with LZW compression for archival and scanning workflows.' }
    ],
    relatedTools: ['pdf-to-jpg', 'pdf-to-png', 'ocr-pdf']
  },
  {
    id: 'pdf-page-labels',
    name: 'PDF Page Labels',
    category: 'advanced',
    shortDescription: 'Set Roman numerals, custom prefixes, and page numbers for PDF viewers.',
    description: 'Configure logical page numbering labels (e.g. i, ii, iii for introductory pages and 1, 2, 3 for chapters, or Appendix-A). Compatible with all PDF readers.',
    popular: false,
    icon: 'ListOrdered',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/page-labels',
    metaTitle: 'PDF Page Labels - Set Roman & Custom Page Numbering | OpenPDF',
    metaDescription: 'Configure logical page labels in PDF files online. Add Roman numerals (i, ii), prefixes, and decimal page sequences.',
    howTo: [
      'Upload your PDF document.',
      'Select the numbering style (Roman i, ii or Decimal 1, 2) and optional prefix (e.g. Chapter-).',
      'Set starting page and starting number.',
      'Click Set Page Labels and download.'
    ],
    faqs: [
      { q: 'Does this change the printed numbers on the page?', a: 'This tool sets logical page labels in the PDF reader navigation bar (e.g. Acrobat page box). To print numbers on pages, use Add Page Numbers.' }
    ],
    relatedTools: ['add-page-numbers', 'add-pdf-bookmarks', 'organize-pdf']
  },

  // ==========================================
  // --- CATEGORY J: SIGNING & REDACTION (TOOLS 51-52)
  // ==========================================
  {
    id: 'sign-pdf',
    name: 'Sign PDF',
    category: 'signing',
    shortDescription: 'Draw, type, or upload an electronic signature to sign PDF pages.',
    description: 'Place visible electronic signatures onto PDF documents. Draw with mouse/touch, type signature text, or upload PNG/JPG signature images. Adjust position and scale easily.',
    popular: true,
    icon: 'PenTool',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/sign-pdf',
    metaTitle: 'Sign PDF - Free Electronic PDF Signature Online | OpenPDF',
    metaDescription: 'Sign PDF documents online for free. Draw, type, or upload signature images and place them on any page with no registration required.',
    howTo: [
      'Upload your PDF document.',
      'Draw your signature on the canvas, type your name, or upload a signature image.',
      'Position and scale your signature on the document pages.',
      'Click Sign PDF and download your signed document.'
    ],
    faqs: [
      { q: 'Is this an electronic signature or a cryptographic digital signature?', a: 'This tool provides a visible electronic signature overlay on your PDF. It is suitable for agreements, approvals, and forms, but does not embed cryptographic digital certificate verification.' },
      { q: 'Can I apply my signature to all pages?', a: 'Yes, you can choose to apply your signature to a specific page or across all pages.' }
    ],
    relatedTools: ['redact-pdf', 'edit-pdf', 'flatten-pdf', 'draw-on-pdf']
  },
  {
    id: 'redact-pdf',
    name: 'Redact PDF',
    category: 'signing',
    shortDescription: 'Permanently remove sensitive text and content from PDF files.',
    description: 'Permanently wipe confidential text, numbers, and page areas from your PDF documents. Uses true redaction which destroys the underlying text streams so sensitive data cannot be extracted or uncovered.',
    popular: true,
    icon: 'ShieldAlert',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/redact-pdf',
    metaTitle: 'Redact PDF - Permanently Remove Sensitive Information | OpenPDF',
    metaDescription: 'Securely blackout or redact sensitive information from PDF documents online for free. Truly purges text from document streams.',
    howTo: [
      'Upload the PDF document containing confidential data.',
      'Enter the keywords or phrases to search and blackout, or specify redaction areas.',
      'Select black or white redaction fill color.',
      'Click Redact PDF and download your sanitized document.'
    ],
    faqs: [
      { q: 'Can redacted text be selected or recovered from the output PDF?', a: 'No. OpenPDF performs true structural redaction, purging the underlying text bytes and vector graphics permanently.' },
      { q: 'Is my original document modified or saved?', a: 'Your original file is never overwritten, and all temporary processing files are purged automatically within 30 minutes.' }
    ],
    relatedTools: ['protect-pdf', 'sign-pdf', 'flatten-pdf', 'remove-pdf-annotations']
  },

  // ==========================================
  // --- CATEGORY K: ANNOTATIONS & MARKUP (TOOLS 53-57, 61, 63)
  // ==========================================
  {
    id: 'highlight-pdf',
    name: 'Highlight PDF',
    category: 'annotations',
    shortDescription: 'Highlight important text and passages with vibrant colors.',
    description: 'Add highlight annotations over key words and passages across your PDF. Search for text to highlight automatically or specify coordinates, with adjustable highlight colors.',
    popular: false,
    icon: 'Highlighter',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/highlight-pdf',
    metaTitle: 'Highlight PDF - Highlight Text in PDF Online for Free | OpenPDF',
    metaDescription: 'Highlight text in PDF documents online. Choose custom highlight colors and opacity. Free, fast, and works in any browser.',
    howTo: [
      'Upload your PDF document.',
      'Enter the search text you want to highlight, or enter page coordinates.',
      'Select your preferred highlight color (Yellow, Green, Blue, Pink).',
      'Click Highlight PDF and download your annotated file.'
    ],
    faqs: [
      { q: 'Will the highlighted text remain readable?', a: 'Yes, highlights use translucent color overlays that preserve sharp font contrast.' }
    ],
    relatedTools: ['underline-pdf', 'strikethrough-pdf', 'add-comments-pdf', 'draw-on-pdf']
  },
  {
    id: 'underline-pdf',
    name: 'Underline PDF',
    category: 'annotations',
    shortDescription: 'Underline key words and sentences in your PDF documents.',
    description: 'Add standard underline annotations to emphasize crucial statements, headings, and terms throughout your document.',
    popular: false,
    icon: 'Underline',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/underline-pdf',
    metaTitle: 'Underline PDF - Add Underline Text Annotations | OpenPDF',
    metaDescription: 'Underline text in PDF documents online for free. Search keywords and underline terms instantly.',
    howTo: [
      'Upload your PDF file.',
      'Specify the text or terms you wish to underline.',
      'Choose the underline color.',
      'Click Underline PDF and download.'
    ],
    faqs: [
      { q: 'Are these native PDF annotations?', a: 'Yes, they are saved as standard PDF Underline annotations compatible with Adobe Acrobat and all viewers.' }
    ],
    relatedTools: ['highlight-pdf', 'strikethrough-pdf', 'add-comments-pdf']
  },
  {
    id: 'strikethrough-pdf',
    name: 'Strikethrough PDF',
    category: 'annotations',
    shortDescription: 'Cross out and mark deleted or obsolete text in PDF files.',
    description: 'Apply strikethrough annotations over selected phrases or outdated clauses. Great for contract revisions, proofreading, and document audits.',
    popular: false,
    icon: 'Strikethrough',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/strikethrough-pdf',
    metaTitle: 'Strikethrough PDF - Cross Out Text in PDF Online | OpenPDF',
    metaDescription: 'Add strikethrough text annotations to PDF files for free. Ideal for editing, proofreading, and contract review.',
    howTo: [
      'Upload your PDF document.',
      'Enter the text to strike out.',
      'Pick your annotation color.',
      'Click Strikethrough PDF and download.'
    ],
    faqs: [
      { q: 'Does strikethrough delete the text underneath?', a: 'No, strikethrough is an annotation markup that draws a line through the text. To permanently wipe sensitive data, use Redact PDF instead.' }
    ],
    relatedTools: ['redact-pdf', 'highlight-pdf', 'underline-pdf']
  },
  {
    id: 'add-comments-pdf',
    name: 'Add Comments to PDF',
    category: 'annotations',
    shortDescription: 'Attach sticky notes, review comments, and author feedback.',
    description: 'Insert interactive comment popups and sticky notes anywhere on your PDF pages. Specify author names, note contents, and custom pin coordinates.',
    popular: false,
    icon: 'MessageSquarePlus',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-comments',
    metaTitle: 'Add Comments to PDF - Insert Sticky Notes Online | OpenPDF',
    metaDescription: 'Insert sticky notes and review comments into PDF documents online for free. Perfect for pair reviewing and peer feedback.',
    howTo: [
      'Upload your PDF document.',
      'Type your comment text and your reviewer/author name.',
      'Choose the page number and position for your sticky note pin.',
      'Click Add Comments and download.'
    ],
    faqs: [
      { q: 'Can other reviewers view and reply to comments in Adobe Acrobat?', a: 'Yes, OpenPDF creates standard PDF Text/Popup annotations that open seamlessly in Acrobat, Preview, and browser readers.' }
    ],
    relatedTools: ['extract-pdf-annotations', 'remove-pdf-annotations', 'highlight-pdf']
  },
  {
    id: 'draw-on-pdf',
    name: 'Draw on PDF',
    category: 'annotations',
    shortDescription: 'Draw freehand sketches, lines, circles, and arrows on PDF pages.',
    description: 'Sketch freely or draw geometric shapes directly on PDF pages. Add pen strokes, arrows, callouts, and boxes for clear visual explanations.',
    popular: false,
    icon: 'Pencil',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/draw-pdf',
    metaTitle: 'Draw on PDF - Freehand Sketching & Shapes on PDF | OpenPDF',
    metaDescription: 'Draw freehand or insert lines, arrows, rectangles, and circles onto your PDF documents online for free.',
    howTo: [
      'Upload your PDF document.',
      'Select freehand drawing or shape tools (Line, Arrow, Box, Circle).',
      'Configure stroke width and color.',
      'Click Draw on PDF and download your annotated document.'
    ],
    faqs: [
      { q: 'Are drawings saved as vector ink annotations?', a: 'Yes, freehand drawings and geometric shapes are saved as standard PDF vector annotations.' }
    ],
    relatedTools: ['sign-pdf', 'add-comments-pdf', 'highlight-pdf']
  },
  {
    id: 'remove-pdf-annotations',
    name: 'Remove PDF Annotations',
    category: 'annotations',
    shortDescription: 'Strip comments, highlights, drawings, and markups from PDFs.',
    description: 'Clean up documents by stripping annotations. Remove all markups at once or selectively remove highlights, underlines, sticky notes, or drawings.',
    popular: false,
    icon: 'Eraser',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/remove-annotations',
    metaTitle: 'Remove PDF Annotations - Clean Comments & Highlights | OpenPDF',
    metaDescription: 'Remove comments, highlights, stamps, and annotations from PDF files online for free. Clean your documents for publishing.',
    howTo: [
      'Upload your annotated PDF.',
      'Select whether to remove all annotations or specific types (Highlights, Sticky Notes, Drawings).',
      'Click Remove Annotations and download the clean PDF.'
    ],
    faqs: [
      { q: 'Will removing annotations affect the underlying text or images?', a: 'No, only annotation overlays are removed; your document text, layout, and embedded images remain untouched.' }
    ],
    relatedTools: ['flatten-pdf', 'extract-pdf-annotations', 'redact-pdf']
  },
  {
    id: 'extract-pdf-annotations',
    name: 'Extract PDF Annotations',
    category: 'annotations',
    shortDescription: 'Export comments, reviews, and highlights to JSON or CSV.',
    description: 'Audit and extract all comments, sticky notes, authors, creation timestamps, and highlight coordinates into structured CSV or JSON summaries.',
    popular: false,
    icon: 'ListChecks',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/extract-annotations',
    metaTitle: 'Extract PDF Annotations - Export Comments to CSV & JSON | OpenPDF',
    metaDescription: 'Extract review comments, highlights, and annotations from PDF files into CSV spreadsheet or JSON format online.',
    howTo: [
      'Upload your annotated PDF file.',
      'Select your desired export format (JSON or CSV).',
      'Click Extract Annotations to download your report.'
    ],
    faqs: [
      { q: 'Does this capture author names and dates?', a: 'Yes, if author and modification dates were saved by the PDF viewer, they are exported in the report.' }
    ],
    relatedTools: ['remove-pdf-annotations', 'add-comments-pdf', 'view-pdf-metadata']
  },

  // ==========================================
  // --- CATEGORY L: LAYOUT & PRINTING (TOOLS 58-60, 62, 69-76)
  // ==========================================
  {
    id: 'add-header-footer',
    name: 'Add Header & Footer',
    category: 'layout',
    shortDescription: 'Add custom headers, footers, page numbering, and dates.',
    description: 'Insert elegant headers and footers with customizable left, center, or right alignment. Supports dynamic placeholders like {page}, {total}, and {date}.',
    popular: true,
    icon: 'PanelTop',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-header-footer',
    metaTitle: 'Add Header & Footer to PDF - Custom Text & Dates | OpenPDF',
    metaDescription: 'Add professional headers and footers to PDF documents online for free. Customize font, alignment, page numbers, and dates.',
    howTo: [
      'Upload your PDF document.',
      'Type your header and footer text (use {page}, {total}, and {date} for dynamic values).',
      'Configure font size, alignment, color, and margins.',
      'Click Add Header & Footer and download.'
    ],
    faqs: [
      { q: 'How do I display "Page 1 of 10"?', a: 'Simply enter "Page {page} of {total}" in the footer field.' }
    ],
    relatedTools: ['add-page-numbers', 'add-pdf-margins', 'add-watermark']
  },
  {
    id: 'add-pdf-background',
    name: 'Add PDF Background',
    category: 'layout',
    shortDescription: 'Add a solid background color or backdrop image behind content.',
    description: 'Enhance your PDF pages with solid pastel backgrounds, branded company stationery, or decorative watermark backdrops placed safely behind page content.',
    popular: false,
    icon: 'Palette',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-background',
    metaTitle: 'Add PDF Background - Solid Color or Image Backdrop | OpenPDF',
    metaDescription: 'Add solid background colors or background images behind PDF page content online for free.',
    howTo: [
      'Upload your PDF document.',
      'Select a background color or upload a background image.',
      'Adjust background opacity if needed.',
      'Click Add Background and download.'
    ],
    faqs: [
      { q: 'Will the background obscure my document text?', a: 'No, the background is inserted on the background layer underneath existing text and graphics.' }
    ],
    relatedTools: ['add-watermark', 'flatten-pdf', 'edit-pdf']
  },
  {
    id: 'flatten-pdf',
    name: 'Flatten PDF',
    category: 'layout',
    shortDescription: 'Bake interactive forms and annotations into non-editable content.',
    description: 'Convert fillable form fields, checkboxes, digital stamps, and annotations into permanent static page content. Prevents further tampering or accidental editing.',
    popular: true,
    icon: 'Minimize2',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/flatten-pdf',
    metaTitle: 'Flatten PDF - Make Forms & Annotations Permanent | OpenPDF',
    metaDescription: 'Flatten interactive PDF form fields and annotations into static vector content online for free. Prevent tampering.',
    howTo: [
      'Upload your PDF containing form fields or annotations.',
      'Select whether to flatten forms, annotations, or both.',
      'Click Flatten PDF and download your secured document.'
    ],
    faqs: [
      { q: 'Can flattened form fields be edited afterwards?', a: 'No, flattening converts form widgets into permanent graphic elements, locking values permanently.' }
    ],
    relatedTools: ['fill-pdf-form', 'remove-pdf-annotations', 'protect-pdf']
  },
  {
    id: 'add-attachments-pdf',
    name: 'Add Attachments to PDF',
    category: 'forms',
    shortDescription: 'Embed spreadsheets, files, and companion docs inside your PDF.',
    description: 'Attach external files (Excel spreadsheets, Word docs, code files, images) directly into your PDF document container as embedded attachments.',
    popular: false,
    icon: 'Paperclip',
    accept: '*/*',
    multiple: true,
    endpoint: '/api/add-attachments',
    metaTitle: 'Add Attachments to PDF - Embed Files in PDF Online | OpenPDF',
    metaDescription: 'Embed external files and companion documents inside PDF files online for free. Compatible with all standard PDF readers.',
    howTo: [
      'Upload your primary PDF document.',
      'Upload the files you wish to embed as attachments.',
      'Provide an optional attachment description.',
      'Click Add Attachments and download the updated PDF.'
    ],
    faqs: [
      { q: 'Where do attachments appear in PDF readers?', a: 'They appear in the paperclip / Attachments panel in Adobe Acrobat, PDF-XChange, and modern PDF viewers.' }
    ],
    relatedTools: ['extract-attachments', 'fill-pdf-form', 'merge-pdf']
  },
  {
    id: 'pdf-to-grayscale',
    name: 'PDF to Grayscale',
    category: 'layout',
    shortDescription: 'Convert color PDFs into clean grayscale for printing and archiving.',
    description: 'Transform vibrant color documents into crisp grayscale PDF pages. Reduces color toner costs and improves clarity for office and black-and-white printing.',
    popular: false,
    icon: 'SunMedium',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-grayscale',
    metaTitle: 'PDF to Grayscale - Convert Color PDF to Grayscale Online | OpenPDF',
    metaDescription: 'Convert color PDF documents to grayscale online for free. Save on printing toner and optimize archival documents.',
    howTo: [
      'Upload your color PDF.',
      'Choose whether to convert all pages or specific page numbers.',
      'Click Convert to Grayscale and download.'
    ],
    faqs: [
      { q: 'Will image resolution be preserved?', a: 'Yes, grayscale conversion preserves image sharpness and document layout while converting colors to gray tones.' }
    ],
    relatedTools: ['pdf-to-black-and-white', 'compress-pdf', 'n-up-pdf']
  },
  {
    id: 'pdf-to-black-and-white',
    name: 'PDF to Black & White',
    category: 'layout',
    shortDescription: 'Convert PDF pages into high-contrast 1-bit monochrome scans.',
    description: 'Convert gray and color documents into pure black-and-white monochrome pages with adjustable thresholding. Ideal for faxing, scanning cleanup, and laser printing.',
    popular: false,
    icon: 'Binary',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-black-white',
    metaTitle: 'PDF to Black & White - Convert to Monochrome PDF | OpenPDF',
    metaDescription: 'Convert PDF documents into high-contrast monochrome black-and-white online for free. Clean up scanned documents.',
    howTo: [
      'Upload your PDF document.',
      'Adjust the monochrome threshold slider to fine-tune contrast.',
      'Click Convert to Black & White and download.'
    ],
    faqs: [
      { q: 'What does the threshold slider do?', a: 'Values lighter than the threshold turn white, and darker values turn black. Use higher values for faint pencil scans.' }
    ],
    relatedTools: ['pdf-to-grayscale', 'compress-pdf', 'remove-pdf-margins']
  },
  {
    id: 'n-up-pdf',
    name: 'N-up PDF',
    category: 'layout',
    shortDescription: 'Place multiple PDF pages (2, 4, 6, 8, 9) onto a single sheet.',
    description: 'Print multiple slides or pages onto a single sheet of paper. Create 2-up handouts, 4-up overviews, or 9-up thumbnail sheets with custom margins and orientation.',
    popular: true,
    icon: 'Grid',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/n-up-pdf',
    metaTitle: 'N-up PDF - Print Multiple Pages per Sheet Online | OpenPDF',
    metaDescription: 'Impose multiple PDF pages onto single sheets (2-up, 4-up, 6-up, 8-up, 9-up) online for free. Save paper on handouts.',
    howTo: [
      'Upload your multi-page PDF document.',
      'Select pages per sheet (2, 4, 6, 8, or 9).',
      'Configure sheet orientation and spacing.',
      'Click Create N-up PDF and download.'
    ],
    faqs: [
      { q: 'Are pages scaled down proportionally?', a: 'Yes, original page aspect ratios are strictly preserved to prevent stretching.' }
    ],
    relatedTools: ['create-pdf-booklet', 'change-pdf-page-size', 'add-pdf-margins']
  },
  {
    id: 'create-pdf-booklet',
    name: 'Create PDF Booklet',
    category: 'layout',
    shortDescription: 'Impose pages for 2-up saddle-stitch booklet printing and folding.',
    description: 'Rearrange PDF pages into professional saddle-stitch booklet sequence. When printed double-sided and folded in half, pages read in perfect consecutive order.',
    popular: true,
    icon: 'BookOpen',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/create-booklet',
    metaTitle: 'Create PDF Booklet - Saddle-Stitch Book Imposition Online | OpenPDF',
    metaDescription: 'Impose and arrange PDF pages for duplex booklet printing and center folding online for free. Automatic 4-page group padding.',
    howTo: [
      'Upload your document.',
      'Choose paper size (A4 or Letter).',
      'Click Create Booklet and download your print-ready imposition PDF.',
      'Print double-sided (flip on short edge) and fold down the middle.'
    ],
    faqs: [
      { q: 'What happens if my document does not have a multiple of 4 pages?', a: 'OpenPDF automatically pads blank pages at the end so the booklet folds evenly.' }
    ],
    relatedTools: ['n-up-pdf', 'change-pdf-page-size', 'add-bleed-crop-marks']
  },
  {
    id: 'add-pdf-margins',
    name: 'Add PDF Margins',
    category: 'layout',
    shortDescription: 'Expand page boundaries and add white margins around content.',
    description: 'Add extra breathing room around your PDF content for hole punching, binding margins, or printer safety zones without cropping original text.',
    popular: false,
    icon: 'Maximize2',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-margins',
    metaTitle: 'Add PDF Margins - Increase Page Borders Online | OpenPDF',
    metaDescription: 'Increase PDF page margins online for free. Add binding margins and gutter space for printing and filing.',
    howTo: [
      'Upload your PDF document.',
      'Specify margin values for top, bottom, left, and right (in points or mm).',
      'Click Add Margins and download the expanded PDF.'
    ],
    faqs: [
      { q: 'Does adding margins shrink my text?', a: 'Adding margins expands the canvas dimensions around your content, leaving your text at 100% scale.' }
    ],
    relatedTools: ['remove-pdf-margins', 'change-pdf-page-size', 'crop-pdf']
  },
  {
    id: 'remove-pdf-margins',
    name: 'Remove PDF Margins',
    category: 'layout',
    shortDescription: 'Trim excess whitespace and borders around PDF page content.',
    description: 'Automatically detect and crop empty whitespace borders around document content, or manually configure custom trim distances to optimize screen reading.',
    popular: false,
    icon: 'Crop',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/remove-margins',
    metaTitle: 'Remove PDF Margins - Crop Whitespace Borders Online | OpenPDF',
    metaDescription: 'Remove excess whitespace around PDF pages online for free. Auto-detect content boundaries for e-readers and mobile devices.',
    howTo: [
      'Upload your PDF document.',
      'Select Auto-detect to crop whitespace automatically, or enter manual crop offsets.',
      'Click Remove Margins and download.'
    ],
    faqs: [
      { q: 'Will auto-detect crop any actual text or diagrams?', a: 'No, auto-detect adds a safety margin padding around the outer bounding box of all text, images, and paths.' }
    ],
    relatedTools: ['add-pdf-margins', 'crop-pdf', 'change-pdf-page-size']
  },
  {
    id: 'change-pdf-page-size',
    name: 'Change PDF Page Size',
    category: 'layout',
    shortDescription: 'Resize pages to standard A4, Letter, Legal, A3, or custom sizes.',
    description: 'Standardize document page sizes. Convert Letter to A4, A4 to A3, or scale to custom dimensions with automatic aspect-ratio preservation and centering.',
    popular: false,
    icon: 'Scaling',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/change-page-size',
    metaTitle: 'Change PDF Page Size - Resize to A4, Letter, A3 Online | OpenPDF',
    metaDescription: 'Resize PDF pages to standard paper formats (A4, Letter, Legal, A3, Tabloid) online for free. Scale content proportionally.',
    howTo: [
      'Upload your PDF document.',
      'Select target page size (A4, Letter, Legal, A3, Tabloid, or Custom).',
      'Choose Portrait or Landscape orientation.',
      'Click Change Page Size and download.'
    ],
    faqs: [
      { q: 'Will the content be clipped or distorted?', a: 'No, content is scaled proportionally and centered on the new sheet.' }
    ],
    relatedTools: ['add-pdf-margins', 'n-up-pdf', 'add-bleed-crop-marks']
  },
  {
    id: 'add-bleed-crop-marks',
    name: 'Add Bleed & Crop Marks',
    category: 'layout',
    shortDescription: 'Add pre-press bleed areas and corner trim marks for printing.',
    description: 'Prepare documents for commercial printing. Adds standardized 3mm bleed margins and draws vector corner crop marks indicating exact cutting positions.',
    popular: false,
    icon: 'Printer',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-bleed-crop-marks',
    metaTitle: 'Add Bleed & Crop Marks to PDF - Pre-Press Print Ready | OpenPDF',
    metaDescription: 'Add bleed areas and corner trim marks to PDF files online for commercial printing presses and guillotine cutting.',
    howTo: [
      'Upload your PDF artwork or document.',
      'Set your desired bleed size (default 9pt / ~3.175mm) and margin.',
      'Click Add Bleed & Crop Marks and download your print-ready PDF.'
    ],
    faqs: [
      { q: 'Where are crop marks placed?', a: 'Crop marks are drawn outside the trim boundary at all four corners with a clean offset gap.' }
    ],
    relatedTools: ['change-pdf-page-size', 'create-pdf-booklet', 'add-pdf-margins']
  },

  // ==========================================
  // --- CATEGORY M: ACCESSIBILITY & FORMATS (TOOLS 64-68, 77-80)
  // ==========================================
  {
    id: 'pdf-accessibility-checker',
    name: 'Accessibility Checker',
    category: 'accessibility',
    shortDescription: 'Audit PDF for accessibility issues, tagging, and alt text.',
    description: 'Analyze documents against essential digital accessibility standards. Checks for document title, language tags, structure tags (/MarkInfo), image descriptions, and headings.',
    popular: true,
    icon: 'CheckCircle2',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/accessibility-check',
    metaTitle: 'PDF Accessibility Checker - Audit WCAG & PDF/UA Markers | OpenPDF',
    metaDescription: 'Check PDF documents for accessibility compliance online for free. Inspect document language, title, structure tags, and alt text.',
    howTo: [
      'Upload your PDF document.',
      'Click Check Accessibility to run the automated audit.',
      'Review your accessibility score and detailed issue report.'
    ],
    faqs: [
      { q: 'Does this guarantee 100% WCAG/PDF-UA compliance?', a: 'No automated tool can verify complete compliance; semantic heading correctness and image description quality require human review.' }
    ],
    relatedTools: ['add-accessibility-tags', 'view-pdf-metadata', 'inspect-pdf-fonts']
  },
  {
    id: 'add-accessibility-tags',
    name: 'Add Accessibility Tags',
    category: 'accessibility',
    shortDescription: 'Add structural tags, document language, and accessible title.',
    description: 'Make documents friendlier to screen readers and assistive devices. Declares document language (/Lang), tags catalog as marked, and ensures accessible title preferences.',
    popular: false,
    icon: 'Tag',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/add-accessibility-tags',
    metaTitle: 'Add Accessibility Tags to PDF - Set Language & MarkInfo | OpenPDF',
    metaDescription: 'Add structural tags and configure document language in PDF files online for free. Assist screen reader compatibility.',
    howTo: [
      'Upload your PDF file.',
      'Enter the document title and select the primary language (e.g. en-US).',
      'Click Add Accessibility Tags and download your updated PDF.'
    ],
    faqs: [
      { q: 'Does this modify page visual layout?', a: 'No, visual appearance and page graphics are completely preserved while accessibility metadata is added.' }
    ],
    relatedTools: ['pdf-accessibility-checker', 'edit-pdf-metadata', 'pdf-to-html']
  },
  {
    id: 'pdf-to-html',
    name: 'PDF to HTML',
    category: 'accessibility',
    shortDescription: 'Convert PDF pages into responsive HTML web pages with CSS.',
    description: 'Convert PDF documents into clean, modern HTML with CSS styling and font formatting. Enables responsive viewing and publishing on web portals.',
    popular: false,
    icon: 'Code',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-html',
    metaTitle: 'PDF to HTML - Convert PDF to HTML Web Pages Online | OpenPDF',
    metaDescription: 'Convert PDF files into HTML documents online for free. Preserves text formatting, images, and page structure.',
    howTo: [
      'Upload your PDF document.',
      'Choose page range if desired.',
      'Click Convert to HTML and download your HTML file.'
    ],
    faqs: [
      { q: 'Can the resulting HTML be opened in any web browser?', a: 'Yes, the output is standard HTML5 with clean embedded CSS.' }
    ],
    relatedTools: ['pdf-to-markdown', 'pdf-to-xml', 'pdf-to-epub']
  },
  {
    id: 'pdf-to-markdown',
    name: 'PDF to Markdown',
    category: 'accessibility',
    shortDescription: 'Convert PDF documents into clean Markdown (.md) text.',
    description: 'Extract headings, lists, tables, and paragraphs from your PDF into clean Markdown syntax. Perfect for documentation, note-taking apps, and LLM processing.',
    popular: true,
    icon: 'FileCode',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-markdown',
    metaTitle: 'PDF to Markdown - Convert PDF to Markdown (.md) Online | OpenPDF',
    metaDescription: 'Convert PDF documents into clean Markdown (.md) online for free. Retains headings, bullet lists, and tables.',
    howTo: [
      'Upload your PDF file.',
      'Click Convert to Markdown.',
      'Download your .md file or copy the Markdown text.'
    ],
    faqs: [
      { q: 'Are tables and headings preserved?', a: 'Yes, OpenPDF uses advanced layout analysis to detect headings (#, ##) and markdown tables.' }
    ],
    relatedTools: ['pdf-to-html', 'pdf-to-xml', 'pdf-to-text']
  },
  {
    id: 'pdf-to-rtf',
    name: 'PDF to RTF',
    category: 'accessibility',
    shortDescription: 'Convert PDF documents into Rich Text Format for word processors.',
    description: 'Export PDF documents into standard Rich Text Format (.rtf). Compatible with Microsoft Word, LibreOffice Writer, WordPad, and Apple Pages.',
    popular: false,
    icon: 'FileText',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-rtf',
    metaTitle: 'PDF to RTF - Convert PDF to Rich Text Format Online | OpenPDF',
    metaDescription: 'Convert PDF to RTF (Rich Text Format) online for free. Open and edit document paragraphs in any word processor.',
    howTo: [
      'Upload your PDF file.',
      'Click Convert to RTF.',
      'Download your .rtf file instantly.'
    ],
    faqs: [
      { q: 'Can I edit the RTF in Microsoft Word?', a: 'Yes, RTF is natively supported by Microsoft Word, WordPad, and all word processors.' }
    ],
    relatedTools: ['pdf-to-word', 'pdf-to-markdown', 'pdf-to-text']
  },
  {
    id: 'pdf-to-svg',
    name: 'PDF to SVG',
    category: 'accessibility',
    shortDescription: 'Convert PDF pages into scalable vector graphics (SVG).',
    description: 'Convert PDF pages into high-precision SVG vector images. Retains razor-sharp vector paths, fonts, and illustrations for web design and editing in Illustrator/Figma.',
    popular: false,
    icon: 'Image',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-svg',
    metaTitle: 'PDF to SVG - Convert PDF to Scalable Vector Graphics | OpenPDF',
    metaDescription: 'Convert PDF pages to scalable vector SVG files online for free. Keep vector resolution sharp at any scale.',
    howTo: [
      'Upload your PDF document.',
      'Click Convert to SVG.',
      'Download your single SVG or a ZIP of all pages.'
    ],
    faqs: [
      { q: 'Can I edit the SVG in Figma or Inkscape?', a: 'Yes, the output consists of standard SVG paths and text nodes ready for vector editors.' }
    ],
    relatedTools: ['pdf-to-png', 'pdf-to-jpg', 'pdf-to-bmp']
  },
  {
    id: 'pdf-to-bmp',
    name: 'PDF to BMP',
    category: 'accessibility',
    shortDescription: 'Convert PDF pages into uncompressed bitmap images (BMP).',
    description: 'Convert PDF pages into standard Windows bitmap (.bmp) images with customizable DPI resolution (72, 150, 300) in RGB or Grayscale.',
    popular: false,
    icon: 'FileImage',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-bmp',
    metaTitle: 'PDF to BMP - Convert PDF to Bitmap Images Online | OpenPDF',
    metaDescription: 'Convert PDF pages to BMP bitmap images online for free. Choose resolution up to 300 DPI.',
    howTo: [
      'Upload your PDF document.',
      'Select image resolution (DPI) and color mode.',
      'Click Convert to BMP and download.'
    ],
    faqs: [
      { q: 'Are multi-page documents supported?', a: 'Yes, multi-page PDFs are converted page-by-page and bundled into a convenient ZIP archive.' }
    ],
    relatedTools: ['pdf-to-tiff', 'pdf-to-png', 'pdf-to-jpg']
  },
  {
    id: 'pdf-to-xml',
    name: 'PDF to XML',
    category: 'accessibility',
    shortDescription: 'Extract text, fonts, coordinates, and structure into XML.',
    description: 'Extract document structure into well-formed hierarchical XML. Includes precise page dimensions, text bounding boxes, font attributes, colors, and spans.',
    popular: false,
    icon: 'Braces',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-xml',
    metaTitle: 'PDF to XML - Extract Structured PDF Data into XML | OpenPDF',
    metaDescription: 'Convert PDF documents into structured XML online for free. Extract bounding boxes, fonts, text blocks, and coordinates.',
    howTo: [
      'Upload your PDF document.',
      'Click Convert to XML.',
      'Download your structured XML file.'
    ],
    faqs: [
      { q: 'Is the XML well-formed and valid?', a: 'Yes, the generated XML includes XML declaration, encoding, and properly nested element tags.' }
    ],
    relatedTools: ['pdf-to-markdown', 'pdf-to-html', 'extract-form-data']
  },
  {
    id: 'pdf-to-epub',
    name: 'PDF to EPUB',
    category: 'accessibility',
    shortDescription: 'Convert PDF documents into reflowable EPUB 3 eBooks.',
    description: 'Transform PDF documents into standardized EPUB eBooks compatible with Apple Books, Kindle, Kobo, and e-readers. Automatically builds chapters and Table of Contents.',
    popular: true,
    icon: 'Book',
    accept: '.pdf,application/pdf',
    multiple: false,
    endpoint: '/api/pdf-to-epub',
    metaTitle: 'PDF to EPUB - Convert PDF to eBook Online for Free | OpenPDF',
    metaDescription: 'Convert PDF files into standard EPUB eBooks online for free. Read easily on mobile, Kindle, and e-reader devices.',
    howTo: [
      'Upload your PDF document.',
      'Enter the book title and author name.',
      'Click Convert to EPUB and download your .epub file.'
    ],
    faqs: [
      { q: 'Will the EPUB work on Apple Books and e-readers?', a: 'Yes, the output conforms to standard EPUB 3.0 packaging with manifest, spine, and navigation structure.' }
    ],
    relatedTools: ['pdf-to-html', 'pdf-to-markdown', 'extract-pdf-text']
  }
];

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.id === slug);
}

export function getToolsByCategory(category: ToolCategory): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getPopularTools(): ToolDefinition[] {
  return TOOLS.filter((t) => t.popular);
}

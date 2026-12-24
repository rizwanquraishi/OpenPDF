'use client';

import React from 'react';
import { ToolDefinition } from '@/types/tool';
import { Sliders } from 'lucide-react';

export interface ToolOptionValues {
  // Tools 01-30
  splitMode?: string;
  splitRanges?: string;
  splitEveryN?: number;
  extractPages?: string;
  deletePages?: string;
  rotateAngle?: number;
  rotatePages?: string;
  reorderPages?: string;
  compressMode?: string;
  removeMetadata?: boolean;
  emailTargetMb?: number;
  excelFormat?: string;
  imageDpi?: number;
  imageOrientation?: string;
  imageMargin?: number;
  pageNumberPosition?: string;
  pageNumberStart?: number;
  pageNumberFormat?: string;
  pageNumberExcludeCover?: boolean;
  watermarkText?: string;
  watermarkOpacity?: number;
  watermarkRotation?: number;
  addTextContent?: string;
  addTextPage?: number;
  addTextX?: number;
  addTextY?: number;
  addTextSize?: number;
  cropTop?: number;
  cropBottom?: number;
  cropLeft?: number;
  cropRight?: number;
  protectPassword?: string;
  protectPasswordConfirm?: string;
  protectAllowPrint?: boolean;
  protectAllowCopy?: boolean;
  unlockPassword?: string;

  // Tools 31-50 (New Advanced Tools)
  ocrLanguage?: string;
  tableExportFormat?: string;
  metaTitle?: string;
  metaAuthor?: string;
  metaSubject?: string;
  metaKeywords?: string;
  bookmarkTitle?: string;
  bookmarkPage?: number;
  splitBookmarkLevel?: number;
  formFieldValues?: string;
  formFlatten?: boolean;
  fillableFieldName?: string;
  fillableFieldType?: string;
  formDataFormat?: string;
  linkCheckVerifyOnline?: boolean;
  tiffDpi?: number;
  tiffGrayscale?: boolean;
  pageLabelStyle?: string;
  pageLabelPrefix?: string;
  pageLabelStartPage?: number;
  pageLabelFirstNum?: number;

  // Tools 51-80 (Version 3.0 Tools)
  signType?: string;
  signText?: string;
  signatureData?: string;
  signPage?: string;
  signX?: number;
  signY?: number;
  signWidth?: number;
  signHeight?: number;

  redactSearchText?: string;
  redactFillColor?: string;
  redactPages?: string;

  highlightSearchText?: string;
  highlightColor?: string;
  highlightOpacity?: number;

  underlineSearchText?: string;
  underlineColor?: string;

  strikethroughSearchText?: string;
  strikethroughColor?: string;

  commentText?: string;
  commentAuthor?: string;
  commentPage?: number;
  commentX?: number;
  commentY?: number;

  drawingColor?: string;
  drawingWidth?: number;

  headerText?: string;
  footerText?: string;
  headerAlign?: string;
  footerAlign?: string;
  headerFontSize?: number;
  headerColor?: string;

  bgColor?: string;
  bgOpacity?: number;

  flattenForms?: boolean;
  flattenAnnotations?: boolean;

  removeAnnotType?: string;
  attachmentDescription?: string;
  extractAnnotFormat?: string;

  conversionPages?: string;

  bmpDpi?: number;
  bmpColorspace?: string;

  grayscaleDpi?: number;
  bwThreshold?: number;

  nupPagesPerSheet?: number;
  nupOrientation?: string;
  nupMargin?: number;
  nupSpacing?: number;

  bookletPageSize?: string;

  marginSize?: number;
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginRight?: number;

  cropMarginMode?: string;

  targetPageSize?: string;
  pageSizeOrientation?: string;

  bleedPt?: number;
  cropMarginPt?: number;

  accessTitle?: string;
  accessLanguage?: string;

  epubTitle?: string;
  epubAuthor?: string;
}

interface ToolOptionsProps {
  tool: ToolDefinition;
  options: ToolOptionValues;
  onChange: (updated: Partial<ToolOptionValues>) => void;
}

export const ToolOptions: React.FC<ToolOptionsProps> = ({ tool, options, onChange }) => {
  return (
    <div className="bg-gray-50/80 rounded-2xl p-5 border border-gray-200/80 space-y-4">
      <div className="flex items-center gap-2 pb-3 border-b border-gray-200 text-gray-800 font-semibold text-sm">
        <Sliders className="w-4 h-4 text-brand-500" />
        <span>Tool Settings & Options</span>
      </div>

      {/* 01. Merge PDF */}
      {tool.id === 'merge-pdf' && (
        <p className="text-xs text-gray-500">
          PDF documents will be combined in the exact order shown above. Use the arrows to reorder before merging.
        </p>
      )}

      {/* 02. Split PDF */}
      {tool.id === 'split-pdf' && (
        <div className="space-y-3">
          <label className="text-xs font-semibold text-gray-700">Split Method</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: 'all', label: 'Extract Every Page' },
              { id: 'ranges', label: 'Custom Ranges' },
              { id: 'every_n', label: 'Every N Pages' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onChange({ splitMode: m.id })}
                className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all ${
                  (options.splitMode || 'all') === m.id
                    ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {options.splitMode === 'ranges' && (
            <div className="pt-2">
              <label className="text-xs font-medium text-gray-600 block mb-1">
                Page Ranges (comma separated, e.g. 1-3, 4-5)
              </label>
              <input
                type="text"
                placeholder="1-2, 3-5"
                value={options.splitRanges || ''}
                onChange={(e) => onChange({ splitRanges: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>
          )}

          {options.splitMode === 'every_n' && (
            <div className="pt-2">
              <label className="text-xs font-medium text-gray-600 block mb-1">
                Split Every N Pages
              </label>
              <input
                type="number"
                min={1}
                value={options.splitEveryN || 1}
                onChange={(e) => onChange({ splitEveryN: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
            </div>
          )}
        </div>
      )}

      {/* 04. Extract Pages */}
      {tool.id === 'extract-pdf-pages' && (
        <div>
          <label className="text-xs font-medium text-gray-700 block mb-1">
            Pages to Extract (e.g. 1, 3, 5-8)
          </label>
          <input
            type="text"
            placeholder="1, 3, 5"
            value={options.extractPages || ''}
            onChange={(e) => onChange({ extractPages: e.target.value })}
            className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
        </div>
      )}

      {/* 05. Delete Pages */}
      {tool.id === 'delete-pdf-pages' && (
        <div>
          <label className="text-xs font-medium text-gray-700 block mb-1">
            Pages to Delete (e.g. 2, 4)
          </label>
          <input
            type="text"
            placeholder="2, 4"
            value={options.deletePages || ''}
            onChange={(e) => onChange({ deletePages: e.target.value })}
            className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
        </div>
      )}

      {/* 06. Rotate PDF */}
      {tool.id === 'rotate-pdf' && (
        <div className="space-y-3">
          <label className="text-xs font-semibold text-gray-700">Rotation Angle</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { angle: 90, label: '90° Clockwise' },
              { angle: 180, label: '180° Upside Down' },
              { angle: 270, label: '90° Counter-CW' },
            ].map((r) => (
              <button
                key={r.angle}
                type="button"
                onClick={() => onChange({ rotateAngle: r.angle })}
                className={`py-2 px-3 text-xs font-medium rounded-xl border text-center transition-all ${
                  (options.rotateAngle || 90) === r.angle
                    ? 'border-brand-500 bg-brand-50 text-brand-700 font-semibold'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 07. Reorder Pages */}
      {tool.id === 'reorder-pdf-pages' && (
        <div>
          <label className="text-xs font-medium text-gray-700 block mb-1">
            New Page Sequence (e.g. 3, 1, 2)
          </label>
          <input
            type="text"
            placeholder="3, 1, 2"
            value={options.reorderPages || ''}
            onChange={(e) => onChange({ reorderPages: e.target.value })}
            className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
          />
        </div>
      )}

      {/* 09. Compress PDF */}
      {tool.id === 'compress-pdf' && (
        <div className="space-y-3">
          <label className="text-xs font-semibold text-gray-700">Compression Mode</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'low', name: 'Low Compression', desc: 'High quality, less size reduction' },
              { id: 'recommended', name: 'Recommended', desc: 'Great quality, good compression' },
              { id: 'extreme', name: 'Extreme', desc: 'Maximum compression, lower quality' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onChange({ compressMode: m.id })}
                className={`p-3 text-left rounded-xl border transition-all ${
                  (options.compressMode || 'recommended') === m.id
                    ? 'border-brand-500 bg-brand-50/60 ring-2 ring-brand-500/20'
                    : 'border-gray-200 bg-white hover:bg-gray-100'
                }`}
              >
                <p className="text-xs font-bold text-gray-800">{m.name}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{m.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 11. Compress PDF for Email */}
      {tool.id === 'compress-pdf-for-email' && (
        <div className="space-y-3">
          <label className="text-xs font-semibold text-gray-700">Target Maximum Size</label>
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 5, 10].map((mb) => (
              <button
                key={mb}
                type="button"
                onClick={() => onChange({ emailTargetMb: mb })}
                className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all ${
                  (options.emailTargetMb || 2) === mb
                    ? 'border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/20'
                    : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {mb} MB
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 14. PDF to Excel */}
      {tool.id === 'pdf-to-excel' && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700">Export Format</label>
          <div className="flex gap-3">
            {[
              { id: 'xlsx', label: 'Excel Workbook (.xlsx)' },
              { id: 'csv', label: 'CSV File (.csv)' },
            ].map((f) => (
              <label key={f.id} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="excelFormat"
                  value={f.id}
                  checked={(options.excelFormat || 'xlsx') === f.id}
                  onChange={() => onChange({ excelFormat: f.id })}
                  className="text-brand-500 focus:ring-brand-500"
                />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 16 & 17. PDF to JPG/PNG */}
      {(tool.id === 'pdf-to-jpg' || tool.id === 'pdf-to-png') && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700">Image Resolution</label>
          <div className="flex gap-3">
            {[
              { dpi: 150, label: 'Standard (150 DPI)' },
              { dpi: 300, label: 'High Resolution (300 DPI)' },
            ].map((d) => (
              <label key={d.dpi} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="dpi"
                  value={d.dpi}
                  checked={(options.imageDpi || 150) === d.dpi}
                  onChange={() => onChange({ imageDpi: d.dpi })}
                  className="text-brand-500 focus:ring-brand-500"
                />
                <span>{d.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 19 & 20. JPG/PNG to PDF */}
      {(tool.id === 'jpg-to-pdf' || tool.id === 'png-to-pdf') && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Orientation</label>
            <select
              value={options.imageOrientation || 'auto'}
              onChange={(e) => onChange({ imageOrientation: e.target.value })}
              className="w-full text-xs p-2 rounded-xl border border-gray-300 bg-white"
            >
              <option value="auto">Auto (Match Image)</option>
              <option value="portrait">Portrait</option>
              <option value="landscape">Landscape</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Margin</label>
            <select
              value={options.imageMargin || 0}
              onChange={(e) => onChange({ imageMargin: parseInt(e.target.value) })}
              className="w-full text-xs p-2 rounded-xl border border-gray-300 bg-white"
            >
              <option value={0}>No Margin</option>
              <option value={20}>Small Margin (20pt)</option>
              <option value={40}>Big Margin (40pt)</option>
            </select>
          </div>
        </div>
      )}

      {/* 24. Add Page Numbers */}
      {tool.id === 'add-page-numbers' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Position</label>
              <select
                value={options.pageNumberPosition || 'bottom-center'}
                onChange={(e) => onChange({ pageNumberPosition: e.target.value })}
                className="w-full text-xs p-2 rounded-xl border border-gray-300 bg-white"
              >
                <option value="bottom-center">Bottom Center</option>
                <option value="bottom-right">Bottom Right</option>
                <option value="bottom-left">Bottom Left</option>
                <option value="top-center">Top Center</option>
                <option value="top-right">Top Right</option>
                <option value="top-left">Top Left</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Starting Number</label>
              <input
                type="number"
                min={1}
                value={options.pageNumberStart || 1}
                onChange={(e) => onChange({ pageNumberStart: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="excludeCover"
              checked={options.pageNumberExcludeCover || false}
              onChange={(e) => onChange({ pageNumberExcludeCover: e.target.checked })}
              className="rounded text-brand-500 focus:ring-brand-500"
            />
            <label htmlFor="excludeCover" className="text-xs text-gray-700 cursor-pointer">
              Exclude Cover Page (Do not number first page)
            </label>
          </div>
        </div>
      )}

      {/* 25. Add Watermark */}
      {tool.id === 'add-watermark' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Watermark Text</label>
            <input
              type="text"
              placeholder="CONFIDENTIAL"
              value={options.watermarkText || ''}
              onChange={(e) => onChange({ watermarkText: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">
                Opacity ({Math.round((options.watermarkOpacity ?? 0.3) * 100)}%)
              </label>
              <input
                type="range"
                min="0.1"
                max="0.9"
                step="0.05"
                value={options.watermarkOpacity ?? 0.3}
                onChange={(e) => onChange({ watermarkOpacity: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Rotation</label>
              <select
                value={options.watermarkRotation ?? 45}
                onChange={(e) => onChange({ watermarkRotation: parseInt(e.target.value) })}
                className="w-full text-xs p-2 rounded-xl border border-gray-300 bg-white"
              >
                <option value={45}>45° Diagonal</option>
                <option value={0}>0° Horizontal</option>
                <option value={90}>90° Vertical</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 26. Add Text */}
      {tool.id === 'add-text-to-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Text to Insert</label>
            <input
              type="text"
              placeholder="Approved & Verified"
              value={options.addTextContent || ''}
              onChange={(e) => onChange({ addTextContent: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-[11px] text-gray-600 block mb-0.5">Page #</label>
              <input
                type="number"
                min={1}
                value={options.addTextPage || 1}
                onChange={(e) => onChange({ addTextPage: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2 rounded-lg border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-600 block mb-0.5">X Position</label>
              <input
                type="number"
                value={options.addTextX ?? 72}
                onChange={(e) => onChange({ addTextX: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2 rounded-lg border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-gray-600 block mb-0.5">Y Position</label>
              <input
                type="number"
                value={options.addTextY ?? 72}
                onChange={(e) => onChange({ addTextY: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2 rounded-lg border border-gray-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* 28. Crop PDF */}
      {tool.id === 'crop-pdf' && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700 block">Margins to Trim (pt)</label>
          <div className="grid grid-cols-4 gap-2">
            {['Top', 'Bottom', 'Left', 'Right'].map((side) => {
              const key = `crop${side}` as keyof ToolOptionValues;
              return (
                <div key={side}>
                  <label className="text-[10px] text-gray-500 block mb-0.5">{side}</label>
                  <input
                    type="number"
                    min={0}
                    value={(options[key] as number) || 0}
                    onChange={(e) => onChange({ [key]: parseFloat(e.target.value) || 0 })}
                    className="w-full text-xs p-2 rounded-lg border border-gray-300 bg-white text-center"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 29. Protect PDF */}
      {tool.id === 'protect-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Set Password</label>
            <input
              type="password"
              placeholder="Enter strong password"
              value={options.protectPassword || ''}
              onChange={(e) => onChange({ protectPassword: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={options.protectPasswordConfirm || ''}
              onChange={(e) => onChange({ protectPasswordConfirm: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div className="pt-1 space-y-1.5">
            <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={options.protectAllowPrint ?? true}
                onChange={(e) => onChange({ protectAllowPrint: e.target.checked })}
                className="rounded text-brand-500"
              />
              <span>Allow Printing</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={options.protectAllowCopy ?? true}
                onChange={(e) => onChange({ protectAllowCopy: e.target.checked })}
                className="rounded text-brand-500"
              />
              <span>Allow Text & Graphic Copying</span>
            </label>
          </div>
        </div>
      )}

      {/* 30. Unlock PDF */}
      {tool.id === 'unlock-pdf' && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700 block">Existing Document Password</label>
          <input
            type="password"
            placeholder="Enter password to unlock"
            value={options.unlockPassword || ''}
            onChange={(e) => onChange({ unlockPassword: e.target.value })}
            className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
          />
        </div>
      )}

      {/* ================================================= */}
      {/* --- TOOLS 31-50 (VERSION 2.0 ADVANCED TOOLS) --- */}
      {/* ================================================= */}

      {/* 31 & 32. OCR PDF & Searchable PDF */}
      {(tool.id === 'ocr-pdf' || tool.id === 'searchable-pdf') && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700 block">OCR Recognition Language</label>
          <select
            value={options.ocrLanguage || 'eng'}
            onChange={(e) => onChange({ ocrLanguage: e.target.value })}
            className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
          >
            <option value="eng">English (eng)</option>
            <option value="hin">Hindi (hin)</option>
          </select>
          <p className="text-[11px] text-gray-400">
            Select the primary language of the text contained in your scanned document.
          </p>
        </div>
      )}

      {/* 34. Extract Tables from PDF */}
      {tool.id === 'extract-tables-pdf' && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700 block">Export Format</label>
          <div className="flex gap-4">
            {[
              { id: 'xlsx', label: 'Excel Workbook (.xlsx)' },
              { id: 'csv', label: 'CSV Spreadsheets (.csv)' },
            ].map((f) => (
              <label key={f.id} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="tableExportFormat"
                  value={f.id}
                  checked={(options.tableExportFormat || 'xlsx') === f.id}
                  onChange={() => onChange({ tableExportFormat: f.id })}
                  className="text-brand-500 focus:ring-brand-500"
                />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 38. Edit PDF Metadata */}
      {tool.id === 'edit-pdf-metadata' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Title</label>
              <input
                type="text"
                placeholder="Document Title"
                value={options.metaTitle || ''}
                onChange={(e) => onChange({ metaTitle: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Author</label>
              <input
                type="text"
                placeholder="Author Name"
                value={options.metaAuthor || ''}
                onChange={(e) => onChange({ metaAuthor: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Subject</label>
              <input
                type="text"
                placeholder="Subject / Summary"
                value={options.metaSubject || ''}
                onChange={(e) => onChange({ metaSubject: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Keywords</label>
              <input
                type="text"
                placeholder="pdf, report, 2026"
                value={options.metaKeywords || ''}
                onChange={(e) => onChange({ metaKeywords: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* 39. Add Bookmarks */}
      {tool.id === 'add-pdf-bookmarks' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Bookmark Title</label>
              <input
                type="text"
                placeholder="Chapter 1: Overview"
                value={options.bookmarkTitle || ''}
                onChange={(e) => onChange({ bookmarkTitle: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Destination Page #</label>
              <input
                type="number"
                min={1}
                value={options.bookmarkPage || 1}
                onChange={(e) => onChange({ bookmarkPage: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* 41. Split by Bookmarks */}
      {tool.id === 'split-pdf-bookmarks' && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700 block">Bookmark Level</label>
          <select
            value={options.splitBookmarkLevel || 1}
            onChange={(e) => onChange({ splitBookmarkLevel: parseInt(e.target.value) || 1 })}
            className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
          >
            <option value={1}>Level 1 (Top Chapters / Sections)</option>
            <option value={2}>Level 2 (Subsections)</option>
          </select>
        </div>
      )}

      {/* 42. Fill PDF Forms */}
      {tool.id === 'fill-pdf-forms' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Field Values (JSON or Key-Value format)
            </label>
            <textarea
              rows={3}
              placeholder='{"full_name": "Jane Doe", "email": "jane@example.com"}'
              value={options.formFieldValues || ''}
              onChange={(e) => onChange({ formFieldValues: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white font-mono"
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={options.formFlatten || false}
              onChange={(e) => onChange({ formFlatten: e.target.checked })}
              className="rounded text-brand-500"
            />
            <span>Flatten form (Make fields permanent and read-only)</span>
          </label>
        </div>
      )}

      {/* 43. Create Fillable PDF */}
      {tool.id === 'create-fillable-pdf' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Field Name</label>
              <input
                type="text"
                placeholder="customer_signature"
                value={options.fillableFieldName || ''}
                onChange={(e) => onChange({ fillableFieldName: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Field Type</label>
              <select
                value={options.fillableFieldType || 'text'}
                onChange={(e) => onChange({ fillableFieldType: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="text">Text Box</option>
                <option value="checkbox">Checkbox</option>
                <option value="dropdown">Dropdown Selection</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 44. Extract Form Data */}
      {tool.id === 'extract-pdf-form-data' && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-700 block">Export Data Format</label>
          <div className="flex gap-4">
            {[
              { id: 'json', label: 'Structured JSON' },
              { id: 'csv', label: 'CSV Spreadsheet' },
            ].map((f) => (
              <label key={f.id} className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
                <input
                  type="radio"
                  name="formDataFormat"
                  value={f.id}
                  checked={(options.formDataFormat || 'json') === f.id}
                  onChange={() => onChange({ formDataFormat: f.id })}
                  className="text-brand-500"
                />
                <span>{f.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* 48. Link Checker */}
      {tool.id === 'pdf-link-checker' && (
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={options.linkCheckVerifyOnline || false}
              onChange={(e) => onChange({ linkCheckVerifyOnline: e.target.checked })}
              className="rounded text-brand-500"
            />
            <span>Verify HTTP status for external URLs (SSRF protected)</span>
          </label>
        </div>
      )}

      {/* 49. PDF to TIFF */}
      {tool.id === 'pdf-to-tiff' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">TIFF Resolution</label>
              <select
                value={options.tiffDpi || 150}
                onChange={(e) => onChange({ tiffDpi: parseInt(e.target.value) || 150 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value={150}>Standard (150 DPI)</option>
                <option value={300}>High Resolution (300 DPI)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Color Mode</label>
              <select
                value={options.tiffGrayscale ? 'gray' : 'color'}
                onChange={(e) => onChange({ tiffGrayscale: e.target.value === 'gray' })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="color">Full Color (RGB)</option>
                <option value="gray">Grayscale (8-bit)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 50. PDF Page Labels */}
      {tool.id === 'pdf-page-labels' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Numbering Style</label>
              <select
                value={options.pageLabelStyle || 'D'}
                onChange={(e) => onChange({ pageLabelStyle: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="D">Decimal (1, 2, 3)</option>
                <option value="r">Lowercase Roman (i, ii, iii)</option>
                <option value="R">Uppercase Roman (I, II, III)</option>
                <option value="a">Lowercase Letters (a, b, c)</option>
                <option value="A">Uppercase Letters (A, B, C)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Prefix (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Chapter- or Appendix-"
                value={options.pageLabelPrefix || ''}
                onChange={(e) => onChange({ pageLabelPrefix: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Start on Page #</label>
              <input
                type="number"
                min={1}
                value={options.pageLabelStartPage || 1}
                onChange={(e) => onChange({ pageLabelStartPage: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">First Number</label>
              <input
                type="number"
                min={1}
                value={options.pageLabelFirstNum || 1}
                onChange={(e) => onChange({ pageLabelFirstNum: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* 51. Sign PDF */}
      {tool.id === 'sign-pdf' && (
        <div className="space-y-3">
          <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
            {(['type', 'draw', 'upload'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ signType: t })}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                  (options.signType || 'type') === t ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t} Signature
              </button>
            ))}
          </div>

          {(options.signType || 'type') === 'type' && (
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Your Full Name</label>
              <input
                type="text"
                placeholder="e.g. Johnathan Doe"
                value={options.signText || ''}
                onChange={(e) => onChange({ signText: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white font-serif italic text-base"
              />
            </div>
          )}

          {options.signType === 'draw' && (
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Draw with Mouse / Touch</label>
              <div className="p-3 bg-gray-50 border border-dashed border-gray-300 rounded-xl text-center">
                <canvas
                  id="signCanvas"
                  width={280}
                  height={100}
                  className="bg-white border border-gray-200 rounded-lg mx-auto cursor-crosshair touch-none"
                  onMouseDown={(e) => {
                    const canvas = e.currentTarget;
                    const ctx = canvas.getContext('2d');
                    if (!ctx) return;
                    ctx.lineWidth = 2;
                    ctx.lineCap = 'round';
                    ctx.strokeStyle = '#000080';
                    const rect = canvas.getBoundingClientRect();
                    ctx.beginPath();
                    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
                    const onMove = (ev: MouseEvent) => {
                      ctx.lineTo(ev.clientX - rect.left, ev.clientY - rect.top);
                      ctx.stroke();
                    };
                    const onUp = () => {
                      window.removeEventListener('mousemove', onMove);
                      window.removeEventListener('mouseup', onUp);
                      onChange({ signatureData: canvas.toDataURL() });
                    };
                    window.addEventListener('mousemove', onMove);
                    window.addEventListener('mouseup', onUp);
                  }}
                  onTouchStart={(e) => {
                    const canvas = e.currentTarget;
                    const ctx = canvas.getContext('2d');
                    if (!ctx || !e.touches[0]) return;
                    ctx.lineWidth = 2;
                    ctx.lineCap = 'round';
                    ctx.strokeStyle = '#000080';
                    const rect = canvas.getBoundingClientRect();
                    ctx.beginPath();
                    ctx.moveTo(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
                    const onTouchMove = (ev: TouchEvent) => {
                      if (!ev.touches[0]) return;
                      ctx.lineTo(ev.touches[0].clientX - rect.left, ev.touches[0].clientY - rect.top);
                      ctx.stroke();
                    };
                    const onTouchEnd = () => {
                      window.removeEventListener('touchmove', onTouchMove);
                      window.removeEventListener('touchend', onTouchEnd);
                      onChange({ signatureData: canvas.toDataURL() });
                    };
                    window.addEventListener('touchmove', onTouchMove);
                    window.addEventListener('touchend', onTouchEnd);
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const canvas = document.getElementById('signCanvas') as HTMLCanvasElement;
                    if (canvas) {
                      const ctx = canvas.getContext('2d');
                      ctx?.clearRect(0, 0, canvas.width, canvas.height);
                      onChange({ signatureData: '' });
                    }
                  }}
                  className="text-[11px] text-gray-500 hover:text-red-600 mt-2 block mx-auto underline"
                >
                  Clear Drawing
                </button>
              </div>
            </div>
          )}

          {options.signType === 'upload' && (
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Upload Signature Image (PNG / JPG)</label>
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const reader = new FileReader();
                    reader.onload = (ev) => onChange({ signatureData: ev.target?.result as string });
                    reader.readAsDataURL(f);
                  }
                }}
                className="w-full text-xs p-2 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Page Target</label>
              <input
                type="text"
                placeholder="1 or 'all' or 1-3"
                value={options.signPage || '1'}
                onChange={(e) => onChange({ signPage: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Position (X, Y in pt)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="X"
                  value={options.signX || 100}
                  onChange={(e) => onChange({ signX: parseFloat(e.target.value) || 0 })}
                  className="w-1/2 text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
                />
                <input
                  type="number"
                  placeholder="Y"
                  value={options.signY || 100}
                  onChange={(e) => onChange({ signY: parseFloat(e.target.value) || 0 })}
                  className="w-1/2 text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
                />
              </div>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 italic">
            Notice: Places a visible electronic signature overlay.
          </p>
        </div>
      )}

      {/* 52. Redact PDF */}
      {tool.id === 'redact-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Keywords / Text to Redact</label>
            <input
              type="text"
              placeholder="e.g. Confidential, SSN, 123-45-6789"
              value={options.redactSearchText || ''}
              onChange={(e) => onChange({ redactSearchText: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Redaction Fill Color</label>
              <select
                value={options.redactFillColor || '#000000'}
                onChange={(e) => onChange({ redactFillColor: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="#000000">Black Fill (Standard Blackout)</option>
                <option value="#FFFFFF">White Fill (Blankout)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Target Pages</label>
              <input
                type="text"
                placeholder="all or 1, 2-5"
                value={options.redactPages || 'all'}
                onChange={(e) => onChange({ redactPages: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
          <div className="p-2.5 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800">
            <strong>True Redaction:</strong> Underlying text characters and vectors are permanently removed from the document stream.
          </div>
        </div>
      )}

      {/* 53. Highlight PDF */}
      {tool.id === 'highlight-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Search Keywords to Highlight</label>
            <input
              type="text"
              placeholder="e.g. Important, Agreement, Section 4"
              value={options.highlightSearchText || ''}
              onChange={(e) => onChange({ highlightSearchText: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Highlight Color</label>
              <select
                value={options.highlightColor || '#FFFF00'}
                onChange={(e) => onChange({ highlightColor: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="#FFFF00">Yellow (Standard)</option>
                <option value="#00FF00">Green</option>
                <option value="#00E5FF">Cyan / Light Blue</option>
                <option value="#FF66CC">Pink</option>
                <option value="#FFA500">Orange</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Opacity: {Math.round((options.highlightOpacity || 0.6) * 100)}%</label>
              <input
                type="range"
                min={0.2}
                max={1.0}
                step={0.1}
                value={options.highlightOpacity || 0.6}
                onChange={(e) => onChange({ highlightOpacity: parseFloat(e.target.value) })}
                className="w-full mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 54. Underline PDF */}
      {tool.id === 'underline-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Keywords to Underline</label>
            <input
              type="text"
              placeholder="e.g. Terms, Obligation, Notice"
              value={options.underlineSearchText || ''}
              onChange={(e) => onChange({ underlineSearchText: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Underline Color</label>
            <select
              value={options.underlineColor || '#0000FF'}
              onChange={(e) => onChange({ underlineColor: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="#0000FF">Blue</option>
              <option value="#FF0000">Red</option>
              <option value="#000000">Black</option>
              <option value="#008000">Green</option>
            </select>
          </div>
        </div>
      )}

      {/* 55. Strikethrough PDF */}
      {tool.id === 'strikethrough-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Keywords to Strikethrough</label>
            <input
              type="text"
              placeholder="e.g. Obsolete, Deprecated, Cancelled"
              value={options.strikethroughSearchText || ''}
              onChange={(e) => onChange({ strikethroughSearchText: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Strikethrough Color</label>
            <select
              value={options.strikethroughColor || '#FF0000'}
              onChange={(e) => onChange({ strikethroughColor: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="#FF0000">Red</option>
              <option value="#000000">Black</option>
              <option value="#808080">Gray</option>
            </select>
          </div>
        </div>
      )}

      {/* 56. Add Comments to PDF */}
      {tool.id === 'add-comments-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Sticky Note Comment Text</label>
            <textarea
              rows={2}
              placeholder="Enter note or review comment here..."
              value={options.commentText || ''}
              onChange={(e) => onChange({ commentText: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Reviewer Name</label>
              <input
                type="text"
                placeholder="e.g. Reviewer / Editor"
                value={options.commentAuthor || 'OpenPDF User'}
                onChange={(e) => onChange({ commentAuthor: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Page Number</label>
              <input
                type="number"
                min={1}
                value={options.commentPage || 1}
                onChange={(e) => onChange({ commentPage: parseInt(e.target.value) || 1 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* 57. Draw on PDF */}
      {tool.id === 'draw-on-pdf' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Stroke Color</label>
              <input
                type="color"
                value={options.drawingColor || '#FF0000'}
                onChange={(e) => onChange({ drawingColor: e.target.value })}
                className="w-full h-9 rounded-xl border border-gray-300 bg-white p-1 cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Brush Thickness: {options.drawingWidth || 2}px</label>
              <input
                type="range"
                min={1}
                max={10}
                value={options.drawingWidth || 2}
                onChange={(e) => onChange({ drawingWidth: parseInt(e.target.value) || 2 })}
                className="w-full mt-2"
              />
            </div>
          </div>
          <p className="text-[11px] text-gray-500">
            Draw freehand ink, markup arrows, or geometric shapes directly onto your pages.
          </p>
        </div>
      )}

      {/* 58. Add Header and Footer */}
      {tool.id === 'add-header-footer' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Header Text</label>
              <input
                type="text"
                placeholder="e.g. Confidential Document"
                value={options.headerText || ''}
                onChange={(e) => onChange({ headerText: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Header Alignment</label>
              <select
                value={options.headerAlign || 'center'}
                onChange={(e) => onChange({ headerAlign: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="center">Center</option>
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Footer Text</label>
              <input
                type="text"
                placeholder="e.g. Page {page} of {total} - {date}"
                value={options.footerText || 'Page {page} of {total}'}
                onChange={(e) => onChange({ footerText: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Footer Alignment</label>
              <select
                value={options.footerAlign || 'center'}
                onChange={(e) => onChange({ footerAlign: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="center">Center</option>
                <option value="left">Left</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 italic">
            Placeholders: {'{page}'} = Current Page, {'{total}'} = Total Pages, {'{date}'} = Today&apos;s Date.
          </p>
        </div>
      )}

      {/* 59. Add PDF Background */}
      {tool.id === 'add-pdf-background' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Background Color</label>
              <input
                type="color"
                value={options.bgColor || '#F4F6F9'}
                onChange={(e) => onChange({ bgColor: e.target.value })}
                className="w-full h-9 rounded-xl border border-gray-300 bg-white p-1 cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Opacity: {Math.round((options.bgOpacity || 1.0) * 100)}%</label>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.05}
                value={options.bgOpacity || 1.0}
                onChange={(e) => onChange({ bgOpacity: parseFloat(e.target.value) })}
                className="w-full mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* 60. Flatten PDF */}
      {tool.id === 'flatten-pdf' && (
        <div className="space-y-3">
          <div className="flex flex-col gap-2 p-3 bg-gray-50 rounded-xl border border-gray-200">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-800">
              <input
                type="checkbox"
                checked={options.flattenForms ?? true}
                onChange={(e) => onChange({ flattenForms: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              Flatten interactive form fields into static text
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-gray-800">
              <input
                type="checkbox"
                checked={options.flattenAnnotations ?? true}
                onChange={(e) => onChange({ flattenAnnotations: e.target.checked })}
                className="rounded text-blue-600 focus:ring-blue-500"
              />
              Flatten annotations & comments into permanent graphics
            </label>
          </div>
          <p className="text-[11px] text-gray-500">
            Flattening prevents viewers from modifying text fields, checkboxes, or annotations.
          </p>
        </div>
      )}

      {/* 61. Remove PDF Annotations */}
      {tool.id === 'remove-pdf-annotations' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Annotations to Remove</label>
            <select
              value={options.removeAnnotType || 'all'}
              onChange={(e) => onChange({ removeAnnotType: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="all">All Markups & Comments</option>
              <option value="highlight">Highlights Only</option>
              <option value="underline">Underlines Only</option>
              <option value="strikeout">Strikethroughs Only</option>
              <option value="text">Sticky Notes / Comments Only</option>
              <option value="ink">Freehand Drawings Only</option>
              <option value="shapes">Geometric Shapes Only</option>
            </select>
          </div>
        </div>
      )}

      {/* 62. Add Attachments to PDF */}
      {tool.id === 'add-attachments-pdf' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Attachment Description</label>
            <input
              type="text"
              placeholder="e.g. Supplemental Data / Source Code"
              value={options.attachmentDescription || ''}
              onChange={(e) => onChange({ attachmentDescription: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <p className="text-[11px] text-gray-500">
            Upload companion files alongside your PDF to embed them securely inside the PDF catalog.
          </p>
        </div>
      )}

      {/* 63. Extract PDF Annotations */}
      {tool.id === 'extract-pdf-annotations' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Export Format</label>
            <select
              value={options.extractAnnotFormat || 'json'}
              onChange={(e) => onChange({ extractAnnotFormat: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="json">JSON Report (.json)</option>
              <option value="csv">CSV Spreadsheet (.csv)</option>
            </select>
          </div>
        </div>
      )}

      {/* 64-67, 79. Page Range for Conversions */}
      {['pdf-to-html', 'pdf-to-markdown', 'pdf-to-rtf', 'pdf-to-svg', 'pdf-to-xml'].includes(tool.id) && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Pages to Convert</label>
            <input
              type="text"
              placeholder="all or 1, 2-5"
              value={options.conversionPages || 'all'}
              onChange={(e) => onChange({ conversionPages: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
        </div>
      )}

      {/* 68. PDF to BMP */}
      {tool.id === 'pdf-to-bmp' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Resolution (DPI)</label>
              <select
                value={options.bmpDpi || 150}
                onChange={(e) => onChange({ bmpDpi: parseInt(e.target.value) || 150 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value={72}>72 DPI (Web)</option>
                <option value={150}>150 DPI (Standard)</option>
                <option value={300}>300 DPI (High Print)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Color Mode</label>
              <select
                value={options.bmpColorspace || 'rgb'}
                onChange={(e) => onChange({ bmpColorspace: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="rgb">24-bit RGB Color</option>
                <option value="gray">8-bit Grayscale</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 69. Convert to Grayscale */}
      {tool.id === 'pdf-to-grayscale' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Output Resolution</label>
            <select
              value={options.grayscaleDpi || 150}
              onChange={(e) => onChange({ grayscaleDpi: parseInt(e.target.value) || 150 })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value={150}>150 DPI (Balanced)</option>
              <option value={200}>200 DPI (Crisp)</option>
              <option value={300}>300 DPI (Archival)</option>
            </select>
          </div>
        </div>
      )}

      {/* 70. Convert to Black and White */}
      {tool.id === 'pdf-to-black-and-white' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">
              Monochrome Threshold: {options.bwThreshold || 128} / 255
            </label>
            <input
              type="range"
              min={60}
              max={200}
              value={options.bwThreshold || 128}
              onChange={(e) => onChange({ bwThreshold: parseInt(e.target.value) || 128 })}
              className="w-full mt-2"
            />
          </div>
          <p className="text-[11px] text-gray-500">
            Higher values darken faint handwriting and pencil marks; lower values clean up noisy backgrounds.
          </p>
        </div>
      )}

      {/* 71. N-up PDF */}
      {tool.id === 'n-up-pdf' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Pages per Sheet</label>
              <select
                value={options.nupPagesPerSheet || 2}
                onChange={(e) => onChange({ nupPagesPerSheet: parseInt(e.target.value) || 2 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value={2}>2 pages per sheet (1x2)</option>
                <option value={4}>4 pages per sheet (2x2)</option>
                <option value={6}>6 pages per sheet (2x3)</option>
                <option value={8}>8 pages per sheet (2x4)</option>
                <option value={9}>9 pages per sheet (3x3)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Sheet Orientation</label>
              <select
                value={options.nupOrientation || 'auto'}
                onChange={(e) => onChange({ nupOrientation: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="auto">Auto Best Fit</option>
                <option value="landscape">Landscape</option>
                <option value="portrait">Portrait</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 72. Create PDF Booklet */}
      {tool.id === 'create-pdf-booklet' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Paper Size</label>
            <select
              value={options.bookletPageSize || 'a4'}
              onChange={(e) => onChange({ bookletPageSize: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="a4">A4 (Folded to A5)</option>
              <option value="letter">US Letter (Folded to Half-Letter)</option>
            </select>
          </div>
          <div className="p-2.5 bg-blue-50 text-blue-900 rounded-xl text-[11px]">
            <strong>Printing Tip:</strong> Print double-sided flipping on the short edge, then fold down the middle to assemble your booklet.
          </div>
        </div>
      )}

      {/* 73. Add PDF Margins */}
      {tool.id === 'add-pdf-margins' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Top Margin (pt)</label>
              <input
                type="number"
                min={0}
                value={options.marginTop ?? 36}
                onChange={(e) => onChange({ marginTop: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Bottom Margin (pt)</label>
              <input
                type="number"
                min={0}
                value={options.marginBottom ?? 36}
                onChange={(e) => onChange({ marginBottom: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Left Margin (pt)</label>
              <input
                type="number"
                min={0}
                value={options.marginLeft ?? 36}
                onChange={(e) => onChange({ marginLeft: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Right Margin (pt)</label>
              <input
                type="number"
                min={0}
                value={options.marginRight ?? 36}
                onChange={(e) => onChange({ marginRight: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
          <p className="text-[11px] text-gray-500">72 points = 1 inch (~25.4 mm).</p>
        </div>
      )}

      {/* 74. Remove PDF Margins */}
      {tool.id === 'remove-pdf-margins' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Crop Mode</label>
            <select
              value={options.cropMarginMode || 'auto'}
              onChange={(e) => onChange({ cropMarginMode: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="auto">Auto-Detect Non-Blank Content</option>
              <option value="manual">Manual Crop Margins</option>
            </select>
          </div>
          {options.cropMarginMode === 'manual' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Crop Top (pt)</label>
                <input
                  type="number"
                  min={0}
                  value={options.cropTop || 0}
                  onChange={(e) => onChange({ cropTop: parseFloat(e.target.value) || 0 })}
                  className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-700 block mb-1">Crop Bottom (pt)</label>
                <input
                  type="number"
                  min={0}
                  value={options.cropBottom || 0}
                  onChange={(e) => onChange({ cropBottom: parseFloat(e.target.value) || 0 })}
                  className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* 75. Change PDF Page Size */}
      {tool.id === 'change-pdf-page-size' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Target Page Size</label>
              <select
                value={options.targetPageSize || 'a4'}
                onChange={(e) => onChange({ targetPageSize: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="a4">A4 (210 x 297 mm)</option>
                <option value="letter">US Letter (8.5 x 11 in)</option>
                <option value="legal">Legal (8.5 x 14 in)</option>
                <option value="a3">A3 (297 x 420 mm)</option>
                <option value="a5">A5 (148 x 210 mm)</option>
                <option value="tabloid">Tabloid (11 x 17 in)</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Orientation</label>
              <select
                value={options.pageSizeOrientation || 'portrait'}
                onChange={(e) => onChange({ pageSizeOrientation: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 76. Add Bleed and Crop Marks */}
      {tool.id === 'add-bleed-crop-marks' && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Bleed Size (pt)</label>
              <input
                type="number"
                min={0}
                value={options.bleedPt ?? 9}
                onChange={(e) => onChange({ bleedPt: parseFloat(e.target.value) || 0 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Trim Margin (pt)</label>
              <input
                type="number"
                min={18}
                value={options.cropMarginPt ?? 36}
                onChange={(e) => onChange({ cropMarginPt: parseFloat(e.target.value) || 36 })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
          <p className="text-[11px] text-gray-500">Standard 9 pt (~3.175 mm) bleed with 8 vector corner trim marks.</p>
        </div>
      )}

      {/* 77. PDF Accessibility Checker */}
      {tool.id === 'pdf-accessibility-checker' && (
        <div className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-900 leading-relaxed">
            <strong>Accessibility Inspection:</strong> Analyzes document title, catalog language declaration (/Lang), structure tags (/MarkInfo), bookmarks navigation, form labels, and image alternative text.
          </div>
        </div>
      )}

      {/* 78. Add Accessibility Tags to PDF */}
      {tool.id === 'add-accessibility-tags' && (
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Document Title</label>
            <input
              type="text"
              placeholder="e.g. Annual Compliance Report 2026"
              value={options.accessTitle || ''}
              onChange={(e) => onChange({ accessTitle: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">Primary Document Language</label>
            <select
              value={options.accessLanguage || 'en-US'}
              onChange={(e) => onChange({ accessLanguage: e.target.value })}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="en-US">English (United States)</option>
              <option value="en-GB">English (United Kingdom)</option>
              <option value="hi-IN">Hindi (India)</option>
              <option value="es-ES">Spanish</option>
              <option value="fr-FR">French</option>
              <option value="de-DE">German</option>
              <option value="ja-JP">Japanese</option>
            </select>
          </div>
        </div>
      )}

      {/* 80. PDF to EPUB */}
      {tool.id === 'pdf-to-epub' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">E-Book Title</label>
              <input
                type="text"
                placeholder="e.g. My Digital Book"
                value={options.epubTitle || ''}
                onChange={(e) => onChange({ epubTitle: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-700 block mb-1">Author Name</label>
              <input
                type="text"
                placeholder="e.g. Jane Austen"
                value={options.epubAuthor || ''}
                onChange={(e) => onChange({ epubAuthor: e.target.value })}
                className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
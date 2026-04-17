/**
 * Export System for Tahreer
 * Supports Markdown, HTML, and PDF export with proper RTL handling
 */

import type { ExportOptions } from './types'
import { buildExportMarkdown } from './build-export'
import { exportToDisk, exportHTML, exportPDF, exportMarkdown } from './export'

export interface ExportResult {
  format: 'md' | 'html' | 'pdf'
  path: string
  content: string
  size: number
}

export async function exportDocument(
  content: string,
  options: ExportOptions = {}
): Promise<ExportResult> {
  const {
    format = 'md',
    filename = 'document',
    includeFrontmatter = true,
    generatePDF = false
  } = options

  const markdown = buildExportMarkdown(content, includeFrontmatter)
  
  if (format === 'pdf' && generatePDF) {
    const pdfPath = await exportPDF(markdown, `${filename}.pdf`)
    return {
      format: 'pdf',
      path: pdfPath,
      content: markdown,
      size: (await import('fs/promises')).stat(pdfPath).then(s => s.size)
    }
  }

  const path = await exportToDisk(markdown, format, filename)
  const stat = await import('fs/promises').then(m => m.stat(path))
  
  return {
    format,
    path,
    content: markdown,
    size: stat.size
  }
}

export function prepareExportContent(
  editorContent: string,
  options: { headings?: boolean; lists?: boolean; footnotes?: boolean } = {}
) {
  let content = editorContent
  
  if (!options.headings) {
    content = content
      .replace(/^###### /gm, '')
      .replace(/^##### /gm, '')
      .replace(/^#### /gm, '')
      .replace(/^### /gm, '')
      .replace(/^## /gm, '')
      .replace(/^# /gm, '')
  }
  
  if (!options.lists) {
    content = content
      .replace(/^(\s*)[-*+]\s+/gm, '$1')
      .replace(/^(\s*)\d+\.\s+/gm, '$1')
  }
  
  if (options.footnotes) {
    content = content.replace(/\[\^(\d+)\]/g, '[$1]')
  }
  
  return content.trim()
}

export function generateExportFrontmatter(metadata: Record<string, unknown>) {
  return exportMarkdown.generateFrontmatter(metadata)
}
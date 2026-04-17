import { buildExportMarkdown } from './build-export'
import { exportToDisk, exportHTML, exportPDF, exportMarkdown } from './export'

export async function handleExport(format = 'md') {
  const content = document.querySelector('.editor')?.textContent || ''
  
  switch(format) {
    case 'html':
      return await exportHTML(content, 'Document')
    case 'pdf':
      const html = await buildExportMarkdown(content)
      return await exportPDF(html, 'document.pdf')
    case 'md':
    default:
      return await exportMarkdown(content)
  }
}

export function buildExportMarkdown(rawContent) {
  const lines = rawContent.split('\n')
  return lines.map(line => {
    if (line.startsWith('# ')) return `## ${line.slice(2)}`
    if (line.startsWith('## ')) return `### ${line.slice(3)}`
    return line
  }).join('\n')
}
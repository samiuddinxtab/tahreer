import { writeFile, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const __filename = fileURLToPath(import.meta.url)
const __dirname = __filename.substring(0, __filename.lastIndexOf('/'))

export async function exportMarkdown(content, frontmatter = {}) {
  const fm = generateFrontmatter(frontmatter)
  return `${fm}\n\n${content.trim()}\n`
}

export function generateFrontmatter(data) {
  return '---\n' +
    Object.entries(data)
      .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
      .join('\n') +
    '\n---\n'
}

export async function exportHTML(content, title = 'Document') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; }
    code { background: #f4f4f4; padding: 0.2rem 0.4rem; border-radius: 3px; }
    pre { background: #f4f4f4; padding: 1rem; overflow-x: auto; }
  </style>
</head>
<body>
${content}
</body>
</html>`
}

export async function exportPDF(htmlContent, outputPath) {
  const browser = await puppeteer.launch()
  const page = await browser.newPage()
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' })
  await page.pdf({ path: outputPath, format: 'A4', printBackground: true })
  await browser.close()
}

export async function exportToDisk(content, type = 'md', filename = 'export') {
  const ext = type === 'pdf' ? 'pdf' : type === 'html' ? 'html' : 'md'
  const dir = join(__dirname, '..', 'exports')
  await mkdir(dir, { recursive: true })
  const path = join(dir, `${filename}.${ext}`)
  await writeFile(path, content)
  return path
}
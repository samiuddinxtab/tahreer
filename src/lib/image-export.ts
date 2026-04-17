import { createWorker } from 'tesseract.js'
import { type ExportMetadata } from './types'

export async function extractTextFromImage(imageDataUrl: string): Promise<string> {
  const worker = createWorker()
  await worker.load()
  await worker.loadLanguage('eng')
  await worker.initialize('eng')
  const { data: { text } } = await worker.recognize(imageDataUrl)
  await worker.terminate()
  return text
}

export async function extractMetadataFromImage(imageDataUrl: string): Promise<ExportMetadata> {
  const text = await extractTextFromImage(imageDataUrl)
  const lines = text.split('\n')
  
  return {
    title: lines[0] || 'Untitled',
    author: lines[1] || '',
    date: new Date().toISOString(),
    wordCount: text.trim().split(/\s+/).length
  }
}

export function imageToMarkdown(imageDataUrl: string): Promise<string> {
  return extractTextFromImage(imageDataUrl).then(text => {
    return text.split('\n')
      .map(line => line.trim() ? `> ${line}` : '')
      .join('\n')
  })
}
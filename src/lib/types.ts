export interface ExportOptions {
  format?: 'md' | 'html' | 'pdf'
  filename?: string
  includeFrontmatter?: boolean
  generatePDF?: boolean
  metadata?: Record<string, unknown>
}

export interface ExportMetadata {
  title: string
  author?: string
  date?: string
  tags?: string[]
  wordCount?: number
}

export interface ExportProgress {
  stage: 'preparing' | 'processing' | 'rendering' | 'finalizing'
  message: string
  progress: number
}

export type ExportEvent = 'start' | 'progress' | 'complete' | 'error'
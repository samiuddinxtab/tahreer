import { useEffect, useRef, useState, useCallback } from 'react'
import { EditorState } from '@codemirror/state'
import { EditorView } from '@codemirror/view'
import { editorExtensions, editorHelpers } from '../lib/editor'
import type { SaveState } from '../lib/db'
import './Editor.css'

interface EditorProps {
  content: string
  onChange: (content: string) => void
  saveState: SaveState
  lastSaved: Date | null
}

interface Heading {
  level: number
  text: string
  pos: number
}

export function Editor({
  content,
  onChange,
  saveState,
  lastSaved: _lastSaved
}: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const previewRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const [showPreview, setShowPreview] = useState(true)
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeHeading, setActiveHeading] = useState<number>(0)

  // Parse headings from content
  const parseHeadings = useCallback((text: string): Heading[] => {
    const lines = text.split('\n')
    const result: Heading[] = []
    
    lines.forEach((line, index) => {
      const match = line.match(/^(#{1,6})\s+(.+)$/)
      if (match) {
        result.push({
          level: match[1].length,
          text: match[2].trim(),
          pos: index
        })
      }
    })
    
    return result
  }, [])

  // Update headings when content changes
  useEffect(() => {
    const newHeadings = parseHeadings(content)
    setHeadings(newHeadings)
  }, [content, parseHeadings])

  // Simple markdown to HTML converter
  const markdownToHtml = useCallback((text: string): string => {
    let html = text
      // Escape HTML
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Headers
      .replace(/^###### (.+)$/gm, '<h6>$1</h6>')
      .replace(/^##### (.+)$/gm, '<h5>$1</h5>')
      .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      // Bold
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/__(.+?)__/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/_(.+?)_/g, '<em>$1</em>')
      // Strikethrough
      .replace(/~~(.+?)~~/g, '<del>$1</del>')
      // Blockquotes
      .replace(/^&gt; (.+)$/gm, '<blockquote>$1</blockquote>')
      // Inline code
      .replace(/`(.+?)`/g, '<code>$1</code>')
      // Links
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank">$1</a>')
      // Images
      .replace(/!\[(.+?)\]\((.+?)\)/g, '<img src="$2" alt="$1" />')
      // Horizontal rules
      .replace(/^---$/gm, '<hr />')
      // Line breaks
      .replace(/\n/g, '<br />')
    
    return html
  }, [])

  // Initialize editor
  useEffect(() => {
    if (!editorRef.current) return

    const updateListener = EditorView.updateListener.of((update) => {
      if (update.docChanged) {
        const newContent = update.state.doc.toString()
        onChange(newContent)
      }
      
      // Track active heading based on cursor position
      const cursorPos = update.state.selection.main.head
      const line = update.state.doc.lineAt(cursorPos)
      const lineNum = line.number - 1
      
      const activeIdx = headings.reduce((acc, h, i) => {
        if (h.pos <= lineNum) return i
        return acc
      }, 0)
      setActiveHeading(activeIdx)
    })

    const state = EditorState.create({
      doc: content,
      extensions: [
        ...editorExtensions(),
        updateListener,
        EditorView.theme({
          '&': { height: '100%' },
          '.cm-scroller': { overflow: 'auto' }
        })
      ]
    })

    const view = new EditorView({
      state,
      parent: editorRef.current
    })

    viewRef.current = view

    return () => {
      view.destroy()
      viewRef.current = null
    }
  }, []) // Only on mount

  // Update content when it changes externally
  useEffect(() => {
    if (viewRef.current) {
      const currentContent = viewRef.current.state.doc.toString()
      if (currentContent !== content) {
        viewRef.current.dispatch({
          changes: {
            from: 0,
            to: currentContent.length,
            insert: content
          }
        })
      }
    }
  }, [content])

  // Scroll to heading
  const scrollToHeading = (pos: number) => {
    if (viewRef.current) {
      const line = viewRef.current.state.doc.line(pos + 1)
      viewRef.current.dispatch({
        selection: { anchor: line.from },
        scrollIntoView: true
      })
      viewRef.current.focus()
    }
  }

  const getSaveStateText = () => {
    switch (saveState) {
      case 'saved': return 'محفوظ'
      case 'saving': return 'جاري الحفظ...'
      case 'unsaved': return 'غير محفوظ'
      case 'error': return 'خطأ في الحفظ'
      default: return ''
    }
  }

  const getSaveStateClass = () => {
    switch (saveState) {
      case 'saved': return 'save-state-saved'
      case 'saving': return 'save-state-saving'
      case 'unsaved': return 'save-state-unsaved'
      case 'error': return 'save-state-error'
      default: return ''
    }
  }

  return (
    <div className="editor-container">
      {/* Toolbar */}
      <div className="editor-toolbar">
        <div className="toolbar-group">
          <button onClick={() => editorHelpers.insertMarkdown(viewRef.current!, '# ', false)} title="عنوان (Ctrl+1)">
            <strong>H</strong>
          </button>
          <button onClick={() => editorHelpers.insertMarkdown(viewRef.current!, '**', true)} title="عريض (Ctrl+B)">
            <strong>B</strong>
          </button>
          <button onClick={() => editorHelpers.insertMarkdown(viewRef.current!, '*', true)} title="مائل (Ctrl+I)">
            <em>I</em>
          </button>
          <button onClick={() => editorHelpers.insertLink(viewRef.current!)} title="رابط (Ctrl+K)">
            🔗
          </button>
          <button onClick={() => editorHelpers.insertImage(viewRef.current!)} title="صورة">
            🖼️
          </button>
          <button onClick={() => editorHelpers.insertBlockquote(viewRef.current!)} title="اقتباس">
            "
          </button>
          <button onClick={() => editorHelpers.insertTable(viewRef.current!)} title="جدول">
            ⊞
          </button>
          <button onClick={() => editorHelpers.insertMarkdown(viewRef.current!, '`', true)} title="كود">
            {'</>'}
          </button>
        </div>
        
        <div className="toolbar-group">
          <span className={`save-state ${getSaveStateClass()}`}>
            {getSaveStateText()}
          </span>
          <button 
            className={`preview-toggle ${showPreview ? 'active' : ''}`}
            onClick={() => setShowPreview(!showPreview)}
            title="معاينة"
          >
            👁️
          </button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className={`editor-main ${showPreview ? 'with-preview' : ''}`}>
        {/* Outline Sidebar */}
        <div className="outline-sidebar">
          <h4>المحتويات</h4>
          {headings.length === 0 ? (
            <p className="no-headings">لا توجد عناوين</p>
          ) : (
            <ul className="outline-list">
              {headings.map((heading, index) => (
                <li
                  key={index}
                  className={`outline-item level-${heading.level} ${activeHeading === index ? 'active' : ''}`}
                  onClick={() => scrollToHeading(heading.pos)}
                >
                  {heading.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Editor */}
        <div className="editor-wrapper">
          <div ref={editorRef} className="editor-content" />
        </div>

        {/* Preview */}
        {showPreview && (
          <div className="preview-wrapper">
            <div className="preview-header">معاينة</div>
            <div 
              ref={previewRef}
              className="preview-content"
              dangerouslySetInnerHTML={{ __html: markdownToHtml(content) }}
            />
          </div>
        )}
      </div>
    </div>
  )
}

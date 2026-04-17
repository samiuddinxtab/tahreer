import { type Extension } from '@codemirror/state'
import { EditorView, ViewPlugin, type PluginValue, keymap } from '@codemirror/view'
import { markdown } from '@codemirror/lang-markdown'
import { highlightActiveLine, lineNumbers, highlightActiveLineGutter } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap, undo, redo } from '@codemirror/commands'
import { syntaxHighlighting, HighlightStyle } from '@codemirror/language'
import { tags } from '@lezer/highlight'

// Markdown highlighting theme
const markdownHighlightStyle = HighlightStyle.define([
  { tag: tags.heading1, fontWeight: 'bold', fontSize: '1.6em', color: '#2c5f2d' },
  { tag: tags.heading2, fontWeight: 'bold', fontSize: '1.4em', color: '#3d7a3d' },
  { tag: tags.heading3, fontWeight: 'bold', fontSize: '1.2em', color: '#4e8a4e' },
  { tag: tags.heading4, fontWeight: 'bold', fontSize: '1.1em' },
  { tag: tags.strong, fontWeight: 'bold' },
  { tag: tags.emphasis, fontStyle: 'italic' },
  { tag: tags.link, color: '#2c5f2d', textDecoration: 'underline' },
  { tag: tags.url, color: '#666666' },
  { tag: tags.quote, color: '#666666', fontStyle: 'italic' },
  { tag: tags.monospace, fontFamily: 'monospace', backgroundColor: '#f5f5f5' },
  { tag: tags.strikethrough, textDecoration: 'line-through' },
  { tag: tags.list, color: '#2c5f2d' },
  { tag: tags.processingInstruction, color: '#97bc62' },
])

// Image placeholder plugin
export function imagePlaceholderPlugin(): Extension {
  return ViewPlugin.fromClass(class implements PluginValue {
    constructor(view: EditorView) {
      this.checkImages(view)
    }
    
    update(update: any): void {
      if (update.docChanged) {
        this.checkImages(update.view)
      }
    }
    
    checkImages(view: EditorView): void {
      const doc = view.state.doc.toString()
      const imageRegex = /!\[([^\]]*)\]\(([^)]+)\)/g
      let match
      while ((match = imageRegex.exec(doc)) !== null) {
        const url = match[2]
        if (url.startsWith('data:') || url.startsWith('http')) {
          // Image is valid
        }
      }
    }
    
    destroy(): void {}
  })
}

// Markdown insert helpers
export function insertMarkdown(view: EditorView, syntax: string, wrap: boolean = false): void {
  const { state } = view
  const selection = state.selection.main
  
  if (wrap && !selection.empty) {
    const selectedText = state.sliceDoc(selection.from, selection.to)
    view.dispatch({
      changes: { from: selection.from, to: selection.to, insert: `${syntax}${selectedText}${syntax}` },
      selection: { anchor: selection.from + syntax.length, head: selection.to + syntax.length }
    })
  } else {
    view.dispatch({
      changes: { from: selection.from, insert: syntax },
      selection: { anchor: selection.from + syntax.length }
    })
  }
}

export function insertLink(view: EditorView): void {
  const { state } = view
  const selection = state.selection.main
  
  if (!selection.empty) {
    const selectedText = state.sliceDoc(selection.from, selection.to)
    view.dispatch({
      changes: { from: selection.from, to: selection.to, insert: `[${selectedText}](url)` },
      selection: { anchor: selection.from + selectedText.length + 3, head: selection.from + selectedText.length + 6 }
    })
  } else {
    view.dispatch({
      changes: { from: selection.from, insert: '[link text](url)' },
      selection: { anchor: selection.from + 1, head: selection.from + 10 }
    })
  }
}

export function insertImage(view: EditorView): void {
  const { state } = view
  const selection = state.selection.main
  
  view.dispatch({
    changes: { from: selection.from, insert: '![alt text](image-url)' },
    selection: { anchor: selection.from + 2, head: selection.from + 10 }
  })
}

export function insertTable(view: EditorView): void {
  const { state } = view
  const pos = state.selection.main.head
  
  const table = `
| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |
`
  view.dispatch({
    changes: { from: pos, insert: table },
    selection: { anchor: pos + table.length }
  })
}

export function insertBlockquote(view: EditorView): void {
  const { state } = view
  const pos = state.selection.main.head
  const line = state.doc.lineAt(pos)
  
  view.dispatch({
    changes: { from: line.from, to: line.to, insert: '> ' + line.text },
    selection: { anchor: line.from + 2 }
  })
}

export function insertFootnote(view: EditorView): void {
  const { state } = view
  const pos = state.selection.main.head
  const doc = state.doc.toString()
  
  const footnoteCount = (doc.match(/\[\^/g) || []).length
  const footnoteNum = footnoteCount + 1
  
  view.dispatch({
    changes: { from: pos, insert: `[^${footnoteNum}]` },
    selection: { anchor: pos + footnoteNum + 3 }
  })
}

// Keyboard shortcuts extension
const markdownKeymap = keymap.of([
  { key: 'Mod-b', run: (view) => { insertMarkdown(view, '**', true); return true } },
  { key: 'Mod-i', run: (view) => { insertMarkdown(view, '*', true); return true } },
  { key: 'Mod-1', run: (view) => { insertMarkdown(view, '# '); return true } },
  { key: 'Mod-2', run: (view) => { insertMarkdown(view, '## '); return true } },
  { key: 'Mod-3', run: (view) => { insertMarkdown(view, '### '); return true } },
  { key: 'Mod-4', run: (view) => { insertMarkdown(view, '#### '); return true } },
  { key: 'Mod-5', run: (view) => { insertMarkdown(view, '##### '); return true } },
  { key: 'Mod-6', run: (view) => { insertMarkdown(view, '###### '); return true } },
  { key: 'Mod-k', run: (view) => { insertLink(view); return true } },
  { key: 'Mod-Shift-i', run: (view) => { insertImage(view); return true } },
  { key: 'Mod-`', run: (view) => { insertMarkdown(view, '`', true); return true } },
  { key: 'Mod-Shift-b', run: (view) => { insertBlockquote(view); return true } },
  { key: 'Mod-z', run: undo },
  { key: 'Mod-Shift-z', run: redo },
  { key: 'Mod-y', run: redo },
])

// Custom punctuation extension for Arabic
export function punctuationExtension(): Extension {
  return EditorView.domEventHandlers({
    keypress(event: KeyboardEvent, view: EditorView): boolean {
      const punctuation = '،؛؟'
      if (punctuation.includes(event.key)) {
        view.dispatch({
          changes: { from: view.state.selection.main.head, insert: event.key }
        })
        event.preventDefault()
        return true
      }
      return false
    }
  })
}

// Core extensions
export const coreExtensions: Extension[] = [
  markdown(),
  lineNumbers(),
  highlightActiveLine(),
  highlightActiveLineGutter(),
  history(),
  syntaxHighlighting(markdownHighlightStyle),
  imagePlaceholderPlugin(),
  markdownKeymap,
  punctuationExtension(),
  defaultKeymap as Extension,
  historyKeymap as Extension,
  EditorView.lineWrapping,
]

export const editorExtensions = (): Extension[] => [
  ...coreExtensions
]

// Export helper functions for external use
export const editorHelpers = {
  insertMarkdown,
  insertLink,
  insertImage,
  insertTable,
  insertBlockquote,
  insertFootnote
}

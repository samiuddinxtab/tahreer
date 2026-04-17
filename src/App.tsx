import { useEffect, useRef } from 'react'
import { EditorState } from '@codemirror/state'
import { EditorView, keymap, placeholder } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { markdown } from '@codemirror/lang-markdown'
import { highlightActiveLine } from '@codemirror/view'

export default function App() {
  const editorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!editorRef.current) return

    const state = EditorState.create({
      doc: '',
      extensions: [
        keymap.of([...defaultKeymap, ...historyKeymap]),
        history(),
        markdown(),
        highlightActiveLine(),
        placeholder('شروع بتحرير النص...'),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            console.log(update.state.doc.toString())
          }
        })
      ]
    })

    const view = new EditorView({
      state,
      parent: editorRef.current
    })

    return () => {
      view.destroy()
    }
  }, [])

  return (
    <div className="app">
      <header>
        <h1>تحرير</h1>
      </header>
      <main>
        <div ref={editorRef} className="editor" />
      </main>
    </div>
  )
}
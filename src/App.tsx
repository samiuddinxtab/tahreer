import { useEffect, useState } from 'react'
import { Sidebar } from './components/Sidebar'
import { Editor } from './components/Editor'
import { useEditor } from './lib/useEditor'
import type { DocumentType } from './lib/db'
import './styles/global.css'

export default function App() {
  const {
    content,
    setContent,
    saveState,
    lastSaved,
    createDocument,
    openDocument,
    renameDocument,
    deleteDocument,
    duplicateDocument,
    currentDocumentId,
    currentDocumentTitle,
    recoverSession
  } = useEditor()

  const [isInitialized, setIsInitialized] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)

  // Initialize app
  useEffect(() => {
    const init = async () => {
      try {
        const recovered = await recoverSession()
        if (!recovered && !currentDocumentId) {
          setShowWelcome(true)
        }
      } catch (error) {
        console.error('[App] Initialization error:', error)
      }
      setIsInitialized(true)
    }
    init()
  }, [recoverSession, currentDocumentId])

  const handleCreateDocument = async (title: string, type: DocumentType) => {
    await createDocument(title, type)
    setShowWelcome(false)
  }

  const handleSelectDocument = async (id: number) => {
    await openDocument(id)
    setShowWelcome(false)
  }

  if (!isInitialized) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>جاري التحميل...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <Sidebar
        currentDocumentId={currentDocumentId}
        onSelectDocument={handleSelectDocument}
        onCreateDocument={handleCreateDocument}
        onRenameDocument={renameDocument}
        onDeleteDocument={deleteDocument}
        onDuplicateDocument={duplicateDocument}
      />
      
      <main className="main-content">
        {currentDocumentId ? (
          <>
            <header className="content-header">
              <h1>{currentDocumentTitle}</h1>
              <div className="header-actions">
                <span className="doc-id">#{currentDocumentId}</span>
              </div>
            </header>
            <Editor
              content={content}
              onChange={setContent}
              saveState={saveState}
              lastSaved={lastSaved}
            />
          </>
        ) : (
          <div className="welcome-screen">
            {showWelcome ? (
              <div className="welcome-content">
                <h2>مرحباً بك في تحرير</h2>
                <p>اختر قالباً للبدء أو قم بإنشاء مستند جديد من الشريط الجانبي</p>
                
                <div className="welcome-templates">
                  <div className="welcome-template" onClick={() => handleCreateDocument('مستند جديد', 'blank')}>
                    <div className="template-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                      </svg>
                    </div>
                    <h3>مستند فارغ</h3>
                    <p>ابدأ بورقة نظيفة</p>
                  </div>
                  
                  <div className="welcome-template" onClick={() => handleCreateDocument('فتوى جديدة', 'fatwa')}>
                    <div className="template-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17"/>
                      </svg>
                    </div>
                    <h3>فتوى</h3>
                    <p>رأي قانوني إسلامي</p>
                  </div>
                  
                  <div className="welcome-template" onClick={() => handleCreateDocument('مقالة جديدة', 'article')}>
                    <div className="template-icon">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                      </svg>
                    </div>
                    <h3>مقالة</h3>
                    <p>مقال أكاديمي أو عام</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <h2>لا يوجد مستند محدد</h2>
                <p>اختر مستنداً من الشريط الجانبي أو أنشئ مستنداً جديداً</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

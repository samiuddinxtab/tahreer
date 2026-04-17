import { useState, useEffect, useCallback } from 'react'
import { documents, type Document, type DocumentType } from '../lib/db'
import { templates, getTemplateName } from '../lib/templates'
import './Sidebar.css'

interface SidebarProps {
  currentDocumentId: number | null
  onSelectDocument: (id: number) => void
  onCreateDocument: (title: string, type: DocumentType) => void
  onRenameDocument: (id: number, title: string) => void
  onDeleteDocument: (id: number) => void
  onDuplicateDocument: (id: number) => void
}

export function Sidebar({
  currentDocumentId,
  onSelectDocument,
  onCreateDocument,
  onRenameDocument,
  onDeleteDocument,
  onDuplicateDocument
}: SidebarProps) {
  const [documentsList, setDocumentsList] = useState<Document[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showNewDocModal, setShowNewDocModal] = useState(false)
  const [newDocTitle, setNewDocTitle] = useState('')
  const [newDocType, setNewDocType] = useState<DocumentType>('blank')
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; docId: number } | null>(null)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editingTitle, setEditingTitle] = useState('')

  // Load documents
  const loadDocuments = useCallback(async () => {
    if (searchQuery) {
      const results = await documents.search(searchQuery)
      setDocumentsList(results)
    } else {
      const allDocs = await documents.getAll()
      setDocumentsList(allDocs)
    }
  }, [searchQuery])

  useEffect(() => {
    loadDocuments()
  }, [loadDocuments])

  // Handle search with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      loadDocuments()
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery, loadDocuments])

  // Close context menu on click outside
  useEffect(() => {
    const handleClick = () => setContextMenu(null)
    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  const handleCreateDocument = () => {
    if (newDocTitle.trim()) {
      onCreateDocument(newDocTitle.trim(), newDocType)
      setNewDocTitle('')
      setNewDocType('blank')
      setShowNewDocModal(false)
      loadDocuments()
    }
  }

  const handleContextMenu = (e: React.MouseEvent, docId: number) => {
    e.preventDefault()
    setContextMenu({ x: e.clientX, y: e.clientY, docId })
  }

  const handleRename = (doc: Document) => {
    setEditingId(doc.id!)
    setEditingTitle(doc.title)
    setContextMenu(null)
  }

  const handleRenameSubmit = () => {
    if (editingId && editingTitle.trim()) {
      onRenameDocument(editingId, editingTitle.trim())
      setEditingId(null)
      setEditingTitle('')
      loadDocuments()
    }
  }

  const handleDuplicate = (docId: number) => {
    onDuplicateDocument(docId)
    setContextMenu(null)
    loadDocuments()
  }

  const handleDelete = (docId: number) => {
    if (confirm('هل أنت متأكد من حذف هذا المستند؟')) {
      onDeleteDocument(docId)
      setContextMenu(null)
      loadDocuments()
    }
  }

  const formatDate = (date: Date) => {
    const d = new Date(date)
    const now = new Date()
    const diff = now.getTime() - d.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    
    if (days === 0) return 'اليوم'
    if (days === 1) return 'أمس'
    if (days < 7) return `منذ ${days} أيام`
    return d.toLocaleDateString('ar-EG')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>المستندات</h2>
        <button className="btn-new" onClick={() => setShowNewDocModal(true)} title="مستند جديد">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>

      <div className="search-box">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          placeholder="بحث في المستندات..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button className="clear-search" onClick={() => setSearchQuery('')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        )}
      </div>

      <div className="documents-list">
        {documentsList.length === 0 ? (
          <div className="empty-state">
            {searchQuery ? 'لا توجد نتائج' : 'لا توجد مستندات'}
          </div>
        ) : (
          documentsList.map((doc) => (
            <div
              key={doc.id}
              className={`document-item ${currentDocumentId === doc.id ? 'active' : ''}`}
              onClick={() => onSelectDocument(doc.id!)}
              onContextMenu={(e) => handleContextMenu(e, doc.id!)}
            >
              <div className="doc-icon">
                {doc.type === 'fatwa' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v18M3 12h18M7 7l10 10M17 7L7 17"/>
                  </svg>
                )}
                {doc.type === 'article' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                    <line x1="16" y1="13" x2="8" y2="13"></line>
                    <line x1="16" y1="17" x2="8" y2="17"></line>
                  </svg>
                )}
                {doc.type === 'blank' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                  </svg>
                )}
              </div>
              <div className="doc-info">
                {editingId === doc.id ? (
                  <input
                    type="text"
                    className="rename-input"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onBlur={handleRenameSubmit}
                    onKeyDown={(e) => e.key === 'Enter' && handleRenameSubmit()}
                    autoFocus
                    onClick={(e) => e.stopPropagation()}
                  />
                ) : (
                  <span className="doc-title">{doc.title}</span>
                )}
                <span className="doc-date">{formatDate(doc.updatedAt)}</span>
              </div>
              <span className="doc-type-badge">{getTemplateName(doc.type)}</span>
            </div>
          ))
        )}
      </div>

      {/* Context Menu */}
      {contextMenu && (
        <div
          className="context-menu"
          style={{ left: contextMenu.x, top: contextMenu.y }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => {
            const doc = documentsList.find(d => d.id === contextMenu.docId)
            if (doc) handleRename(doc)
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
            </svg>
            إعادة تسمية
          </button>
          <button onClick={() => handleDuplicate(contextMenu.docId)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            نسخ
          </button>
          <div className="divider"></div>
          <button className="danger" onClick={() => handleDelete(contextMenu.docId)}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
            حذف
          </button>
        </div>
      )}

      {/* New Document Modal */}
      {showNewDocModal && (
        <div className="modal-overlay" onClick={() => setShowNewDocModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>مستند جديد</h3>
            <div className="form-group">
              <label>العنوان</label>
              <input
                type="text"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
                placeholder="أدخل عنوان المستند"
                autoFocus
              />
            </div>
            <div className="form-group">
              <label>القالب</label>
              <div className="template-grid">
                {templates.map((template) => (
                  <button
                    key={template.type}
                    className={`template-card ${newDocType === template.type ? 'selected' : ''}`}
                    onClick={() => setNewDocType(template.type)}
                  >
                    <span className="template-name">{template.nameAr}</span>
                    <span className="template-desc">{template.descriptionAr}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowNewDocModal(false)}>
                إلغاء
              </button>
              <button className="btn-create" onClick={handleCreateDocument} disabled={!newDocTitle.trim()}>
                إنشاء
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}

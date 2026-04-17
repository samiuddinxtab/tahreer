import { useState, useEffect, useCallback, useRef } from 'react'
import { documents, sessionRecovery, type SaveState, type DocumentType } from './db'
import { getDefaultContent } from './templates'

interface UseEditorReturn {
  content: string
  setContent: (content: string) => void
  saveState: SaveState
  lastSaved: Date | null
  createDocument: (title: string, type: DocumentType) => Promise<number>
  openDocument: (id: number) => Promise<void>
  renameDocument: (id: number, title: string) => Promise<void>
  deleteDocument: (id: number) => Promise<void>
  duplicateDocument: (id: number) => Promise<number>
  currentDocumentId: number | null
  currentDocumentTitle: string
  recoverSession: () => Promise<boolean>
}

export function useEditor(): UseEditorReturn {
  const [content, setContentState] = useState('')
  const [saveState, setSaveState] = useState<SaveState>('saved')
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const [currentDocumentId, setCurrentDocumentId] = useState<number | null>(null)
  const [currentDocumentTitle, setCurrentDocumentTitle] = useState('')
  
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingSaveRef = useRef<string>('')
  const isInitializedRef = useRef(false)

  // Debounced autosave
  const saveContent = useCallback(async (docId: number, newContent: string) => {
    if (!docId) return
    
    try {
      setSaveState('saving')
      await documents.update(docId, { content: newContent })
      setSaveState('saved')
      setLastSaved(new Date())
      
      // Save recovery data
      await sessionRecovery.saveRecoveryData(docId, newContent)
    } catch (error) {
      console.error('Autosave failed:', error)
      setSaveState('error')
    }
  }, [])

  // Set content with autosave trigger
  const setContent = useCallback((newContent: string) => {
    setContentState(newContent)
    pendingSaveRef.current = newContent
    
    if (currentDocumentId) {
      setSaveState('unsaved')
      
      // Clear existing timeout
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
      
      // Debounce save for 1 second
      saveTimeoutRef.current = setTimeout(() => {
        saveContent(currentDocumentId, newContent)
      }, 1000)
    }
  }, [currentDocumentId, saveContent])

  // Create new document
  const createDocument = useCallback(async (title: string, type: DocumentType): Promise<number> => {
    const defaultContent = getDefaultContent(type)
    const id = await documents.create(title, defaultContent, type)
    
    setCurrentDocumentId(id)
    setCurrentDocumentTitle(title)
    setContentState(defaultContent)
    setSaveState('saved')
    
    // Clear any recovery data for old document
    await sessionRecovery.clearRecoveryData()
    await sessionRecovery.saveRecoveryData(id, defaultContent)
    
    return id
  }, [])

  // Open existing document
  const openDocument = useCallback(async (id: number): Promise<void> => {
    const doc = await documents.getById(id)
    if (doc) {
      setCurrentDocumentId(id)
      setCurrentDocumentTitle(doc.title)
      setContentState(doc.content)
      setSaveState('saved')
      setLastSaved(doc.updatedAt)
      
      // Clear existing timeout
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
      
      // Save recovery data
      await sessionRecovery.saveRecoveryData(id, doc.content)
    }
  }, [])

  // Rename document
  const renameDocument = useCallback(async (id: number, title: string): Promise<void> => {
    await documents.rename(id, title)
if (currentDocumentId === id) {
      setCurrentDocumentTitle(title)
    }
  }, [currentDocumentId])

  // Delete document
  const deleteDocument = useCallback(async (id: number): Promise<void> => {
    await documents.delete(id)
    if (currentDocumentId === id) {
      setCurrentDocumentId(null)
      setCurrentDocumentTitle('')
      setContentState('')
      await sessionRecovery.clearRecoveryData()
    }
  }, [currentDocumentId])

  // Duplicate document
  const duplicateDocument = useCallback(async (id: number): Promise<number> => {
    const newId = await documents.duplicate(id)
    return newId
  }, [])

  // Recover session on startup
  const recoverSession = useCallback(async (): Promise<boolean> => {
    try {
      const recovery = await sessionRecovery.getRecoveryData()
      
      if (recovery && recovery.documentId) {
        const doc = await documents.getById(recovery.documentId)
        
        if (doc && doc.content === recovery.content) {
          return false
        }
        
        setCurrentDocumentId(recovery.documentId)
        if (doc) {
          setCurrentDocumentTitle(doc.title)
        }
        setContentState(recovery.content)
        setSaveState('unsaved')
        return true
      }
      return false
    } catch (error) {
      console.error('[useEditor] recoverSession error:', error)
      return false
    }
  }, [])

  // Initialize recovery on mount
  useEffect(() => {
    if (!isInitializedRef.current) {
      isInitializedRef.current = true
      recoverSession()
    }
  }, [recoverSession])

  // Save before unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (currentDocumentId && saveState === 'unsaved') {
        // Sync save (may not complete, but we try)
        const data = pendingSaveRef.current
        if (data !== undefined) {
          localStorage.setItem('tahreer_emergency_backup', JSON.stringify({
            documentId: currentDocumentId,
            content: data,
            timestamp: new Date().toISOString()
          }))
        }
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [currentDocumentId, saveState])

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [])

  return {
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
  }
}

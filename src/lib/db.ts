import Dexie, { type Table } from 'dexie'

export type DocumentType = 'fatwa' | 'article' | 'blank'
export type SaveState = 'saved' | 'saving' | 'unsaved' | 'error'

export interface Document {
  id?: number
  title: string
  content: string
  type: DocumentType
  createdAt: Date
  updatedAt: Date
  isDeleted: boolean
  syncStatus: 'pending' | 'synced' | 'failed'
  lastEditedPosition?: number
}

export interface SessionRecovery {
  documentId: number | null
  content: string
  timestamp: Date
}

export interface Settings {
  key: string
  value: unknown
}

export interface Tag {
  id?: number
  name: string
  color: string
}

export interface Folder {
  id?: number
  name: string
  parentId?: number
}

class TahreerDB extends Dexie {
  documents!: Table<Document>
  settings!: Table<Settings>
  tags!: Table<Tag>
  folders!: Table<Folder>

  constructor() {
    super('TahreerDB')
    this.version(2).stores({
      documents: '++id, title, type, createdAt, updatedAt, isDeleted, syncStatus',
      settings: 'key',
      tags: '++id, name',
      folders: '++id, name, parentId'
    })
  }
}

export const db = new TahreerDB()

export const documents = {
  async getAll(): Promise<Document[]> {
    return db.documents
      .where('isDeleted')
      .equals(0)
      .reverse()
      .sortBy('updatedAt')
  },

  async getRecent(limit: number = 10): Promise<Document[]> {
    return db.documents
      .where('isDeleted')
      .equals(0)
      .reverse()
      .sortBy('updatedAt')
      .then(docs => docs.slice(0, limit))
  },

  async search(query: string): Promise<Document[]> {
    const allDocs = await db.documents
      .where('isDeleted')
      .equals(0)
      .toArray()
    
    const lowerQuery = query.toLowerCase()
    return allDocs.filter(doc => 
      doc.title.toLowerCase().includes(lowerQuery) ||
      doc.content.toLowerCase().includes(lowerQuery)
    ).sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  },

  async getById(id: number): Promise<Document | undefined> {
    return db.documents.get(id)
  },

  async create(title: string, content: string = '', type: DocumentType = 'blank'): Promise<number> {
    const now = new Date()
    const id = await db.documents.add({
      title,
      content,
      type,
      createdAt: now,
      updatedAt: now,
      isDeleted: false,
      syncStatus: 'pending'
    })
    return id as number
  },

  async duplicate(id: number): Promise<number> {
    const original = await db.documents.get(id)
    if (!original) throw new Error('Document not found')
    
    const now = new Date()
    const newTitle = `${original.title} (نسخة)`
    const newId = await db.documents.add({
      title: newTitle,
      content: original.content,
      type: original.type,
      createdAt: now,
      updatedAt: now,
      isDeleted: false,
      syncStatus: 'pending'
    })
    return newId as number
  },

  async update(id: number, updates: Partial<Pick<Document, 'title' | 'content' | 'lastEditedPosition'>>): Promise<number> {
    return db.documents.update(id, {
      ...updates,
      updatedAt: new Date(),
      syncStatus: 'pending'
    })
  },

  async rename(id: number, newTitle: string): Promise<number> {
    return db.documents.update(id, {
      title: newTitle,
      updatedAt: new Date(),
      syncStatus: 'pending'
    })
  },

  async delete(id: number): Promise<void> {
    await db.documents.update(id, {
      isDeleted: true,
      updatedAt: new Date(),
      syncStatus: 'pending'
    })
  },

  async permanentDelete(id: number): Promise<void> {
    await db.documents.delete(id)
  },

  async getPendingSync(): Promise<Document[]> {
    return db.documents.where('syncStatus').equals('pending').toArray()
  },

  async markSynced(id: number): Promise<void> {
    await db.documents.update(id, { syncStatus: 'synced' })
  }
}

// Session recovery functions
export const sessionRecovery = {
  async saveRecoveryData(documentId: number | null, content: string): Promise<void> {
    await db.settings.put({
      key: 'sessionRecovery',
      value: {
        documentId,
        content,
        timestamp: new Date()
      } as SessionRecovery
    })
  },

  async getRecoveryData(): Promise<SessionRecovery | undefined> {
    const result = await db.settings.get('sessionRecovery')
    return result?.value as SessionRecovery | undefined
  },

  async clearRecoveryData(): Promise<void> {
    await db.settings.delete('sessionRecovery')
  }
}

// Tags functions
export const tags = {
  async getAll(): Promise<Tag[]> {
    return db.tags.toArray()
  },

  async create(name: string, color: string = '#666666'): Promise<number> {
    return db.tags.add({ name, color }) as Promise<number>
  },

  async delete(id: number): Promise<void> {
    await db.tags.delete(id)
  }
}

// Folders functions  
export const folders = {
  async getAll(): Promise<Folder[]> {
    return db.folders.toArray()
  },

  async create(name: string, parentId?: number): Promise<number> {
    return db.folders.add({ name, parentId }) as Promise<number>
  },

  async delete(id: number): Promise<void> {
    await db.folders.delete(id)
  }
}

export const settings = {
  async get<T>(key: string): Promise<T | undefined> {
    const result = await db.settings.get(key)
    return result?.value as T | undefined
  },

  async set(key: string, value: unknown): Promise<void> {
    await db.settings.put({ key, value })
  },

  async delete(key: string): Promise<void> {
    await db.settings.delete(key)
  }
}
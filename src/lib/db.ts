import Dexie, { type Table } from 'dexie'

export interface Document {
  id?: number
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
  isDeleted: boolean
  syncStatus: 'pending' | 'synced' | 'failed'
}

export interface Settings {
  key: string
  value: unknown
}

class TahreerDB extends Dexie {
  documents!: Table<Document>
  settings!: Table<Settings>

  constructor() {
    super('TahreerDB')
    this.version(1).stores({
      documents: '++id, title, createdAt, updatedAt, isDeleted, syncStatus',
      settings: 'key'
    })
  }
}

export const db = new TahreerDB()

export const documents = {
  async getAll(): Promise<Document[]> {
    return db.documents.where('isDeleted').equals(0).toArray()
  },

  async getById(id: number): Promise<Document | undefined> {
    return db.documents.get(id)
  },

  async create(title: string, content: string = ''): Promise<number> {
    const now = new Date()
    const id = await db.documents.add({
      title,
      content,
      createdAt: now,
      updatedAt: now,
      isDeleted: false,
      syncStatus: 'pending'
    })
    return id as number
  },

  async update(id: number, updates: Partial<Pick<Document, 'title' | 'content'>>): Promise<number> {
    return db.documents.update(id, {
      ...updates,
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

  async getPendingSync(): Promise<Document[]> {
    return db.documents.where('syncStatus').equals('pending').toArray()
  },

  async markSynced(id: number): Promise<void> {
    await db.documents.update(id, { syncStatus: 'synced' })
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
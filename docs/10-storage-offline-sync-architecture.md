# 10-storage-offline-sync-architecture.md

## Document Status

Storage and offline-first architecture specification for Tahreer v1. Local-first with additive cloud sync in v2+.

---

## 1. Storage Architecture Overview

### Layered Storage Model

```
Application Layer
  └── State (in-memory)
  └── Editor Document (in-memory)
  └── UI State (in-memory)
         ↓
Persistence Layer
  └── IndexedDB (primary store)
  └── Local filesystem (user-selected exports)
  └── Cache (service worker)
         ↓
Cloud Layer (v2+)
  └── Encrypted upload queue
  └── Conflict resolution
  └── Selective sync
```

### Design Principles
- **Local-first**: All functionality works without network
- **Additive sync**: Cloud features don't affect local operation
- **User ownership**: Local files are source of truth
- **No lock-in**: Exportable formats, no proprietary formats

---

## 2. IndexedDB Data Model

### Database Schema

#### Object Stores

##### `documents`
```javascript
{
  id: UUID,
  title: string,
  slug: string,
  type: 'fatwa' | 'article' | 'manuscript' | 'blank',
  status: 'draft' | 'published' | 'archived',
  language: 'ur' | 'ar' | 'en' | string,
  content: string,  // Markdown or plain text
  metadata: {
    tags: string[],
    references: string[],
    category: string,
    createdAt: ISO timestamp,
    modifiedAt: ISO timestamp,
    wordCount: number
  },
  uiState: {
    cursorPosition: { line, ch },
    scrollPosition: { x, y },
    selectedPane: 'editor' | 'preview' | 'files',
    outlineExpanded: boolean
  },
  exportSettings: {
    format: 'markdown' | 'html' | 'pdf',
    includeFrontmatter: boolean,
    pdfOptions: object
  },
  version: number,  // For conflict detection
  deleted: boolean  // Soft delete flag
}
```

##### `files`
```javascript
{
  id: UUID,
  documentId: UUID,  // Reference to documents store
  path: string,  // User-selected file path
  name: string,
  size: number,
  lastModified: ISO timestamp,
  format: 'md' | 'html' | 'pdf',
  syncState: 'pending' | 'uploaded' | 'failed'
}
```

##### `sync_queue` (v2+)
```javascript
{
  id: UUID,
  documentId: UUID,
  operation: 'create' | 'update' | 'delete',
  encryptedData?: ArrayBuffer,
  timestamp: ISO timestamp,
  priority: 'high' | 'normal' | 'low',
  conflict: boolean,
  resolved: boolean
}
```

##### `cache`
```javascript
{
  key: string,
  data: any,
  timestamp: ISO timestamp,
  ttl: number  // Time-to-live in ms
}
```

### Database Operations

#### CRUD Pattern
- **Create**: `db.add('documents', document)`
- **Read**: `db.get('documents', id)` or `db.getAll('documents')`
- **Update**: `db.put('documents', updatedDoc)`
- **Delete**: `db.delete('documents', id)` (soft delete)

#### Transaction Management
- **Atomic operations**: All related stores updated together
- **Error handling**: Rollback on failure
- **Retry logic**: Exponential backoff for failed operations
- **Backup**: Periodic snapshot of entire database

---

## 3. Offline-First Data Flow

### Document Creation
```
1. User creates new document
2. Generate UUID and timestamp
3. Store in IndexedDB 'documents' (status: 'draft')
4. Update in-memory state
5. Show in file list immediately
6. Auto-save every 30 seconds
```

### Document Editing
```
1. User types in editor
2. Update in-memory document state
3. Debounced save to IndexedDB (30s interval)
4. Update file modification timestamp
5. If conflict detected → flag for resolution
```

### Document Deletion
```
1. User deletes document
2. Mark as deleted (soft delete) in IndexedDB
3. Remove from active file list UI
4. Keep data for recovery (30-day retention)
5. Add to sync queue if cloud sync enabled
```

### Document Recovery
```
1. User accesses "Recently Deleted"
2. Query IndexedDB for deleted documents
3. Show recovery options with timestamps
4. Restore: unmark deleted flag, update timestamp
5. Remove from recovery queue
```

---

## 4. Conflict Resolution

### Conflict Detection
- **Version numbers**: Increment on each save
- **Timestamp comparison**: Detect out-of-order updates
- **Content hash**: Identify actual content changes
- **User presence**: Track active editors (v2+)

### Conflict Resolution Strategies

#### Local Wins (Default)
- User's local changes always take precedence
- Prompt user on potential data loss
- Keep both versions with merge suggestions

#### Automatic Merge
- **Non-overlapping changes**: Apply both
- **Overlapping text**: Prefer local changes
- **Reference updates**: Merge intelligently
- **Metadata**: Combine non-conflicting fields

#### Manual Resolution (v2+)
- **Side-by-side diff**: Show local vs cloud
- **Accept/Reject options**: Per-change decisions
- **Merge editor**: Interactive conflict resolution
- **Save both versions**: Keep conflicted copies

### Sync Queue Processing
```
1. Check network connectivity
2. Pull remote changes (if any)
3. Detect conflicts
4. Apply resolution strategy
5. Push local changes
6. Update sync state
7. Retry failed operations
```

---

## 5. Performance Optimizations

### IndexedDB Optimization
- **Indexing**: Create indexes on frequently queried fields
  - `documents:title`, `documents:modifiedAt`
  - `files:documentId`, `files:syncState`
- **Pagination**: Limit query results (100 docs/page)
- **Compression**: LZ-string for large text content
- **Selective loading**: Only load visible documents

### Memory Management
- **Document pooling**: Reuse document objects
- **Garbage collection**: Clean up deleted documents
- **Cache limits**: Max 50MB cache size
- **Lazy loading**: Load content on demand

### Write Optimization
- **Batched writes**: Group multiple operations
- **Background sync**: Queue writes when busy
- **Debouncing**: 300ms minimum between saves
- **Incremental updates**: Only changed data

### Read Optimization
- **Memoization**: Cache frequent queries
- **Index-based lookups**: Use database indexes
- **Pre-fetching**: Load related documents
- **Streaming**: Process large datasets incrementally

---

## 6. File System Integration

### User-Initiated File Access
- **Open dialog**: Select existing files to import
- **Save dialog**: User chooses location for exports
- **Directory access**: Optional directory picker (v2+)
- **Drag & drop**: Import files via file system

### Export Flow
```
1. User triggers export (Markdown/HTML/PDF)
2. Generate export content
3. Show download dialog with filename suggestion
4. Browser handles file download
5. Update sync queue if cloud enabled
```

### File Naming Strategy
- **Slug generation**: URL-safe from title
- **Language detection**: `.ur.md` or `.ar.md` suffix
- **Date prefix**: `YYYYMMDD-title.md`
- **Conflict handling**: Append ` (1)`, ` (2)` etc.

### Import Flow
```
1. User selects file via dialog
2. Read file content
3. Detect format (Markdown/HTML/PDF)
4. Parse content into document structure
5. Create new document in IndexedDB
6. Show import success notification
```

---

## 7. Cloud Sync Architecture (v2+)

### Additive Layer Design
- **Never blocking**: Cloud operations don't affect local UI
- **Queue-based**: Operations wait for connectivity
- **Conflict-aware**: Detect and resolve conflicts
- **User control**: Opt-in, can be disabled

### Encrypted Upload Queue
```javascript
{
  id: UUID,
  documentId: UUID,
  encryptedContent: ArrayBuffer,  // AES-GCM encryption
  encryptionKey: ArrayBuffer,  // User-specific key
  metadata: {
    operation: 'create' | 'update' | 'delete',
    timestamp: ISO timestamp,
    deviceId: string
  },
  retryCount: 0,
  maxRetries: 3
}
```

### Sync Process
1. **Check connectivity**: Online/offline status
2. **Process queue**: Encrypt and upload pending operations
3. **Pull changes**: Download remote changes
4. **Conflict detection**: Compare versions
5. **Resolution**: Apply strategy (local wins, merge, or prompt)
6. **Update state**: Mark as synced, update timestamps

### Selective Sync
- **Per-document opt-in**: User chooses which to sync
- **Bandwidth awareness**: Throttle on slow connections
- **Storage awareness**: Pause if local storage low
- **Priority system**: Recent changes first

---

## 8. Security & Privacy

### Data Protection
- **Local storage**: Data never leaves device (v1)
- **Encryption**: AES-GCM for cloud sync (v2+)
- **Key management**: User-controlled encryption keys
- **No telemetry**: No tracking or analytics

### Privacy Safeguards
- **No accounts required**: Local operation doesn't need login
- **No data collection**: No user behavior tracking
- **Export control**: User chooses what to share
- **Access control**: Browser sandbox protection

### Security Model
- **CSP**: Strict Content Security Policy
- **No eval**: Prevent code injection
- **Sanitized output**: HTML entity encoding
- **File system access**: User-granted only

---

## 9. Offline Capabilities

### Fully Offline Operation
- **Document creation**: No network needed
- **Document editing**: Purely local
- **Export generation**: Local processing
- **Search**: IndexedDB queries
- **Preview**: Local rendering

### Network Independence
- **No API calls**: All data local
- **No authentication**: No login required
- **No dependencies**: Service workers optional
- **Portable**: Works on any device

### Graceful Degradation
- **Feature detection**: Enable/disable based on capability
- **Fallback UI**: Simplified interface when needed
- **Clear messaging**: Explain limitations
- **Recovery options**: Restore functionality when back online

---

## 10. Monitoring & Debugging

### Local Debug Tools
- **Storage inspector**: View IndexedDB contents
- **Sync queue viewer**: Monitor pending operations
- **Performance metrics**: Local timing information
- **Error logs**: Client-side error capture

### Debug Features
- **Reset storage**: Clear all data
- **Export database**: Backup document store
- **Import database**: Restore from backup
- **Clear cache**: Free up space

### Health Checks
- **Database integrity**: Verify object store consistency
- **Storage limits**: Warn before hitting limits
- **Index status**: Verify indexes are working
- **Sync health**: Monitor queue backlog

---

## 11. Testing Strategy

### Unit Tests
- **Database operations**: CRUD operations
- **Conflict detection**: Version comparison logic
- **Encryption**: AES-GCM encryption/decryption
- **Queue management**: Sync queue operations

### Integration Tests
- **Offline workflow**: Create-edit-delete offline
- **Sync process**: Queue processing and conflict resolution
- **Import/export**: File format roundtrip
- **Recovery**: Crash recovery scenarios

### Performance Tests
- **Large documents**: 100+ page handling
- **Many documents**: 1000+ document management
- **Sync performance**: Queue processing speed
- **Memory usage**: Memory footprint measurement

---

## 12. Migration Path (v1 → v2+)

### Schema Evolution
- **Version field**: Track database schema version
- **Migration scripts**: Transform old data formats
- **Backward compatibility**: Old readers can read new data
- **Gradual rollout**: Feature flags for new capabilities

### User Experience
- **Seamless upgrade**: No manual data migration
- **Opt-in features**: Cloud sync requires explicit enable
- **Clear benefits**: Show value of new features
- **Zero disruption**: Existing workflows unchanged

---

## 13. Future Extensions

### Planned v2+ Features
- **Real-time collaboration**: Multi-user editing
- **Version history**: Document timeline
- **Cloud storage integration**: Drive, Dropbox
- **Advanced conflict resolution**: ML-based merge
- **Shared documents**: Invite-based collaboration

### Infrastructure
- **Backend service**: Document sync server
- **Authentication**: Optional account system
- **Storage service**: Cloud file storage
- **API layer**: REST or GraphQL interface

### Enhanced Capabilities
- **Search indexing**: Full-text search
- **Version control**: Git-like history
- **Template gallery**: Shared templates
- **Export marketplace**: Community templates
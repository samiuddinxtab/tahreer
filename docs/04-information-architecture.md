# 04-information-architecture.md

## Document Status

Binding information architecture for Tahreer v1. All navigation, search, and content organization must follow this structure.

---

## 1. Content Domain Model

### Core Entities

#### Document
- Unique identifier (UUID)
- Title (multilingual: Urdu primary, English secondary)
- Slug (URL-safe, transliterated from title)
- Type: `fatwa` | `article` | `manuscript` | `blank`
- Status: `draft` | `published` | `archived`
- Language: primary (Urdu/Arabic) with optional English
- Metadata: tags, references, categories, date_created, date_modified
- Content blocks: structured text with inline references
- Export formats: Markdown, HTML, PDF (YAML frontmatter included)

#### Reference
- Type: `quran` | `hadith` | `book` | `article` | `personal`
- Citation text (multilingual)
- Original source reference
- Verification status

#### Tag
- Hierarchical taxonomy
- Localized names (Urdu/English)
- Category membership
- Search weighting

### Taxonomy

#### Topics (Urdu-first, with English aliases)
- `fiqh` → jurisprudence, Islamic law
- `tafseer` → Quranic exegesis
- `hadith` → prophetic traditions
- `akhlaq` → ethics, character
- `tazkiyah` → purification, spiritual development
- `siyasah` → governance, politics
- `ilm` → knowledge, science
- `adab` → literature, adab

#### Categories
- Primary content types (Fatwa, Article, Manuscript)
- Secondary organization (Thematic, Chronological, Legal school)
- Difficulty levels (Beginner, Intermediate, Advanced)

---

## 2. Navigation Structure

### Primary Navigation (Desktop: 3-panel layout)

#### Left Panel: File System
```
Documents/
├── Fatwas/
│   ├── By Topic/
│   ├── By Date/
│   └── Drafts/
├── Articles/
│   ├── Series/
│   ├── Individual/
│   └── Research/
├── Manuscripts/
│   ├── Active/
│   ├── Archived/
│   └── Templates/
└── References/
    ├── Sources/
    └── Citations/
```

#### Center Panel: Editor
- Active document with real-time preview split
- Outline view for long documents
- Search within document
- Reference manager panel

#### Right Panel: Preview & Export
- Live HTML preview
- Markdown source view
- Export controls (format selection)
- Metadata editor

### Mobile Navigation (Single focus pane)
- Tab-based switching: Files | Editor | Preview
- Bottom navigation for primary modes
- Quick access to recent documents
- Search overlay

---

## 3. Search & Discovery

### Local Search (offline-first)
- Index document titles, headings, and content
- Tag-based filtering
- Type-ahead suggestions
- Fuzzy matching for Urdu script
- No network dependency

### Search Operators
- `tag:fiqh` - Filter by topic
- `#reference` - Find by citation key
- `status:draft` - Filter by status
- `language:urdu` - Primary language filter
- `export:pdf` - Filter by export format

### Sorting
- Date modified (default)
- Title (alphabetical, language-aware)
- Usage frequency
- Custom ordering (user-defined)

---

## 4. URL & Routing Design

### Local-Only Routes
- `file:///documents/{uuid}` - Direct document access
- `tahreer://editor` - Editor home
- `tahreer://search?q=...` - Search results
- `tahreer://export/{uuid}?format=...` - Export trigger

### Data Storage
- All data in IndexedDB
- File system access via user-initiated save/open dialogs
- No server routes or API dependencies

---

## 5. Content Relationships

### Cross-References
- Internal document links via UUID
- Citation-based relationships
- Tag-based content discovery
- Series and part numbering

### Inheritance
- Template inheritance (base templates for document types)
- Style inheritance (consistent typography across exports)
- Metadata inheritance (default tags, categories per document type)

---

## 6. Scalability Considerations

### Performance Budgets
- Initial load: < 2 seconds on mid-tier devices
- Document open: < 500ms for 50-page documents
- Search: < 300ms for full-index queries
- Export: < 5 seconds for 100-page documents

### Storage Limits
- IndexedDB: No hard limit (browser-dependent)
- Practical: Up to 10,000 documents with metadata
- Large attachments: Warn user, suggest external storage

### Indexing Strategy
- Incremental indexing on document save
- Background indexing for search
- Lazy-loading of document content for search results

---

## 7. Security & Privacy Architecture

### Data Isolation
- Each document isolated by UUID
- No cross-document data leakage
- User-granted file system access only at save/open

### Content Security
- Sanitized HTML preview (no scripts)
- Strict CSP: no eval, no inline scripts
- Content-Security-Policy headers for exported HTML

### Export Safety
- Export triggers explicit user action
- No automatic cloud upload in v1
- Export files contain only user data

---

## 8. Future Extensions

### Planned Additive Features
- Encrypted cloud sync (v2+)
- Collaborative editing (v3+)
- Version history (v2+)
- Integration with reference managers (v2+)

### Architecture Flexibility
- Plugin system for export formats
- Modular renderer pipeline
- Pluggable storage backends (IndexedDB, localStorage, file system)

---

## 9. Validation Rules

### Document Consistency
- Every document must have valid type and status
- References must resolve to existing documents (when possible)
- Tags must be from controlled vocabulary or free-form

### Export Validation
- Markdown must be valid CommonMark
- HTML must be well-formed
- PDF must be renderable without errors

### User Actions
- All destructive actions require confirmation
- Unsaved changes trigger warnings on navigation
- Export failures provide actionable error messages
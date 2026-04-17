# 07-editor-engine-spec.md

## Document Status

Core editor engine specification for Tahreer v1. CodeMirror 6 based implementation with explicit RTL/bidi support.

---

## 1. Editor Architecture

### Core Stack
- **Framework**: CodeMirror 6 (prose mirror + custom schema)
- **Language**: TypeScript with strict mode
- **Build**: Vite with ES modules
- **Storage**: IndexedDB via direct API (no Dexie wrapper to minimize dependencies)

### Component Structure
```
Editor/
├── State/              // Editor state management
│   ├── schema.ts       // ProseMirror schema
│   ├── plugins.ts      // CodeMirror extensions
│   └── storage.ts      // IndexedDB persistence
├── Commands/           // Editor commands
│   ├── formatting.ts
│   ├── references.ts
│   └── navigation.ts
├── Views/              // Custom editor views
│   ├── main.ts
│   └── toolbar.ts
└── RTL/                // RTL-specific handling
    ├── bidi.ts
    └── punctuation.ts
```

---

## 2. CodeMirror 6 Configuration

### Schema Definition

#### Node Types
```typescript
// Document structure
const schema = new Schema({
  nodes: addListNodes({
    doc: { content: "block+" },
    paragraph: {}
    // ... other nodes
  }, "paragraph block*"),
  marks: {} // Custom marks for references, etc.
});
```

#### Content Model
- **Document**: Container for blocks
- **Paragraph**: Text blocks with inline formatting
- **OrderedList / BulletList**: List structures with proper indentation
- **ListItem**: List items with nesting support
- **HardBreak**: Line breaks within paragraphs
- **Text**: Plain text with mark overlays

### Editor Extensions

#### Core Extensions
- **Undo/Redo**: Built-in CodeMirror undo manager
- **Input Rules**: Smart punctuation, quote handling
- **Selection Keymap**: Navigation and editing shortcuts
- **Text Selection**: Bidirectional-aware selection

#### Custom Extensions
- **Reference Auto-Complete**: Citation suggestions
- **RTL Keyboard Navigation**: Right-to-left movement priority
- **Script Detection**: Per-character format switching

---

## 3. RTL/Bidi Implementation

### Bidi Plugin Configuration

#### Primary Direction
- **Default**: `rtl` (Urdu/Arabic)
- **Fallback**: `ltr` for English/code segments
- **Algorithm**: Unicode Bidirectional Algorithm (UAX #9)

#### Direction-Aware Features

##### Text Input
- **Character insertion**: Respects current directional run
- **Word movement**: Ctrl+←/→ respects word boundaries in script
- **Line navigation**: Home/End move to logical start/end

##### Selection
- **Directional selection**: Shift+arrow follows text direction
- **Block selection**: Per paragraph direction context
- **Cross-script selection**: Preserves directional boundaries

##### Cursor Movement
- **Word boundaries**: Script-aware word navigation
- **Line boundaries**: Direction-appropriate line start/end
- **Screen boundaries**: Viewport-aware scrolling

### Punctuation Handling

#### Right-Side Punctuation (RTL)
- Periods, commas, semicolons: Right-side positioning
- Quotes: Opening/closing adapted to direction
- Brackets: Matched pairs respect reading direction

#### Special Cases
- **Mixed-direction quotes**: Visual order vs. logical order
- **Numbers**: Eastern Arabic numerals (٠١٢٣...)
- **Latin script within RTL**: Isolate and treat as LTR segment

---

## 4. Content Mode: Short-Form

### Characteristics
- **Quick capture**: Instant startup, minimal UI
- **Focused editing**: Single paragraph emphasis
- **Rapid export**: One-click Markdown export
- **Metadata-light**: Minimal frontmatter

### Workflow
1. Open editor → blank document
2. Write title (optional)
3. Write content
4. Export as Markdown
5. Done

**Performance**: Optimized for < 100ms keypress latency

---

## 5. Content Mode: Long-Form

### Characteristics
- **Outline navigation**: Persistent section list
- **Section jumping**: Fast heading navigation
- **Persistent cursor**: Restore position on reopen
- **Heavy metadata**: Full YAML frontmatter support

### Workflow
1. Open or create document
2. Build outline with heading hierarchy
3. Use outline panel for navigation
4. Write with section focus
5. Export with full metadata

**Performance**: Optimized for smooth 60fps scrolling with 100+ sections

---

## 6. Editor Commands

### File Operations
- `Ctrl+N`: New document (select template)
- `Ctrl+O`: Open document (file picker)
- `Ctrl+S`: Save locally (auto)
- `Ctrl+Shift+S`: Save as...
- `Ctrl+W`: Close document

### Editing
- `Ctrl+Z`: Undo
- `Ctrl+Y`: Redo
- `Ctrl+B`: Bold (adds `**` markup)
- `Ctrl+I`: Italic (adds `*` markup)
- `Ctrl+K`: Insert link
- `Ctrl+Space`: Reference autocomplete

### Navigation
- `Ctrl+G`: Go to heading
- `Ctrl+F`: Find in document
- `Ctrl+H`: Replace (local only)
- `Ctrl+[/]`: Increase/decrease list nesting

### Export
- `Ctrl+Shift+E`: Export menu
- `Ctrl+Shift+P`: Preview
- `Ctrl+Enter`: Quick export (last used format)

### RTL-Specific
- `Ctrl+Shift+L`: Toggle LTR/RTL segment isolation
- `Ctrl+Shift+D`: Direction-aware duplicate line

---

## 7. Document State Management

### Autosave Strategy
- **Interval**: Every 30 seconds during active typing
- **Debounce**: 1000ms after typing stops
- **Versioning**: Keep last 10 versions in memory
- **Conflict**: Local version always wins (user's text)

### Recovery
- **Crash recovery**: Restore last saved state
- **Unsaved changes**: Warn on navigation
- **Version history**: Accessible via file menu
- **Manual save**: Explicit Ctrl+S always available

### Storage Format
```json
{
  "version": 1,
  "title": "Document title",
  "content": "...",
  "metadata": {
    "type": "fatwa",
    "tags": ["fiqh", "jurisprudence"],
    "created": "ISO timestamp",
    "modified": "ISO timestamp"
  },
  "cursorPosition": { line, ch }
}
```

---

## 8. Performance Optimizations

### Rendering
- **Virtual scrolling**: Only render visible content
- **Incremental parsing**: Update changed DOM only
- **Debounced preview**: 500ms after typing stops

### Memory Management
- **Document pooling**: Reuse editor instances
- **Garbage collection**: Clear detached nodes
- **Lazy loading**: Load plugins on demand

### Large Document Handling
- **Chunked loading**: Load in 50-page segments
- **Progressive rendering**: Show content as it loads
- **Export streaming**: Generate output incrementally

**Performance Targets**:
- 100-page document: < 2s open, < 100ms keypress
- 500KB text: < 500ms render time
- Memory: < 50MB for 100 pages

---

## 9. Custom Markup for Academic Content

### Inline References
```markdown
{Quran|2:255} - Quranic reference
{Hadith|Bukhari:1234} - Hadith citation
{Book|Author2020:45} - Book reference
```

### Semantic Tags
- `[faq]` - Frequently asked question block
- `[proof]` - Proof or evidence section
- `[refutation]` - Counter-argument
- `[note]` - Side note or commentary

### Export Mapping
- `[faq]` → `<section class="faq">`
- `[proof]` → `<blockquote>`
- `[refutation]` → `<aside>`
- `[note]` → `<details>`

---

## 10. Plugin Architecture

### Extensibility Points
- **New node types**: Schema extension API
- **New marks**: Inline formatting extensions
- **Custom commands**: Command registration
- **Export filters**: Post-processing hooks

### Third-Party Integration
- **Reference managers**: Zotero, Mendeley (future)
- **Dictionary services**: Word/phrase lookup
- **Translation APIs**: Machine translation (opt-in)

---

## 11. Testing Strategy

### Unit Tests
- **Schema validation**: Node/mark structure
- **Command execution**: Command correctness
- **Storage**: Save/load roundtrip
- **Export**: Format correctness

### Integration Tests
- **RTL workflows**: Full Urdu composition
- **Mixed script**: Urdu-English interaction
- **Export fidelity**: Roundtrip consistency
- **Recovery**: Crash simulation

### Performance Tests
- **Keypress latency**: < 100ms target
- **Memory usage**: Monitor over 100-page sessions
- **Export time**: Scalability up to 500 pages

---

## 12. Security Considerations

### Content Security
- **No eval**: Strict CSP, no dynamic code execution
- **Sanitization**: Clean HTML in preview
- **Isolation**: Per-document state separation
- **File access**: User-initiated only

### Input Validation
- **Mark injection**: Prevent malformed markup
- **Reference validation**: Sanitize citation keys
- **File paths**: Prevent directory traversal
- **Storage limits**: Prevent resource exhaustion

---

## 13. Debugging & Development

### Developer Tools
- **State inspector**: Examine editor state
- **Performance panel**: Track rendering times
- **Storage viewer**: Inspect IndexedDB
- **Export preview**: Live output rendering

### Logging
- **Action log**: User actions (local only)
- **Error reporting**: Local error capture
- **Performance metrics**: Dev-only tracking
- **No telemetry**: All logs local

---

## 14. Future Enhancements

### Planned Features (v2+)
- **Real-time collaboration**: Operational transforms
- **Version control**: Git integration
- **Reference database**: Local citation management
- **Grammar checking**: Language-specific rules
- **Accessibility tools**: Enhanced screen reader support

### Architecture Extensions
- **Plugin system**: Third-party extensions
- **Custom schemas**: Domain-specific document types
- **Alternative renderers**: LaTeX, DOCX export
- **Multi-user editing**: Shared document sessions
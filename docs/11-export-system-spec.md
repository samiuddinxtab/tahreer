# 11-export-system-spec.md

## Document Status

Export system specification for Tahreer v1. Multiple format exports with AST-based processing.

---

## 1. Export Architecture Overview

### Export Pipeline
```
Editor Document (Markdown/AST)
        ↓
   AST Transformation
        ↓
   Format-Specific Renderers
        ↓
   Output Generation
        ↓
   File Download
```

### Design Principles
- **AST-based**: Single source of truth, format-agnostic processing
- **Modular**: Pluggable renderers for each export format
- **Lossless**: Round-trip fidelity where possible
- **Fast**: Streaming generation for large documents
- **Extensible**: Easy addition of new formats

---

## 2. AST (Abstract Syntax Tree) Structure

### Node Types

#### Document Node
```javascript
{
  type: 'document',
  children: [Node],
  metadata: {
    title: string,
    slug: string,
    date: ISO timestamp,
    category: string,
    tags: string[],
    description: string,
    draft: boolean
  }
}
```

#### Block Nodes
- **paragraph**: Text block
- **heading**: { level: 1-6, children: [text] }
- **list**: { ordered: boolean, start: number, children: [list_item] }
- **list_item**: { checked: boolean?, children: [block] }
- **blockquote**: { children: [block] }
- **code_block**: { language: string, children: [text] }
- **table**: { align: ['left'|'center'|'right'][], children: [table_row] }
- **table_row**: { children: [table_cell] }
- **table_cell**: { colspan: number, children: [block] }
- **thematic_break**: Horizontal rule
- **footnote_definition**: { identifier: string, children: [block] }

#### Inline Nodes
- **text**: { value: string, marks: [Mark] }
- **emphasis**: { children: [inline] }
- **strong**: { children: [inline] }
- **link**: { url: string, title: string?, children: [inline] }
- **image**: { url: string, title: string?, alt: string }
- **code**: { value: string, language: string? }
- **footnote_reference**: { identifier: string }
- **softbreak**: Line break in middle of paragraph
- **hardbreak**: Forced line break

#### Mark Types
- **bold**: Strong emphasis
- **italic**: Emphasis
- **underline**: Underline (less common in Urdu)
- **strikethrough**: Deleted text
- **superscript**: Mathematical/exponential
- **subscript**: Chemical/mathematical
- **color**: Text color (for emphasis)
- **rtl**: Right-to-left override
- **ltr**: Left-to-right override
- **smallcaps**: Small capital letters
- **underline-dotted**: Dotted underline

---

## 3. Format-Specific Renderers

### Markdown Renderer

#### Output Format
```markdown
---
title: "Document Title"
slug: "document-slug"
date: 2026-04-17
category: "فقہ"
tags:
  - فقه
  - law
description: "Document description"
draft: false
---

# Main Heading

## Subheading

Text with **bold** and *italic*.

- List item 1
- List item 2
  - Nested item

[Link text](https://example.com)

> Blockquote
```

#### Features
- **YAML frontmatter**: All metadata included
- **Unicode preservation**: Full UTF-8 support
- **RTL handling**: Direction marks where needed
- **Reference formatting**: Footnotes and citations

### HTML Renderer

#### Output Format
```html
<!DOCTYPE html>
<html lang="ur" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document Title</title>
  <style>
    /* Embedded print styles */
    body { font-family: 'Mehr Nastaliq Web', serif; direction: rtl; }
    @media print { /* Print-specific styles */ }
  </style>
</head>
<body>
  <article>
    <h1 id="doc-title">Document Title</h1>
    <div class="metadata">
      <time datetime="2026-04-17">April 17, 2026</time>
    </div>
    <p>Text with <strong>bold</strong> and <em>italic</em>.</p>
  </article>
</body>
</html>
```

#### Features
- **Semantic HTML5**: Proper element hierarchy
- **RTL attributes**: `dir="rtl"` on appropriate elements
- **Embedded styles**: Print-optimized CSS
- **Accessibility**: ARIA labels, proper landmarks
- **Sanitization**: No script elements

### PDF Renderer

#### PDF Structure
- **Page size**: A4 (210×297mm) or Letter (8.5×11in)
- **Margins**: 1cm on all sides (configurable)
- **Columns**: Single column, justified text
- **Headers**: Document title and date (optional)
- **Footers**: Page numbers

#### Typography
- **Main font**: Mehr Nastaliq Web (body text)
- **Fallback**: Amiri (Arabic content)
- **Monospace**: Noto Sans Mono (code blocks)
- **Font sizes**: Hierarchy from H1 (32px) to body (16px)
- **Line height**: 1.8 for body, 1.4 for headings

#### Features
- **Page breaks**: Smart breaks at headings, lists, tables
- **Widow/orphan control**: Prevent single lines at page tops/bottoms
- **Hyphenation**: Language-aware (Urdu/Arabic)
- **Running headers**: Document title on each page
- **TOC generation**: Automatic from heading hierarchy

### JSON/AST Export

#### Format
```json
{
  "version": 1,
  "metadata": {
    "title": "Document Title",
    "slug": "document-slug",
    "date": "2026-04-17T00:00:00Z",
    "category": "فقہ",
    "tags": ["فقہ", "law"],
    "description": "Document description",
    "draft": false
  },
  "content": {
    "type": "document",
    "children": [
      {
        "type": "paragraph",
        "children": [
          {
            "type": "text",
            "value": "Document content",
            "marks": []
          }
        ]
      }
    ]
  }
}
```

#### Features
- **Complete fidelity**: Exact representation of document structure
- **Version tracking**: Schema version for compatibility
- **Portable**: Can be re-imported to restore document
- **Tool-agnostic**: Can be processed by any compatible tool

---

## 4. Export Workflow

### User Flow

1. **Trigger Export**
   - User selects format from menu
   - Optional settings dialog (metadata, options)
   - Preview shown if requested

2. **Generate Output**
   - Convert document to AST
   - Apply format-specific renderer
   - Generate output string/binary

3. **Download**
   - Browser downloads file with proper MIME type
   - Filename suggested based on document title
   - User can choose save location

4. **Post-Export**
   - Add to sync queue (if cloud enabled)
   - Show export confirmation
   - Offer to open file location

### Batch Export
- **Multiple formats**: Generate all formats at once
- **Bulk operations**: Export multiple documents
- **Queue processing**: Handle large exports without blocking

---

## 5. Format Comparison

| Feature | Markdown | HTML | PDF | JSON/AST |
|---------|----------|------|-----|----------|
| **Readability** | ✓ Excellent | ✓ Good | ✓ Good | ✓ Machine-only |
| **Editability** | ✓ Direct | ✓ Direct | ✗ Requires tool | ✓ Direct |
| **Formatting Fidelity** | ✓ Good | ✓ Excellent | ✓ Excellent | ✓ Perfect |
| **RTL Support** | ✓ Partial | ✓ Excellent | ✓ Excellent | ✓ Perfect |
| **Metadata Support** | ✓ YAML frontmatter | ✓ HTML meta | ✓ PDF metadata | ✓ Complete |
| **Cross-platform** | ✓ Universal | ✓ Universal | ✓ Universal | ✓ Universal |
| **Print Ready** | ✗ Limited | ✗ Limited | ✓ Excellent | ✗ No layout |
| **Schema Preservation** | ✗ Limited | ✗ Limited | ✗ Limited | ✓ Perfect |

---

## 6. Advanced Features

### Template System
- **Built-in templates**: Fatwa, Article, Manuscript, Blank
- **Custom templates**: User-defined structures
- **Template variables**: Dynamic content insertion
- **Template inheritance**: Base templates with overrides

### Citation Management
- **Footnote numbering**: Automatic sequential numbering
- **Citation style**: Configurable (APA, MLA, Chicago, etc.)
- **Bibliography generation**: Auto-generated from references
- **Link back**: Footnotes link to citations

### Table of Contents
- **Auto-generation**: From heading hierarchy
- **Depth control**: Configurable heading levels
- **Hyperlinks**: Clickable TOC entries
- **Update on edit**: Regenerate when structure changes

### Image Handling
- **Alt text**: Required, included in all exports
- **Width/height**: Optional sizing attributes
- **Alignment**: Left/center/right where supported
- **Caption support**: Optional figure captions

---

## 7. Performance Optimizations

### Rendering Performance
- **Streaming generation**: Output as content is processed
- **Incremental export**: Large documents in chunks
- **Cache reuse**: Memoize expensive operations
- **Web Workers**: Offload heavy processing

### Memory Management
- **Stream processing**: Don't load entire document in memory
- **Chunked output**: Generate output in pieces
- **Buffer management**: Reuse buffers where possible
- **Garbage collection**: Explicit cleanup of temporary data

### Large Document Handling
- **Progress indicators**: Show export progress
- **Cancellation support**: Allow aborting long exports
- **Memory limits**: Warn before hitting limits
- **Chunk size tuning**: Adaptive chunk sizing

---

## 8. Error Handling

### Validation Errors
- **Invalid characters**: Report with position
- **Malformed structure**: Suggest fixes
- **Missing dependencies**: Warn about missing fonts
- **Format limits**: Warn about exceeding format limits

### Export Failures
- **Graceful degradation**: Fall back to simpler format
- **Partial export**: Export what can be exported
- **Error reporting**: Clear error messages
- **Recovery options**: Retry, save partial, cancel

### File System Errors
- **Permission errors**: Guide user to retry with permissions
- **Disk full**: Warn and suggest cleanup
- **Path conflicts**: Handle existing files
- **Encoding errors**: Fallback encodings

---

## 9. Security Considerations

### Content Safety
- **HTML sanitization**: No script injection
- **XSS prevention**: Escape output where needed
- **File path security**: Prevent directory traversal
- **Data isolation**: No cross-document access

### Export Safety
- **Local only**: No automatic upload in v1
- **User control**: Explicit export action
- **File naming**: User-controlled or sanitized
- **Format limits**: Prevent resource exhaustion

---

## 10. Testing & Validation

### Unit Tests
- **AST generation**: Verify correct structure
- **Renderers**: Test format-specific output
- **Edge cases**: Empty documents, special characters
- **RTL handling**: Direction preservation

### Integration Tests
- **Roundtrip**: Edit → Export → Import cycle
- **Format fidelity**: Visual comparison
- **Metadata preservation**: All fields maintained
- **Large documents**: Performance validation

### Regression Testing
- **Baseline comparisons**: Against known good exports
- **Cross-format consistency**: Same input, different outputs
- **Browser compatibility**: Test across browsers
- **Unicode handling**: All scripts supported

---

## 11. Future Enhancements

### Planned Features
- **LaTeX export**: Mathematical notation support
- **DOCX support**: Microsoft Word format
- **EPUB export**: Reflowable book format
- **Version comparison**: Diff between exports
- **Template marketplace**: Community templates

### Enhanced Capabilities
- **Style customization**: Custom CSS in HTML/PDF
- **Plugin system**: Third-party renderers
- **Batch processing**: Many documents at once
- **Cloud integration**: Direct upload to storage services
- **Revision tracking**: Track changes across exports

### Quality Improvements
- **Better typography**: Advanced font features
- **Accessibility**: Enhanced screen reader support
- **Internationalization**: More languages in UI
- **Performance**: Faster generation for large docs
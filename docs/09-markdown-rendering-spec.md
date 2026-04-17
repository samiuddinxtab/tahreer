# 09-markdown-rendering-spec.md

## Document Status

Markdown rendering specification for Tahreer v1, using markdown-it with export-focused fidelity.

---

## 1. Core Rendering Pipeline

### Processing Chain
```
User Input (Markdown) → Parser → AST Transformation → HTML Renderer → Preview
                        ↓
                Export (Markdown/HTML/PDF)
```

### Components
- **Parser**: markdown-it with custom rules
- **Renderer**: Custom HTML renderer with RTL support
- **AST**: Abstract Syntax Tree for transformations
- **Export**: Multiple format generators

---

## 2. Markdown Syntax Support

### Core Syntax (Full Support)
- **Headings**: `# H1` through `###### H6`
- **Emphasis**: `*italic*`, `**bold**`, `***bold italic***`
- **Lists**: Ordered (`1. item`) and unordered (`- item`, `* item`)
- **Links**: `[text](url "title")`
- **Images**: `![alt](src "title")`
- **Code**: Inline `` `code` `` and code blocks with language
- **Blockquotes**: `> quote text`
- **Horizontal Rules**: `---`, `***`, `___`

### Extended Syntax
- **Tables**: Grid tables and pipe tables
- **Footnotes**: `[^1]` syntax with definitions
- **Abbreviations**: `*[HTML]: Hyper Text Markup Language`
- **Definition Lists**: Custom extension for scholarly terms
- **Task Lists**: `- [ ]` and `- [x]` for checkboxes

---

## 3. RTL-Specific Markdown Handling

### Directional Context
- **Paragraph direction**: Determined by first strong character
- **Explicit direction marks**: `<!-- ltr -->`, `<!-- rtl -->`
- **Inline direction**: Per-span direction analysis
- **Preserved structure**: Logical structure maintained in export

### Right-to-Left Rendering
- **Text alignment**: Right-aligned by default in preview
- **List markers**: Positioned on right side in RTL mode
- **Table alignment**: Column alignment respects direction
- **Code blocks**: Direction preserved, no mirroring

### Bidirectional Text in Markdown
- **Spans**: Direction determined by strongest character
- **Isolation**: Explicit marks (`‹` `›`) for directional override
- **Nesting**: Inner direction respects outer context
- **Punctuation**: Right-side placement in RTL context

---

## 4. Export Formats

### Markdown Export
- **Full fidelity**: All syntax preserved
- **Metadata**: YAML frontmatter included
- **References**: Footnotes and citations maintained
- **Links**: Full URL preservation
- **Images**: Relative path preservation

### HTML Export
- **Standalone**: Complete HTML document
- **RTL-aware**: Direction attributes set correctly
- **CSS**: Embedded styles for print
- **Sanitized**: No executable content
- **Structure**: Semantic HTML5 elements

### PDF Export
- **Print-ready**: A4/Letter paper sizes
- **Typography**: Font embedding (Mehr Nastaliq, Amiri)
- **Page breaks**: Smart page breaking at headings
- **TOC**: Auto-generated table of contents
- **Metadata**: Document title, author, date

### AST Export (Developer)
- **JSON format**: Full AST structure
- **Annotations**: Direction and style info
- **References**: Link target resolution
- **Custom data**: Per-plugin extensions

---

## 5. Rendering Rules

### Heading Rendering
```html
<h1 id="heading-id">Document Title</h1>
<h2 id="subheading">Section</h2>
```
- **ID generation**: Auto-generated from heading text
- **RTL support**: Direction-aware anchor links
- **TOC integration**: Automatic table of contents

### List Rendering
```html
<ul dir="rtl">
  <li>First item</li>
  <li>Second item
    <ul>
      <li>Nested item</li>
    </ul>
  </li>
</ul>
```
- **Nested lists**: Proper indentation and direction
- **Marker positioning**: Right-side in RTL mode
- **Spacing**: Consistent with Markdown spec

### Code Blocks
```html
<pre><code class="language-urdu">
// شیرین کدی
console.log("مرحبا");
</code></pre>
```
- **Syntax highlighting**: Optional, language-aware
- **Direction preservation**: Text direction maintained
- **Font family**: Monospace with Urdu support

### Tables
```html
<table>
  <thead>
    <tr><th>صفحہ</th><th>متن</th></tr>
  </thead>
  <tbody>
    <tr><td>داده</td><td>مثال</td></tr>
  </tbody>
</table>
```
- **Alignment**: Per-column direction-aware
- **Cell spacing**: Consistent padding
- **RTL headers**: Column headers follow table direction

---

## 6. YAML Frontmatter

### Structure
```yaml
---
title: "عنوان المستند"
slug: "عنوان-مست-عنوان"
date: 2026-04-17
category: "فقہ"
tags:
  - فقه
  - قانون
  - تحریر
description: "شرح مفصل"
draft: false
---
```

### Fields
- **title**: Document title (required for export)
- **slug**: URL-safe identifier
- **date**: ISO 8601 timestamp
- **category**: Taxonomic category
- **tags**: Array of keywords
- **description**: Brief summary
- **draft**: Publication status

### Validation
- **Required fields**: Check per export mode
- **Type checking**: String, date, array validation
- **Slug generation**: Auto from title if missing
- **Date normalization**: ISO format enforcement

---

## 7. Link & Reference Handling

### Internal Links
- **Relative links**: Document-relative paths
- **Anchor links**: `#heading-id` navigation
- **Cross-document**: UUID-based references
- **Resolution**: Local file system only

### Citation System
```markdown
[^1]: Full reference here
[^2]: Another source
```
- **Footnote rendering**: Bottom-of-document or popup
- **Citation styles**: Configurable per export
- **Bibliography**: Auto-generated from references
- **Link back**: Footnotes link to citations

### URL Handling
- **External links**: Preserved as-is
- **Email links**: `mailto:` protocol
- **Protocol detection**: Auto-link text URLs
- **Sanitization**: Remove JavaScript protocols

---

## 8. Media Handling

### Image Rendering
```html
![alt text](image.jpg "title")
```
- **Relative paths**: Preserved in export
- **Size attributes**: Optional width/height
- **Alt text**: Required for accessibility
- **Fallback**: Text if image not found

### Asset Management
- **Local storage**: User-selected files only
- **No auto-upload**: v1 cloud features deferred
- **Path preservation**: Relative structure maintained
- **Format support**: Common web formats

---

## 9. Preview Rendering

### Live Preview
- **Sync with edit**: Real-time updates
- **Debounced rendering**: 500ms after typing stops
- **Incremental updates**: Changed regions only
- **Performance**: Smooth 60fps scrolling

### Preview Features
- **Direction detection**: Auto-detect LTR/RTL
- **Font loading**: Preload web fonts
- **Sanitization**: No script execution
- **Print styles**: Print-optimized CSS

### Rendering Quality
- **Text clarity**: Subpixel anti-aliasing
- **Color accuracy**: sRGB color space
- **Zoom support**: Responsive scaling
- **Print fidelity**: Match print output

---

## 10. Performance & Optimization

### Rendering Performance
- **Large documents**: Virtual scrolling for preview
- **Syntax highlighting**: On-demand highlighting
- **Image loading**: Lazy loading for assets
- **Memory management**: Document recycling

### Export Performance
- **Streaming export**: Progressive generation
- **Chunk processing**: 50-page batches
- **Cache reuse**: AST caching across exports
- **Web Workers**: Offload heavy processing

### Benchmarks
- **10-page export**: < 2 seconds
- **100-page export**: < 30 seconds
- **Preview update**: < 500ms for typical edit
- **Memory usage**: < 100MB for 100 pages

---

## 11. Error Handling

### Validation Errors
- **Syntax errors**: Highlight with explanation
- **Broken links**: Warning indicators
- **Invalid frontmatter**: Clear error messages
- **Recovery suggestions**: Auto-fix options

### Rendering Errors
- **Fallback rendering**: Plain text fallback
- **Error boundaries**: Isolate failures
- **Retry options**: Re-render on fix
- **Debug info**: Developer error details

### Export Errors
- **File write errors**: User notification
- **Format issues**: Validation before export
- **Resource errors**: Out of memory handling
- **Recovery**: Preserve document state

---

## 12. Accessibility in Rendering

### Screen Reader Support
- **Semantic HTML**: Proper element hierarchy
- **ARIA labels**: Document structure landmarks
- **Language attributes**: `lang` per section
- **Focus management**: Keyboard navigation

### Visual Accessibility
- **Contrast ratios**: Minimum 4.5:1
- **Font sizing**: Scalable without breaking layout
- **Direction indicators**: Visual cues for LTR/RTL
- **Zoom support**: 200% without layout break

---

## 13. Future Enhancements

### Planned Features
- **Math rendering**: LaTeX/MathML support
- **Diagram embedding**: Mermaid, PlantUML
- **Version diff**: Compare export versions
- **Template system**: Reusable document structures
- **Collaboration**: Real-time co-editing (v2+)

### Rendering Improvements
- **PDF engine**: Better typography control
- **CSS variables**: Theme customization
- **Dark mode**: Export with dark theme
- **Internationalization**: Multi-language UI in preview
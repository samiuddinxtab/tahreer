# Tahreer – Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Document Templates System**
  - Fatwa template (Islamic legal opinion with question, answer, and references)
  - Article template (academic/general article with sections and conclusion)
  - Blank document template for starting fresh
- **File Management Operations**
  - Create new documents with template selection
  - Rename documents inline
  - Duplicate documents
  - Delete documents (soft delete)
- **Sidebar with Document List**
  - Recent documents sorted by last update
  - Search functionality with real-time results
  - Document type indicators and badges
  - Context menu for quick actions (right-click)
- **Document Outline Sidebar**
  - Automatic heading extraction from markdown
  - Click-to-navigate to sections
  - Active heading highlighting based on cursor position
  - Hierarchical display of headings (H1-H6)
- **Markdown Editor Enhancements**
  - Live preview split-view with toggle
  - Markdown toolbar with quick formatting buttons
  - Syntax highlighting for markdown elements
  - Support for headers, bold, italic, links, images, tables, blockquotes, code
- **Autosave System**
  - Debounced autosave (1 second delay)
  - Save state indicators (saved/saving/unsaved/error)
  - Last saved timestamp
- **Crash Recovery**
  - Session recovery on app restart
  - Emergency backup to localStorage
  - Recovery data persistence in IndexedDB
- **Keyboard Shortcuts**
  - Ctrl+B: Bold
  - Ctrl+I: Italic
  - Ctrl+1-6: Headings
  - Ctrl+K: Insert link
  - Ctrl+Shift+I: Insert image
  - Ctrl+`: Inline code
  - Ctrl+Z: Undo
  - Ctrl+Shift+Z/Ctrl+Y: Redo
- **RTL/Bidi Text Support**
  - Arabic punctuation handling
  - RTL-aware text direction
  - Support for Urdu and Arabic scripts

### Changed
- Upgraded database schema to support document types and metadata
- Enhanced CodeMirror editor with custom markdown highlighting
- Improved UI with proper RTL layout for Arabic/Urdu

### Fixed
- Bidirectional text handling for mixed-script content
- Editor initialization and content synchronization

## [1.0.0-beta] - 2026-04-18

Initial beta release with core editing capabilities.

## [1.0.0] – YYYY-MM-DD (Planned)

Initial release of Tahreer - a reliable intellectual production environment for multilingual writers.

# 03-use-cases-user-journeys.md

## Document Status

Binding use-cases and user journey documentation for Tahreer v1. Product decisions must map to concrete user workflows described here.

---

## 1. Primary User Journeys

### Journey 1: Fatwa Publication Workflow

**User**: Mufti / Alim publishing a religious ruling

1. Open Tahreer (offline-first, instant local save)
2. Create new document using `Fatwa` template
3. Write question in Urdu/Arabic with proper RTL support
4. Write structured answer with references
5. Add tags and metadata (topic, school of thought)
6. Save locally with automatic crash recovery
7. Export as Markdown for GitHub-based publishing
8. Review exported Markdown for formatting correctness
9. Push to GitHub repository (manual step)
10. Verify published output on static site

**Key Job-to-be-Done**: Transform complex religious knowledge into publishable content without technical friction

### Journey 2: Long-form Article Creation

**User**: Scholar / Researcher writing educational content

1. Start `Article` template with title and summary
2. Write sections with hierarchical headings
3. Insert Arabic references with proper citation formatting
4. Mix Urdu/Arabic text with English technical terms
5. Use outline navigation for long documents (100+ pages)
6. Autosave every 30 seconds with version markers
7. Export as HTML for internal review
8. Export as PDF for distribution
9. Maintain bidirectional text integrity throughout

**Key Pain Points Addressed**: No formatting corruption during mixed-script editing, reliable long-document handling

### Journey 3: Bilingual Manuscript Preparation

**User**: Researcher preparing manuscript for academic publication

1. Create `Blank` document for maximum flexibility
2. Structure content with custom section hierarchies
3. Write in primary language (Urdu/Arabic) with English annotations
4. Use footnote and reference systems
5. Generate TOC automatically from heading structure
6. Verify export formatting matches manuscript requirements
7. Export both Markdown (source) and PDF (final)

**Key Job-to-be-Done**: Enable precise control over bilingual scholarly formatting

---

## 2. Use-Case Categories

### Religious Publishing
- Fatwas with multiple references
- Tafsir (Quranic exegesis) with Arabic text and transliteration
- Hadith compilation with chain references
- Islamic legal rulings with cross-references

### Academic Research
- Research papers with citations
- PhD theses and dissertations
- Conference paper submissions
- Collaborative research notes

### Educational Content
- Dars (lesson) preparation
- Study notes and summaries
- Question-answer compilations
- Tutorial series

### General Writing
- Articles and essays
- Personal reflections
- Technical documentation
- Translation work

---

## 3. Edge Cases and Validation

### Mixed Script Integrity
- Verify no punctuation corruption at script boundaries
- Ensure proper quote direction per script
- Maintain right-to-left flow while allowing left-to-right segments

### Long Document Resilience
- Test with 100+ page documents
- Verify autosave doesn't cause data loss
- Ensure export doesn't timeout or truncate

### Export Fidelity
- Markdown round-trip consistency
- PDF typography matches source
- HTML preview matches final output

---

## 4. Success Metrics

- Fatwa creation to export: < 5 minutes for typical case
- Zero data loss in autosave scenarios
- Export matches visual preview 100% of the time
- Document recovery after crash: full restoration
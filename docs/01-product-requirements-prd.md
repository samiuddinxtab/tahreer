# 01-product-requirements-prd.md

## Document Status

Binding v1 PRD for Tahreer. Engineering, design, QA, and future planning must align unless superseded by newer approved version.

---

## 1. Product Name

Tahreer (تحریر)

---

## 2. Product Type

Urdu-first multilingual writing and publishing web application.

---

## 3. Primary Problem Statement

Existing writing tools often fail serious Urdu/Arabic users because they are typically:

- English-first
- LTR-first
- cloud-account-first
- weak in RTL typography
- poor at mixed-script editing
- inefficient for scholarly publishing
- overcomplicated for simple writing/export workflows

Result:

Muftis, Ulamā, and writers use fragmented workflows such as Word docs, PDFs, messaging apps, or manual website posting.

Tahreer replaces this friction with a focused creation-to-export workflow.

---

## 4. Primary User (Launch)

### Core Persona

Mufti / Alim who needs to publish:

- fatwas
- articles
- educational notes
- responses to current issues
- long-form explanations

### Secondary Personas

- scholars
- students
- Urdu writers
- Arabic writers
- bilingual researchers

---

## 5. Core Jobs To Be Done

### Functional Jobs

- write Urdu content beautifully
- include Arabic quotations properly
- mix English where needed
- structure long documents
- save drafts safely
- export Markdown for Astro/GitHub workflows
- export PDF for sharing
- reopen and continue work instantly

### Emotional Jobs

- trust the tool
- feel respected as Urdu user
- avoid technical anxiety
- reduce fear of data loss

### Social Jobs

- publish professional content
- distribute knowledge cleanly
- maintain authority and readability

---

## 6. Product Goals (v1)

### G1. Best Urdu/Arabic Writing Experience in Browser

### G2. Reliable Local-First Draft Ownership

### G3. Clean Publishing Exports

### G4. Fast Cross-Device Adaptive UX

### G5. Stable Long-Document Performance

---

## 7. Non-Goals (v1)

Do NOT build:

- team collaboration suite
- Notion clone
- CMS platform
- GitHub integration client
- AI-first product
- social feed
- enterprise permissions system
- complex plugin marketplace

---

## 8. Success Metrics

### Adoption Metrics

- documents created / week
- returning users / week
- repeat exports / week

### Usage Metrics

- avg writing session duration
- long docs (>3000 words) created
- template usage rate

### Quality Metrics

- crash-free sessions
- autosave recovery success
- export success rate
- typing latency complaints

### Strategic Metrics

- users replacing Word/PDF workflows
- users publishing to static sites

---

## 9. Core User Flows

### Flow A: First-Time User

Open site  
→ choose template  
→ start writing instantly  
→ autosave active

Target time to first word: under 10 seconds.

### Flow B: Returning User

Open app  
→ recent docs visible  
→ continue previous work immediately

### Flow C: Publish User

Open completed doc  
→ export Markdown/frontmatter/PDF  
→ use externally

### Flow D: Long Research User

Open long doc  
→ navigate via outline  
→ edit sections smoothly

---

## 10. Feature Requirements (v1)

## 10.1 Editor Core

Required:

- markdown editing
- live preview
- undo/redo
- heading shortcuts
- lists
- tables
- blockquotes
- links
- inline code
- code blocks
- image placeholders or markdown syntax
- keyboard shortcuts

Recommended editor architecture: CodeMirror-class modern editor engines due to modularity and performance trends.

---

## 10.2 Language Engine

Required:

- native RTL editor behavior
- mixed Urdu/Arabic/English support
- correct paragraph direction
- punctuation sanity
- proper selection behavior
- heading alignment
- copy/paste resilience

Critical because multilingual editing quality strongly impacts retention.

---

## 10.3 Templates

Launch templates:

### A. Fatwa Template

- title
- question
- answer
- references

### B. Article Template

- title
- summary
- sections
- conclusion

### C. Blank Document

For advanced users.

---

## 10.4 File Management

Required:

- create doc
- rename
- duplicate
- delete
- search docs
- recent docs
- sort by modified date

Optional if light-weight:

- folders
- tags

---

## 10.5 Autosave & Recovery

Required:

- save while typing
- visible save state
- reopen last session
- recover interrupted draft

Max acceptable data loss target: near zero.

---

## 10.6 Outline / Navigation

Required for medium and long docs:

- heading tree
- jump to section
- collapse sections (if feasible)
- active section highlight

This is mandatory because long scholarly content is core use case.

---

## 10.7 Export System

### Export Modes

1. Plain Markdown  
2. Markdown + YAML frontmatter  
3. HTML  
4. PDF

### Markdown Requirements

- UTF-8 clean
- heading integrity
- lists preserved
- tables preserved
- footnotes preserved if supported

### Frontmatter Example

---
title:
slug:
date:
category:
tags: []
draft: false
---

Astro supports content collections and structured frontmatter/content workflows, making this strategically relevant. :contentReference[oaicite:0]{index=0}

---

## 10.8 Themes

Required:

- light mode
- dark mode

---

## 11. UX Requirements

## 11.1 Overall Tone

Hybrid:

- traditional trust
- modern polish

## 11.2 Urdu-First UI

Default interface should be RTL-native.

Examples:

- navigation order RTL
- panels oriented naturally
- dialogs readable in Urdu
- labels not translated awkwardly

## 11.3 Adaptive Layout

### Mobile

Single pane focus mode.

### Tablet

Dual pane preferred.

### Desktop

Split editor + preview + side navigation.

---

## 12. Typography Requirements

### Urdu Content

Mehr_Nastaliq_Web v2.0

### Arabic Content

Amiri

### UI / English

Inter or Poppins

### Rules

- UI fonts separate from content fonts
- readable default sizes
- adequate line spacing
- no cramped Nastaliq rendering

---

## 13. Performance Requirements

### Hard Targets

- fast first meaningful load
- smooth typing on mid-range devices
- no freeze on long docs
- quick export response

### Soft Targets

- low memory usage
- efficient font loading
- good battery behavior on mobile

---

## 14. Security Requirements

### Launch Model

Local-first means reduced server attack surface.

### Mandatory Controls

- sanitize preview HTML
- Content Security Policy
- dependency scanning
- no unsafe eval
- no hidden telemetry abuse

### Privacy Principle

User drafts belong to user.

---

## 15. Technical Constraints

### Budget Constraint

Minimal to zero budget initially.

Implications:

- avoid mandatory backend
- avoid expensive infra
- use static hosting where possible
- local storage first

### Team Constraint

Likely lean team / solo execution.

Implications:

- minimize complexity
- choose mature libraries
- defer low-value features

---

## 16. Risks & Mitigations

### Risk: RTL Bugs

Mitigation:

- dedicated multilingual QA suite
- real Urdu test docs

### Risk: Browser Storage Limits

Mitigation:

- export reminders
- import/export backups

### Risk: Scope Creep

Mitigation:

- freeze v1 scope

### Risk: Performance Regression

Mitigation:

- bundle budgets
- profiling before releases

---

## 17. Release Criteria (Must Pass)

Tahreer v1 should not launch unless:

- Urdu typing feels natural
- Arabic text renders correctly
- mixed language docs stable
- autosave trustworthy
- export markdown clean
- long doc navigation usable
- no severe data-loss bugs

---

## 18. Product Decisions Deferred

Later evaluate:

- accounts
- sync
- GitHub direct publish
- collaboration
- OCR
- AI assistance
- mobile wrappers

---

## 19. Final Acceptance Test

If a Mufti can open Tahreer, write a structured fatwa in Urdu with Arabic references, export Markdown in minutes, and trust the result, v1 succeeds.

If users still return to Word because Tahreer feels unreliable or awkward, v1 fails.

---

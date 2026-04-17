# 00-project-overview.md

## Project Name

Tahreer (تحریر)

## Version

v1.0 Foundation Document

## Status

Authoritative pre-implementation overview. All later product, design, engineering, QA, and roadmap decisions must align with this document unless explicitly superseded.

---

## 1. Executive Summary

Tahreer is a private proprietary, Urdu-first, multilingual writing and publishing web application built for Muftis, Ulamā, scholars, researchers, and serious writers who need a modern, reliable environment to create Urdu, Arabic, and English content and export clean Markdown for static publishing workflows such as GitHub + Astro.

Tahreer is not a generic notes app, not a Notion clone, not an AI gimmick layer, and not a startup vanity project.

Tahreer solves a real neglected problem:

Most modern writing tools are English-first, LTR-first, cloud-first, casual-user-first, and poorly optimized for RTL scholarly publishing.

Tahreer will be:

- Urdu-first native RTL
- multilingual by design
- local-first by default
- secure and stable
- cross-device adaptive
- export-centric
- typography-led
- optimized for real long-form serious writing

---

## 2. Core Mission

Enable trusted knowledge workers to move from thought to publication with minimal friction.

Practical meaning:

User opens Tahreer and can immediately write:

- fatwa
- article
- khutbah notes
- dars notes
- research paper
- Arabic essay
- bilingual manuscript
- educational series
- structured book chapters

Then export clean Markdown, HTML, or PDF.

---

## 3. Core Strategic Insight

The product is not merely an editor.

Tahreer is the authoring layer for knowledge preservation and digital publishing.

Workflow target:

Write in Tahreer  
→ Export Markdown  
→ Upload to GitHub  
→ Build with Astro  
→ Publish searchable fast website

Astro content collections are well-suited to structured Markdown content with metadata schemas, making Markdown exports strategically useful for long-term publishing pipelines. :contentReference[oaicite:0]{index=0}

---

## 4. Primary Launch User

### Primary Persona

Mufti / Alim who writes:

- fatwas
- Islamic legal opinions
- responses to current issues
- educational articles
- structured explanations

### Secondary Users

- scholars
- madrasa students
- Urdu writers
- Arabic writers
- researchers
- bilingual teachers
- documentation writers

### Non-Priority Users (v1)

- enterprise teams
- casual journaling market
- design-first users
- database workspace users
- social media creators

---

## 5. Product Positioning

### Public Positioning Statement

Tahreer is the best modern Urdu/Arabic multilingual writing editor for serious publishing.

### Internal Positioning Statement

Build the product mainstream tools forgot.

### Competitive White Space

Most tools offer weak or accidental Urdu/Arabic support.

Tahreer must feel intentionally built for these users.

---

## 6. Product Principles

### 6.1 Local-First by Default

Users can fully use Tahreer without account creation.

Benefits:

- zero friction onboarding
- privacy
- lower cost
- resilience
- offline use
- lower support burden

Use browser storage such as IndexedDB for persistent local documents.

### 6.2 Optional Cloud Later

Accounts/sync may be added later without degrading local-first mode.

### 6.3 Export Is Core Product Value

Outputs matter as much as input experience.

### 6.4 Reliability Over Novelty

No unstable trendy architecture.

### 6.5 Speed Over Decoration

Fast UI > animated nonsense.

### 6.6 User Ownership

Users can export raw files anytime.

---

## 7. Language & Script Strategy

### Primary Language

Urdu

### Secondary

Arabic

### Tertiary

English

### Writing Scenarios

- Urdu article with Arabic quotations
- Urdu + English technical text
- Arabic article with Urdu notes
- English markdown with Urdu headings

### Mandatory Behaviors

- correct RTL paragraph flow
- sane mixed-script cursor movement
- proper punctuation handling
- list alignment
- copy/paste stability
- code block isolation
- heading consistency

---

## 8. Typography System

### Urdu Content Font

Mehr_Nastaliq_Web v2.0 (.woff)

Already selected and tested.

Licensed under CC BY-SA 4.0. Attribution/share-alike obligations apply. :contentReference[oaicite:1]{index=1}

### Arabic Content Font

Amiri (recommended open Arabic scholarly font). Widely respected for long-form Arabic text. :contentReference[oaicite:2]{index=2}

### UI / English Font

Inter or Poppins

### Font Philosophy

UI font and content font must be separate systems.

- Interface = sans clarity
- Urdu reading = Nastaliq familiarity
- Arabic reading = Naskh readability

---

## 9. Device Strategy

Tahreer is not mobile-first.

Tahreer is adaptive-first.

### Supported Targets

- mobile
- tablet
- laptop
- desktop
- low-end PC
- high-end systems
- installable PWA

### Desktop Default

Split layout:

- files / outline pane
- editor
- preview

### Tablet Default

Adaptive dual-pane.

### Mobile Default

Single focus pane with quick switching:

- files
- editor
- preview
- settings

---

## 10. Core Use Cases at Launch

### Use Case A: Fatwa Writing

User opens Fatwa Template and writes structured answer.

### Use Case B: Article Publishing

User writes article and exports Astro-ready Markdown.

### Use Case C: Long Research Draft

User writes multi-section document with outline navigation.

### Use Case D: Daily Scholarly Notes

User stores and revises local notes safely.

---

## 11. v1 Feature Scope (Must Have)

### Writing Engine

- markdown editor
- live preview
- autosave
- undo/redo
- headings
- lists
- tables
- blockquotes
- links
- footnotes if feasible

### Templates

- Fatwa Template
- Article Template
- Blank Document

### File System

- local docs
- folders or lightweight collections
- rename
- duplicate
- delete
- search

### Export

- Markdown
- Markdown + YAML frontmatter
- HTML
- print-ready PDF

### Navigation

- document outline
- heading jump
- recent docs

### Theme

- dark mode
- light mode

---

## 12. Editor Defaults (Short + Long Content)

### Short Content Defaults

- clean editor
- minimal metadata
- fast export

### Long Content Defaults

- outline sidebar
- persistent autosave
- section navigator
- large document optimization
- TOC export readiness

---

## 13. Autosave & Recovery Model

### Required

- autosave during typing
- visible save state
- crash restore
- previous session recovery

### Why

Writers fear loss more than missing features.

---

## 14. Export System Requirements

### Markdown Export Modes

#### Plain Markdown

For universal portability.

#### Frontmatter Markdown

For Astro / static site workflows.

Example:

---
title: Example
slug: example
date: 2026-04-17
category: article
tags: []
draft: false
---

### HTML Export

Standalone readable page.

### PDF Export

Readable RTL output suitable for sharing/print.

---

## 15. Security Model (Zero Budget Practical)

### v1 Best Security Strategy

No mandatory accounts.

No centralized document storage.

### Required Controls

- sanitize rendered HTML
- CSP headers
- dependency audits
- no unsafe eval
- secure local storage patterns
- minimal telemetry or none by default

### Future Account Phase

Use hardened auth only when needed.

---

## 16. Stability Requirements

### Non-Negotiable

- no typing lag
- no random data loss
- no editor freezes on long docs
- no broken exports
- predictable updates

### Performance Targets

- fast first load
- instant reopen after cache
- smooth typing on mid-range devices
- large doc handling

---

## 17. Technology Direction (Recommended)

### Frontend

- React
- TypeScript
- Vite

### Editor

- CodeMirror 6

### Parsing

- markdown-it

### Local Data

- IndexedDB
- Dexie optional

### PWA

- manifest
- service worker
- offline shell

### Why

Modern, maintainable, efficient ecosystem.

---

## 18. Non-Goals (Important)

Tahreer v1 is NOT:

- Notion clone
- team collaboration suite
- database workspace
- AI-first gimmick product
- social platform
- CMS replacement
- GitHub client

---

## 19. Future Optional Directions

Only after strong product-market fit:

- optional sync accounts
- direct GitHub export
- Astro publish helper
- OCR import
- citation manager
- AI proofreading
- collaborative review mode

---

## 20. Success Metrics

### Real Metrics

- documents created weekly
- returning writers
- exports per active user
- average writing session length
- crash recovery success
- markdown export usage
- long-doc completion rate

### Vanity Metrics to Ignore

- raw pageviews
- signup count without retention
- social likes

---

## 21. Risks

### Risk: RTL Complexity

Mitigation: prioritize bidi behavior testing early.

### Risk: Browser Storage Loss

Mitigation: export reminders and backups.

### Risk: Scope Creep

Mitigation: strict v1 boundaries.

### Risk: Font Rendering Variance

Mitigation: test across browsers/devices.

---

## 22. Launch Promise

Write beautifully in Urdu, Arabic, and English. Own your files. Publish anywhere.

---

## 23. Final Product Standard

If a Mufti can write a serious fatwa in 20 minutes, export Markdown cleanly, and trust the app completely, Tahreer is succeeding.

If the UI looks trendy but users return to Word or WhatsApp, Tahreer failed.

---
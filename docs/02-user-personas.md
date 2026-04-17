# 02-user-personas.md

## Document Status

Binding persona document for Tahreer v1. Product decisions must prioritize real users described here, not imaginary “everyone” markets. Broad target audiences usually produce broad mediocrity.

---

## 1. Persona Strategy

Tahreer launch focus is narrow by design:

- Urdu-first serious writers
- Islamic knowledge producers
- multilingual scholarly users
- users needing Markdown export

Do not optimize v1 for casual note-taking masses.

---

## 2. Primary Persona: The Publishing Mufti

## Identity

Mufti / Alim producing public-facing written content regularly.

## Typical Outputs

- fatwas
- short legal clarifications
- Ramadan/Qurbani guides
- rebuttals/responses
- educational articles
- website content

## Current Pain Stack

- writes in Word
- formatting breaks on web
- PDF not searchable enough
- manual copy-paste to websites
- weak Urdu web typography
- no version history
- file chaos across devices

## What Success Looks Like

Open Tahreer  
→ choose Fatwa Template  
→ write in Urdu with Arabic dalāil  
→ export Markdown + frontmatter  
→ upload to Astro/GitHub site

## Must-Have Features

- flawless Urdu typing
- Arabic quote rendering
- autosave
- template workflows
- clean markdown export
- trustworthy recovery

## Buying Trigger

“Finally, a tool made for our actual workflow.”

## Retention Trigger

Repeated weekly publishing.

---

## 3. Secondary Persona: The Scholar Author

## Identity

Teacher / researcher writing longer structured works.

## Typical Outputs

- essays
- book chapters
- dars series
- comparative fiqh notes
- serialized content

## Pain Points

- long docs become messy
- hard to navigate sections
- headings inconsistent
- lost drafts
- poor mixed-language formatting

## Success Definition

Can manage 5k to 50k+ word manuscripts smoothly.

## Must-Have Features

- outline tree
- heading jump
- section reordering later
- smooth long-doc performance
- export integrity

---

## 4. Secondary Persona: Madrasa / Academic Student

## Identity

Student collecting notes and preparing assignments.

## Typical Outputs

- class notes
- summaries
- translation exercises
- revision sheets
- article drafts

## Pain Points

- phone typing pain
- scattered notes
- no offline trust
- expensive software unnecessary

## Success Definition

Use on mobile + PC seamlessly without paying.

## Must-Have Features

- offline first
- fast loading
- recent docs
- PDF export
- simple UI

---

## 5. Secondary Persona: Bilingual Researcher

## Identity

Works across Urdu + Arabic + English.

## Typical Outputs

- source analysis
- translated commentary
- footnoted essays
- mixed terminology notes

## Pain Points

- cursor jumps
- punctuation chaos
- font inconsistency
- ugly exports

## Success Definition

Mixed-script writing feels normal instead of cursed.

## Must-Have Features

- bidi stability
- language-aware typography
- copy/paste cleanliness
- markdown fidelity

---

## 6. Anti-Personas (Do Not Optimize Early)

## Casual Trend User

Wants stickers, social vibes, shiny widgets.

Low strategic value.

## Enterprise Admin

Needs seats, SSO, permissions, audit logs.

Expensive distraction.

## Real-Time Team Wiki Buyer

Needs collaboration first.

Later problem, not now.

## Rich Design Publisher

Needs magazine layouts.

Wrong tool category.

---

## 7. Persona Priority Matrix

| Persona | Strategic Value | Ease to Reach | Retention Potential | Launch Priority |
|---|---|---|---|---|
| Publishing Mufti | Very High | High | Very High | P1 |
| Scholar Author | High | Medium | High | P1 |
| Student | Medium | High | Medium | P2 |
| Bilingual Researcher | High | Medium | High | P2 |
| Enterprise/Admin | Low (v1) | Low | Medium | Ignore |

---

## 8. Real User Behaviors To Design For

From uploaded writing samples, users often create:

- dense paragraphs
- formal headings
- numbered arguments
- Arabic citations
- long legal/religious discussions
- reference-heavy prose

Therefore UI must favor substance over decoration. :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1}

---

## 9. Device Reality by Persona

## Publishing Mufti

Often Android phone + occasional laptop.

## Scholar Author

Laptop/desktop heavy, mobile secondary.

## Student

Phone-first by circumstance, not preference.

## Researcher

Desktop for depth, mobile for access.

Meaning: mobile support is mandatory, but desktop depth must remain elite.

---

## 10. Monetization Readiness Later

Most likely future paying users:

1. Institutions / Darul Ifta setups  
2. Frequent publishers needing sync/backups  
3. Authors needing premium export tools

Students less likely to pay early. Economics remains rude.

---

## 11. UX Tone by Persona

All personas need:

- dignity
- trust
- clarity
- speed
- no childish UI
- no manipulative signup walls

Tahreer should feel like a serious study desk, not a casino dashboard.

---

## 12. Core Product Decision Filter

Before adding any feature ask:

Does this help the Publishing Mufti or Scholar Author create and publish better?

If no, likely reject or defer.

---

## 13. Persona-Based Launch Promise

For Mufti:
Write and publish without formatting pain.

For Scholar:
Handle long serious writing with structure.

For Student:
Own notes safely offline.

For Researcher:
Use three languages in one sane editor.

---
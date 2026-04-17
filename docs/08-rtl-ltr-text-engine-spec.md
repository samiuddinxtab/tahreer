# 08-rtl-ltr-text-engine-spec.md

## Document Status

Bidirectional text engine specification for Urdu/Arabic mixed-script editing in Tahreer v1.

---

## 1. Core Bidi Algorithm Implementation

### Unicode Bidirectional Algorithm (UAX #9)

#### Implementation Approach
- **Full implementation**: Use Unicode UCD bidi properties
- **Character-level analysis**: Each character classified by bidi class
- **Line-by-line processing**: Independent paragraph directionality
- **Resolving levels**: Explicit directional marks for control

#### Bidi Class Definitions
```
L (L): Latin, English, digits (LTR)
R (R): Arabic, Hebrew (RTL)
AL (AL): Arabic letters (RTL)
AN (AN): Arabic numbers (RTL)
EN (EN): European numbers (LTR)
CS (CS): Common Separator
NSM (NSM): Non-spacing marks
BN (BN): Boundary Neutral
B (B): Paragraph separator
S (S): Segment separator
WS (WS): Whitespace
ON (ON): Other Neutrals
```

#### Directional Resolution Rules
1. **P1-P2**: Split text into paragraphs
2. **P3**: Determine paragraph base direction
3. **P4-P5**: Resolve explicit directional marks
4. **P6-P8**: Apply implicit rules
5. **P9-P11**: Handle neutrals
6. **P12-P14**: Resolve weak types
7. **P15-P17**: Process isolates
8. **P18**: Final resolution

---

## 2. Text Storage Model

### Logical vs Visual Order
- **Storage**: Logical order (typing order)
- **Display**: Visual order (rendered order)
- **Conversion**: Bidi algorithm applied on render
- **Preservation**: Explicit marks retained in storage

### Character Data Structure
```typescript
interface TextRun {
  value: string;
  baseDirection: 'ltr' | 'rtl';
  resolvedLevel: number;  // Bidi level (0=ltr, 1=rtl, etc.)
  explicitType?: 'L' | 'R' | 'AL' | 'AN' | 'CS' | 'NSM' | 'BN';
  isIsolate?: boolean;
  string: string;  // Actual characters
}
```

### Mixed-Script Segments
- **Segment boundaries**: Direction changes trigger new segment
- **Isolation**: Explicit directional marks create isolated runs
- **Punctuation anchoring**: Punctuation follows base character direction
- **Spacing**: Word spacing follows base direction

---

## 3. Urdu-Specific Rules

### Urdu Script Properties
- **Script**: Perso-Arabic derived
- **Direction**: Right-to-left
- **Joining**: Contextual (initial, medial, final, isolated)
- **Vowels**: Diacritical marks (harakat)
- **Numbers**: Eastern Arabic (٠١٢٣٤٥٦٧٨٩)

### Urdu Bidi Considerations
- **Base direction**: RTL (Arabic script)
- **Numbers**: AL (Arabic letters) class, RTL direction
- **Punctuation**: Right-side placement
- **Latin within Urdu**: Treated as LTR isolate when explicit

### Common Urdu Patterns
- **Arabic phrases**: Embedded with preserved direction
- **English technical terms**: LTR isolate with marks
- **Mixed citations**: Directionally resolved segments
- **Proper nouns**: Follow surrounding direction unless marked

---

## 4. Arabic Script Handling

### Arabic Bidi Rules
- **Base direction**: RTL
- **Numbers**: AL (Arabic letters) class
- **Punctuation**: Right-side in visual order
- **Contextual forms**: Shape changes don't affect bidi

### Special Cases
- **Numbers in text**: AN class, RTL direction
- **Mixed Arabic-Latin**: Direction marks at boundaries
- **Nested isolates**: Proper level management
- **Empty direction segments**: Handled as neutrals

---

## 5. Punctuation & Special Characters

### Right-Side Punctuation (RTL Context)
```
Period: .    → rendered at right side of run
Comma: ,     → rendered at right side of run
Semicolon: ; → rendered at right side of run
Colon: :     → rendered at right side of run
Question: ?  → rendered at right side of run
Exclamation: ! → rendered at right side of run
```

### Quote Handling
- **Standard quotes**: « » for RTL primary quotes
- **Nested quotes**: " " for LTR inside RTL
- **Mixed direction**: Direction marks at boundaries
- **Smart quotes**: Direction-aware opening/closing

### Brackets & Parentheses
- **Opening brackets**: Right side in RTL
- **Closing brackets**: Left side in RTL
- **Nested levels**: Visual nesting preserved
- **Cross-script**: Direction marks at switches

---

## 6. Line Breaking & Wrapping

### Line Breaking Rules
- **Script-aware**: Different rules per script
- **Word boundaries**: Respect language-specific breaks
- **Hyphenation**: Language-aware (optional)
- **Forced breaks**: Manual line breaks preserved

### Wrapping Behavior
- **RTL wrapping**: Lines stack right-to-left visually
- **Content alignment**: Right-aligned in RTL mode
- **Mixed content**: Per-segment alignment
- **Preserve whitespace**: Significant whitespace retained

---

## 7. Input Handling

### Keyboard Input
- **Character insertion**: At logical insertion point
- **Directional typing**: New text follows current direction
- **Explicit marks**: Ctrl+Shift for direction override
- **Paste handling**: Directional analysis and marks

### Cursor Movement
- **Logical cursor**: Moves in typing order
- **Visual cursor**: Rendered at visual position
- **Word navigation**: Script-aware word boundaries
- **Line navigation**: Direction-appropriate start/end

### Selection
- **Directional selection**: Shift+arrow follows logical order
- **Cross-script selection**: Preserves direction boundaries
- **Block selection**: Per-paragraph direction context
- **Rectangular selection**: Preserved behavior

---

## 8. Rendering Pipeline

### Text Layout Process
1. **Bidi resolution**: Determine visual order and levels
2. **Glyph shaping**: Apply script-specific shaping (Arabic joins)
3. **Positioning**: Calculate glyph positions
4. **Visual ordering**: Arrange for display
5. **Rendering**: Draw to canvas

### Performance Considerations
- **Shaping cache**: Reuse shaped glyphs
- **Incremental layout**: Update changed segments
- **Directional analysis**: Pre-compute where possible
- **Memory management**: Release unused resources

### Quality Requirements
- **Sharp text**: No aliasing artifacts
- **Correct joins**: Arabic contextual forms preserved
- **Consistent spacing**: No visual glitches
- **Accurate metrics**: Proper advance widths

---

## 9. Editor Integration

### CodeMirror 6 Bidi Support
- **State field**: Track directional state per doc
- **Decorations**: Visual marks for direction changes
- **Extensions**: Custom input rules for RTL
- **Views**: Direction-aware rendering

### Custom Extensions
- **Directional input**: Auto-insert marks at boundaries
- **Word navigation**: Script-aware movement
- **Selection tools**: Direction-preserving operations
- **Paste handlers**: Analyze and mark pasted content

### User Controls
- **Direction override**: Ctrl+Shift+L (toggle LTR/RTL segment)
- **Explicit marks**: Insert LRM/RLM characters
- **Visualization**: Show directional levels (debug mode)
- **Punctuation mode**: Switch punctuation placement

---

## 10. Edge Cases & Special Scenarios

### Mixed-Direction Text
- **Isolated runs**: Properly marked and rendered
- **Implicit boundaries**: Automatic detection and handling
- **Explicit marks**: User-inserted directional controls
- **Nested isolates**: Correct level management

### Numbers & Digits
- **Arabic numerals**: Treated as AL (RTL)
- **Western numerals**: EN (LTR) unless marked
- **Number formatting**: Language-appropriate separators
- **Currency symbols**: Direction-aware placement

### URLs & Code
- **URLs**: LTR isolate with direction marks
- **Code blocks**: Explicit LTR direction
- **Technical terms**: LTR handling
- **File paths**: Preserved as LTR

### Empty & Whitespace
- **Leading/trailing whitespace**: Direction-aware trimming
- **Empty segments**: Handled as neutrals
- **Whitespace-only**: Preserved but neutral
- **Direction changes**: At whitespace boundaries

---

## 11. Testing & Validation

### Test Cases
- **Pure RTL**: Urdu text rendering
- **Pure LTR**: English text rendering
- **Mixed direction**: Urdu with English phrases
- **Numbers**: Arabic and Western numeral handling
- **Punctuation**: Right-side placement verification
- **Quotes**: Proper opening/closing marks
- **Nested text**: Direction inheritance
- **Isolates**: Explicit direction control

### Validation Tools
- **Bidi algorithm checker**: Reference implementation comparison
- **Visual regression**: Screenshot comparison per direction
- **Text analysis**: Verify logical vs visual order
- **Performance profiling**: Measure layout/render times
- **Memory usage**: Track resource consumption

---

## 12. Security & Privacy

### Content Safety
- **No script execution**: CSP prevents eval/inline scripts
- **Sanitized output**: HTML entities in preview
- **Isolated processing**: Per-document data separation
- **No data transmission**: All processing local

### Input Validation
- **Character validation**: Reject malformed sequences
- **Length limits**: Prevent resource exhaustion
- **Encoding detection**: Ensure valid Unicode
- **Error recovery**: Graceful handling of invalid input

---

## 13. Future Enhancements

### Planned Improvements
- **Dynamic re-layout**: Real-time bidi updates
- **Smart punctuation**: Context-aware placement
- **Script detection**: Automatic language identification
- **Advanced shaping**: Ligatures and contextual forms
- **Accessibility**: Screen reader bidi support

### Algorithm Enhancements
- **Performance optimizations**: Faster bidi resolution
- **Memory efficiency**: Reduced intermediate structures
- **Incremental updates**: Partial re-layout
- **Multi-thread processing**: Offload heavy computation
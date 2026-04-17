# 05-ui-ux-system.md

## Document Status

Binding UI/UX system specification for Tahreer v1. All design decisions must align with these patterns.

---

## 1. Core Design Principles

### Urdu-First Interaction Model
- **RTL Default**: Entire UI flows right-to-left
- **Natural Reading Order**: Content flows Urdu/Arabic style (right-to-left, top-to-bottom)
- **Punctuation Integrity**: Right-side punctuation for RTL scripts preserved
- **Script-Aware Layout**: Text shaping respects Urdu/Arabic contextual forms

### Scholarly Focus
- **Density over Novelty**: Professional, information-dense interfaces
- **Typography Priority**: Readability trumps visual flair
- **Reference Accessibility**: Quick navigation between citations and sources
- **Export-Ready Design**: UI reflects final export quality

### Zero-Cost Philosophy
- **No Mandatory Accounts**: All functionality works without login
- **Minimal Dependencies**: Only essential libraries
- **Offline-First**: No network required for core features
- **No Tracking**: No analytics, telemetry, or hidden data collection

---

## 2. Typography System

### Font Stack Strategy

#### UI Controls (Sans-serif, Latin/Greek)
- **Primary**: Inter, system sans-serif
- **Fallback**: Segoe UI, Roboto, Arial
- **Use**: Buttons, inputs, navigation, toolbars

#### Urdu/Arabic Content (Nastaliq)
- **Primary**: Mehr Nastaliq Web v2.0 (CC BY-SA 4.0)
- **File**: ~67KB WOFF, preloaded for performance
- **Use**: All user-generated content, body text
- **Fallback**: Amiri (SIL OFL) for Arabic content

#### Mixed Script Handling
- **Context-aware font selection** per character run
- **No font switching** within word boundaries
- **Kerning adjustments** for script transitions
- **Ligature preservation** in export (not display)

### Type Scale

| Level | Size (px) | Use Case |
|-------|-----------|----------|
| H1 | 32 | Document title |
| H2 | 24 | Major sections |
| H3 | 20 | Section headings |
| H4 | 18 | Subsections |
| Body | 16 | Main content |
| Small | 14 | Footnotes, metadata |
| Caption | 12 | Image/figure captions |

**Line Height**: 1.8 for Urdu/Arabic, 1.6 for UI controls
**Base Unit**: 4px grid system

---

## 3. Color System

### Semantic Palette (No Branding Colors)

#### Backgrounds
- `#FFFFFF` - Paper (export background)
- `#F8F9FA` - Light panel background
- `#2D2D2D` - Dark mode paper (future)

#### Surfaces
- `#FFFFFF` - Editor panels, cards
- `#F0F0F0` - Secondary panels, hover states
- `#E0E0E0` - Borders, dividers

#### Text
- `#1A1A1A` - Primary text (90% black for print legibility)
- `#4A4A4A` - Secondary text
- `#666666` - Tertiary text (metadata, timestamps)
- `#000000` - Pure black for high-contrast export

#### Accents (Functional Only)
- `#0066CC` - Primary action (links, active states)
- `#D9534F` - Destructive actions (delete, warn)
- `#5CB85C` - Success states
- `#F0AD4E` - Warning states

### Contrast Requirements
- **Minimum**: 4.5:1 for body text (WCAG AA)
- **Enhanced**: 7:1 for editor content (accessibility)
- **Export**: 15:1 for print legibility

---

## 4. Layout Grid

### Desktop (3-Panel Layout)
```
┌─────────────┬─────────────────┬───────────────┐
│  FILES      │  EDITOR         │  PREVIEW      │
│  (300px)    │  (flex)         │  (400px)      │
│             │                 │               │
│  Directory  │  Editor         │  Live         │
│  tree       │  area           │  preview      │
│  Search     │  (CodeMirror)   │  (HTML)       │
│  Filter     │  Bidirectional  │  Export       │
│             │  rendering      │  controls     │
└─────────────┴─────────────────┴───────────────┘
```

**Gutters**: 16px minimum, resizeable
**Min widths**: Files (200px), Preview (250px)

### Tablet (Adaptive Dual-Pane)
```
┌─────────────────────────────────┐
│        EDITOR OR PREVIEW         │
│  (50%, docked when files open)   │
├─────────────────────────────────┤
│        FILES (slide-in)          │
│  (activated via tab bar)         │
└─────────────────────────────────┘
```

### Mobile (Single Focus Pane)
```
┌─────────────────────────────────┐
│  Tab Bar                         │
│  [Files] [Editor] [Preview]     │
├─────────────────────────────────┤
│  Active Pane Content             │
│  (full screen)                   │
└─────────────────────────────────┘
```

**Tab Bar Placement**: Bottom on mobile (thumb reach), top on desktop
**Pane Switching**: Instant, preserves scroll position

---

## 5. Components

### Button System

#### Primary Actions
- **Style**: Solid background, rounded corners (4px)
- **Size**: 36px height, 8px horizontal padding
- **Typography**: Medium weight, 14px
- **States**: Default, hover, active, disabled, focus ring

#### Secondary Actions
- **Style**: Outlined, transparent background
- **Size**: 32px height, 12px horizontal padding
- **Use**: Cancel, secondary exports, view modes

#### Icon Buttons
- **Size**: 28px square hit area
- **Touch target**: 44px minimum
- **Spacing**: 8px padding

### Input Controls

#### Text Areas (CodeMirror Integration)
- **Border**: 1px solid #E0E0E0
- **Focus**: 2px solid #0066CC, subtle glow
- **Padding**: 12px (LTR/RTL aware)
- **Min height**: 200px, expandable
- **Font**: Mehr Nastaliq Web for Urdu, monospace for code

#### Select Controls
- **Design**: Native select styling (preserves RTL)
- **Dropdown**: Direction-aware (RTL flips menu)
- **Icons**: Chevron down/up per script direction

### Navigation

#### Tab Bar (Mobile)
- **Height**: 48px
- **Items**: 3 max on mobile, overflow menu for extras
- **Active indicator**: Bottom bar, accent color
- **Touch**: 44px minimum hit area

#### Panel Headers
- **Height**: 40px
- **Back button**: Visible on mobile, hidden on desktop
- **Title**: Truncated with tooltip
- **Actions**: Overflow menu (3 dots) for panel options

### Tooltips & Notifications
- **Position**: Viewport-aware, never off-screen
- **Direction**: Flips for RTL/LTR
- **Timeout**: 4 seconds auto-dismiss, manual dismiss available
- **Pointer**: Always points to source element

---

## 6. Interaction Patterns

### Undo/Redo System
- **Stack**: Unlimited undo/redo per document
- **Granularity**: Per typing action, not per keystroke
- **Memory**: 50MB default limit
- **Indicators**: Visual counter in status bar

### Drag & Drop
- **Files**: Import documents via file drop
- **Reorder**: Drag tabs to reorder bookmarks
- **Restrictions**: Prevent cross-origin drops

### Keyboard Shortcuts
- **Global**: Ctrl+S (save), Ctrl+Z (undo), Ctrl+Y (redo)
- **Navigation**: Ctrl+Tab (next pane), Ctrl+Shift+Tab (previous)
- **Export**: Ctrl+Shift+E (export menu)
- **RTL Awareness**: Shortcuts respect script direction

### Focus Management
- **Trap focus**: Within active modal/panel
- **Return focus**: To triggering element on close
- **Keyboard navigation**: Full tab order support
- **Screen reader**: ARIA labels for all controls

---

## 7. Responsive Breakpoints

### Desktop (≥ 1024px)
- 3-panel layout active
- All features available
- Hover states enabled

### Tablet (≥ 768px, < 1024px)
- Adaptive layout
- Files panel slide-in
- Reduced hover interactions

### Mobile (< 768px)
- Single focus pane
- Tab bar navigation
- Touch-optimized targets (44px minimum)
- No hover states

---

## 8. Accessibility

### Screen Reader Support
- **Landmark regions**: Header, main, navigation, complementary
- **ARIA labels**: All icons and controls
- **Live regions**: Export status, save notifications
- **Reading order**: Logical DOM order matches visual order

### Keyboard Navigation
- **Full tab support**: All interactive elements reachable
- **Skip links**: Jump to main content
- **Focus indicators**: Visible on all focusable elements
- **Shortcuts**: Documented, non-conflicting with browser defaults

### Visual Accessibility
- **High contrast mode**: Forced minimum contrast ratios
- **No color-only information**: All states have additional indicators
- **Text resizing**: UI scales to 200% without breaking layout
- **Reduced motion**: Optional animation reduction

---

## 9. Performance Guidelines

### Rendering Performance
- **Critical rendering path**: < 1 second first meaningful paint
- **Interactive**: < 100ms response to user input
- **Layout stability**: No unexpected shifts during editing
- **Bundle size**: < 500KB core application

### Runtime Performance
- **Key events**: < 10ms processing time
- **Memory**: < 100MB baseline usage
- **CPU**: Idle < 5%, active < 30%
- **Battery impact**: Minimal on mobile devices

---

## 10. RTL-Specific Considerations

### Layout Mirroring
- **All UI elements mirrored**: Icons, scrollbars, panels
- **Text alignment**: Right-aligned by default
- **Direction-aware components**: Dropdowns, menus, tooltips
- **Bidirectional text**: Proper handling of mixed-direction content

### Script-Specific Rules
- **Arabic contextual forms**: Preserved in display
- **Urdu-specific ligatures**: Maintained in content
- **Number rendering**: Eastern Arabic numerals (٠١٢٣...)
- **Punctuation positioning**: Right-side for RTL scripts

---

## 11. Design Tokens

### Spacing Scale
- 4px base unit
- Multiples: 4, 8, 12, 16, 20, 24, 32, 48, 64px

### Border Radius
- Small: 4px (buttons, inputs)
- Medium: 8px (cards, panels)
- Large: 16px (modals, dialogs)

### Motion
- **Duration**: 200ms standard, 300ms for complex changes
- **Timing function**: ease-in-out
- **Reduced motion**: Respect `prefers-reduced-motion`

### Shadows
- **Low**: 0 1px 3px rgba(0,0,0,0.1)
- **Medium**: 0 4px 12px rgba(0,0,0,0.15)
- **High**: 0 8px 24px rgba(0,0,0,0.2)

---

## 12. Testing Guidelines

### Visual Regression
- **Baseline comparisons**: Export outputs vs. reference renders
- **Pixel-perfect checks**: Critical UI elements only
- **Cross-browser testing**: Chrome, Firefox, Safari

### RTL Validation
- **Manual review**: Native Urdu/Arabic speakers
- **Automated checks**: Direction properties, text alignment
- **Punctuation testing**: Script boundary cases

### Performance Testing
- **Load times**: Cold start < 2s, warm start < 1s
- **Interaction latency**: < 100ms for all actions
- **Memory usage**: Monitor for leaks over extended sessions
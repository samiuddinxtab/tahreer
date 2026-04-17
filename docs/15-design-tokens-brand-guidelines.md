# 15-design-tokens-brand-guidelines.md

## Document Status

Brand guidelines and design token specification for Tahreer v1. Consistent visual identity across all platforms.

---

## 1. Design Token Philosophy

### Token-Based Design
- **Single source of truth**: All design decisions derived from tokens
- **Consistent scale**: Mathematical rhythm for spacing, typography, colors
- **Semantic naming**: Tokens describe purpose, not appearance
- **Themeable**: Tokens support light/dark and high-contrast modes

### Token Categories
- **Color tokens**: Semantic color definitions
- **Typography tokens**: Type scale, line heights, font families
- **Spacing tokens**: Consistent spacing scale
- **Border tokens**: Border widths, radii, styles
- **Shadow tokens**: Depth and elevation
- **Motion tokens**: Duration, easing, transitions

---

## 2. Color System

### Primary Color Palette

#### Semantic Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#0066CC` | Primary actions, links |
| `--color-primary-light` | `#6699FF` | Hover states |
| `--color-primary-dark` | `#004A99` | Active states |
| `--color-success` | `#5CB85C` | Success messages, positive actions |
| `--color-warning` | `#F0AD4E` | Warnings, cautions |
| `--color-error` | `#D9534F` | Errors, destructive actions |
| `--color-info` | `#007BFF` | Informational messages |

#### Background Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | `#FFFFFF` | Main background |
| `--color-bg-secondary` | `#F8F9FA` | Secondary panels |
| `--color-bg-tertiary` | `#E9ECEF` | Tertiary surfaces |
| `--color-bg-inverse` | `#1A1A1A` | Dark mode (future) |

#### Surface Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-surface` | `#FFFFFF` | Cards, modals |
| `--color-surface-border` | `#E0E0E0` | Borders, separators |
| `--color-surface-hover` | `#F0F0F0` | Hover states |
| `--color-surface-active` | `#E8E8E8` | Active states |

#### Text Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-text-primary` | `#1A1A1A` | Main body text (90% black) |
| `--color-text-secondary` | `#4A4A4A` | Secondary text |
| `--color-text-tertiary` | `#666666` | Tertiary text, metadata |
| `--color-text-disabled` | `#999999` | Disabled states |
| `--color-text-inverse` | `#FFFFFF` | Light mode inverse |

#### Urdu/Arabic Script Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--color-urdu-text` | `#1A1A1A` | Urdu body text |
| `--color-arabic-text` | `#1A1A1A` | Arabic body text |
| `--color-script-accent` | `#0066CC` | Script-specific accents |

### RTL Color Considerations
- **No directional color dependency**: Colors are semantically defined
- **Border colors**: Applied to logical sides (start/end vs left/right)
- **Icon colors**: Independent of text direction
- **Focus rings**: Consistent regardless of direction

---

## 3. Typography Tokens

### Font Families
```css
:root {
  --font-ui: 'Inter', 'Poppins', system-ui, sans-serif;
  --font-urdu: 'Mehr Nastaliq Web v2.0', serif;
  --font-arabic: 'Amiri', serif;
  --font-mono: 'Noto Sans Mono', monospace;
}
```

### Type Scale
| Token | Size (px) | Line Height | Use Case |
|-------|-----------|-------------|----------|
| `--font-size-display1` | 32 | 1.2 | H1, main titles |
| `--font-size-display2` | 24 | 1.3 | H2, section titles |
| `--font-size-display3` | 20 | 1.4 | H3, subsection titles |
| `--font-size-display4` | 18 | 1.5 | H4, minor headings |
| `--font-size-body` | 16 | 1.8 | Main content |
| `--font-size-small` | 14 | 1.9 | Captions, metadata |
| `--font-size-caption` | 12 | 2.0 | Figure captions |

### Urdu Typography Tokens
```css
:root {
  --font-urdu: 'Mehr Nastaliq Web v2.0';
  --urdu-font-size: 16px;
  --urdu-line-height: 1.8;
  --urdu-letter-spacing: 0.01em;
  --urdu-word-spacing: 0.08em;
}
```

### Arabic Typography Tokens
```css
:root {
  --font-arabic: 'Amiri';
  --arabic-font-size: 16px;
  --arabic-line-height: 1.9;
  --arabic-letter-spacing: 0.005em;
}
```

### Font Weights
| Token | Weight | Usage |
|-------|--------|-------|
| `--font-weight-light` | 300 | Subtle text |
| `--font-weight-regular` | 400 | Body text (default) |
| `--font-weight-medium` | 500 | UI elements, headings |
| `--font-weight-semibold` | 600 | Important text |
| `--font-weight-bold` | 700 | Strong emphasis |

### Text Utilities
```css
.urdu-text { font-family: var(--font-urdu); }
.arabic-text { font-family: var(--font-arabic); }
.rtl { direction: rtl; text-align: right; }
.ltr { direction: ltr; text-align: left; }
.text-bold { font-weight: var(--font-weight-bold); }
.text-italic { font-style: italic; }
.text-underline { text-decoration: underline; }
```

---

## 4. Spacing System

### Base Unit
- **Base**: 4px
- **Multiplier**: 4px × n

### Spacing Scale (px)
| Token | Value | Use Case |
|-------|-------|----------|
| `--space-0` | 0 | No spacing |
| `--space-1` | 4 | Minimal spacing |
| `--space-2` | 8 | Small spacing |
| `--space-3` | 12 | Medium spacing |
| `--space-4` | 16 | Standard spacing |
| `--space-5` | 20 | Large spacing |
| `--space-6` | 24 | Extra spacing |
| `--space-8` | 32 | Double spacing |
| `--space-12` | 48 | Section gaps |
| `--space-16` | 64 | Major section gaps |
| `--space-24` | 96 | Page margins |

### Responsive Spacing
```css
:root {
  --space-unit: 4px;
}

@media (max-width: 768px) {
  :root {
    --space-unit: 3px; /* Tighter spacing on mobile */
  }
}
```

### Margin/Padding Utilities
```css
.m-0 { margin: var(--space-0) !important; }
.m-1 { margin: var(--space-1) !important; }
.m-2 { margin: var(--space-2) !important; }
.m-3 { margin: var(--space-3) !important; }
.m-4 { margin: var(--space-4) !important; }
/* ... up to m-24 */

.p-0 { padding: var(--space-0) !important; }
.p-1 { padding: var(--space-1) !important; }
/* ... etc */
```

---

## 5. Border System

### Border Widths
| Token | Value | Use Case |
|-------|-------|----------|
| `--border-width-thin` | 1px | Subtle borders |
| `--border-width-medium` | 2px | Standard borders |
| `--border-width-thick` | 3px | Strong emphasis |

### Border Radii
| Token | Value | Use Case |
|-------|-------|----------|
| `--radius-sm` | 4px | Small corners (buttons) |
| `--radius-md` | 8px | Medium (cards, panels) |
| `--radius-lg` | 16px | Large (modals, dialogs) |
| `--radius-circle` | 50% | Circular elements |
| `--radius-zero` | 0 | No rounding |

### Border Colors
| Token | Value | Usage |
|-------|-------|-------|
| `--border-color-light` | #E0E0E0 | Light borders |
| `--border-color-medium` | #BDBDBD | Medium borders |
| `--border-color-dark` | #757575 | Dark borders |

### Border Utilities
```css
.border { border: var(--border-width-medium) solid var(--border-color-medium); }
.border-top { border-top: var(--border-width-thin) solid var(--border-color-light); }
.border-rtl { border-right: var(--border-width-thin) solid var(--border-color-light); }
.border-ltr { border-left: var(--border-width-thin) solid var(--border-color-light); }
```

---

## 6. Shadow System

### Elevation Tokens
| Token | Value | Use Case |
|-------|-------|----------|
| `--shadow-low` | 0 1px 3px rgba(0,0,0,0.1) | Subtle elevation |
| `--shadow-medium` | 0 4px 12px rgba(0,0,0,0.15) | Standard cards |
| `--shadow-high` | 0 8px 24px rgba(0,0,0,0.2) | Elevated surfaces |
| `--shadow-focus` | 0 0 0 2px var(--color-primary) | Focus states |

### Shadow Utilities
```css
.shadow-low { box-shadow: var(--shadow-low); }
.shadow-medium { box-shadow: var(--shadow-medium); }
.shadow-high { box-shadow: var(--shadow-high); }
.shadow-focus { box-shadow: var(--shadow-focus); }
```

---

## 7. Motion Tokens

### Transition Timing
| Token | Value | Use Case |
|-------|-------|----------|
| `--duration-fast` | 150ms | Quick interactions |
| `--duration-standard` | 200ms | Standard transitions |
| `--duration-slow` | 300ms | Complex animations |

### Easing Functions
```css
:root {
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
}
```

### Motion Preferences
```css
@media (prefers-reduced-motion: reduce) {
  :root {
    --duration-standard: 50ms;
    --ease-in-out: linear;
  }
}
```

---

## 8. Component Tokens

### Button Tokens
```css
:root {
  --button-padding: var(--space-3) var(--space-5);
  --button-border-radius: var(--radius-md);
  --button-font-weight: var(--font-weight-medium);
  --button-min-height: 36px;
  --button-touch-target: 44px;
}
```

### Input Tokens
```css
:root {
  --input-padding: var(--space-3);
  --input-border-radius: var(--radius-sm);
  --input-font-size: var(--font-size-body);
  --input-min-height: 40px;
}
```

### Panel Tokens
```css
:root {
  --panel-padding: var(--space-4);
  --panel-border-radius: var(--radius-md);
  --panel-shadow: var(--shadow-medium);
  --panel-gap: var(--space-4);
}
```

---

## 9. Responsive Token Adjustments

### Desktop Tokens
```css
@media (min-width: 1024px) {
  :root {
    --space-unit: 4px;
    --font-size-body: 16px;
    --panel-gap: var(--space-4);
  }
}
```

### Tablet Tokens
```css
@media (min-width: 768px) and (max-width: 1023px) {
  :root {
    --space-unit: 3px;
    --font-size-body: 15px;
  }
}
```

### Mobile Tokens
```css
@media (max-width: 767px) {
  :root {
    --space-unit: 3px;
    --font-size-body: 14px;
    --panel-padding: var(--space-3);
    --button-min-height: 44px; /* Touch target */
  }
}
```

---

## 10. Brand Consistency Rules

### Do's
- ✅ Use tokens for all styling decisions
- ✅ Maintain token naming conventions
- ✅ Test across all device classes
- ✅ Verify RTL consistency
- ✅ Use semantic color tokens (not hardcoded values)

### Don'ts
- ❌ Hardcode colors, sizes, or spacing
- ❌ Create new tokens without approval
- ❌ Mix pixel values with token references
- ❌ Override tokens in component-specific CSS
- ❌ Use `!important` to override tokens

### Token Documentation
All tokens must be documented with:
- Purpose and usage guidelines
- Valid values and ranges
- RTL considerations
- Responsive adjustments
- Accessibility implications

---

## 11. Implementation Guidelines

### CSS Architecture
```css
/* Base tokens */
:root { /* All design tokens */ }

/* Component tokens (scoped) */
.button { /* Button-specific token overrides */ }
.card { /* Card-specific token overrides */ }

/* Utility classes */
.u-margin-top { margin-top: var(--space-3); }
.u-text-center { text-align: center; }
```

### Sass/SCSS Structure
```scss
// _tokens.scss - All design tokens
// _mixins.scss - Token-based mixins
// _components.scss - Component styling using tokens
// _utilities.scss - Utility classes
// _responsive.scss - Responsive token adjustments
```

### JavaScript Token Access
```javascript
const computedStyle = getComputedStyle(document.documentElement);
const primaryColor = computedStyle.getPropertyValue('--color-primary').trim();
```

---

## 12. Brand Asset Management

### Logo Usage
- **Primary logo**: For headers, panels, title bars
- **Monochrome logo**: For dark backgrounds
- **Icon-only version**: For toolbar buttons
- **Minimum size**: 16px height for readability

### Iconography
- **Style**: Consistent stroke weight and corner radius
- **Size scale**: 12px, 16px, 20px, 24px, 32px
- **Color**: Always use semantic token colors
- **Accessibility**: Include aria-label for non-decorative icons

### Illustrations & Graphics
- **Style**: Flat, minimal, brand-consistent
- **Color**: Use brand color palette
- **Typography**: Match document typography
- **File format**: SVG for scalability

---

## 13. Testing & Validation

### Visual Regression Testing
- **Percy/Chromatic**: Automated visual testing
- **Baseline snapshots**: Per component and template
- **Threshold**: 0.1% pixel difference tolerance
- **Responsive breakpoints**: Test all device classes

### Token Audit
- **Coverage**: 100% of styles use tokens
- **Consistency**: No duplicate values
- **Accessibility**: Color contrast validation
- **RTL**: Complete mirroring verification

### Brand Compliance Checklist
- [ ] All colors use semantic tokens
- [ ] All spacing uses spacing tokens
- [ ] All typography uses typography tokens
- [ ] RTL mirroring complete
- [ ] No hardcoded values in source
- [ ] All components documented
- [ ] Cross-browser testing complete

---

## 14. Future Token Extensions

### Planned Additions
- **Interactive tokens**: Hover, focus, active states
- **Animation tokens**: Keyframe definitions
- **Print tokens**: Print-specific styling
- **Dark mode tokens**: Inverse color palette
- **Accessibility tokens**: High-contrast variants

### Token System Evolution
- **Token versioning**: Track changes across versions
- **Token migration**: Old to new token mapping
- **Backward compatibility**: Fallback values
- **Deprecation policy**: Removal strategy

---

## 15. Resources & References

### Design Systems
- **Material Design**: Token patterns and guidelines
- **Human Interface Guidelines**: Apple design system
- **IBM Design System**: Token methodology
- **Salesforce Design System**: Lightning Design System

### Tools
- **Style Dictionary**: Token transformation tool
- **Theo**: Design token processor
- **Chromatic**: Visual regression testing
- **Storybook**: Component documentation

### Documentation
- **Design token best practices**: W3C and industry standards
- **Accessibility guidelines**: WCAG color and typography
- **Brand guidelines**: Corporate identity standards
- **Component patterns**: Reusable design patterns

---

## 16. Governance

### Token Ownership
- **Design system team**: Token definition and maintenance
- **Engineering team**: Token implementation
- **Product team**: Token approval and prioritization
- **Accessibility team**: Token compliance validation

### Change Management
- **Token proposal process**: RFC-style documentation
- **Review cycle**: Quarterly token review
- **Breaking changes**: Major version bump required
- **Communication**: Release notes and migration guides

### Versioning
- **Design token version**: Semantic versioning
- **Breaking changes**: Major version increment
- **Backward compatibility**: Maintain legacy tokens for 2 releases
- **Deprecation warnings**: Console warnings for soon-to-retire tokens

---

## 17. International Considerations

### Localization Tokens
- **Text tokens**: Translatable string keys
- **RTL tokens**: Direction-specific overrides
- **Number formatting**: Locale-specific patterns
- **Date formatting**: International date formats

### Cultural Considerations
- **Color meanings**: Cultural color associations
- **Typography preferences**: Script-specific preferences
- **Spacing norms**: Cultural layout differences
- **Reading patterns**: Direction and flow preferences

---

## 18. Performance Implications

### Token Rendering Performance
- **CSS custom properties**: Native browser performance
- **Minimal re-renders**: Token changes trigger minimal updates
- **Critical CSS**: Inline critical token values
- **Font loading**: Preload critical typefaces

### Bundle Size Impact
- **Token definitions**: Minimal (~1-2KB)
- **Component tokens**: Shared across components
- **No duplication**: Single source of truth
- **Tree shaking**: Unused tokens eliminated

---

## 19. Developer Experience

### Development Workflow
1. Define token requirements
2. Add token to design system
3. Implement token in components
4. Test across devices
5. Document and review

### Tooling Support
- **VS Code extensions**: Token highlighting
- **Design tools**: Figma token plugins
- **Documentation generators**: Auto-generate token docs
- **Linting**: Token usage validation

### Onboarding
- **Token documentation**: Centralized reference
- **Examples**: Usage patterns and code samples
- **Workshops**: Team training on token usage
- **Cheat sheets**: Quick reference guides

---

## 20. Summary

Design tokens provide a systematic approach to consistent, maintainable UI design. For Tahreer, they ensure:
- **Cultural authenticity**: Urdu and Arabic typography respect
- **Accessibility compliance**: WCAG standards met
- **Cross-platform consistency**: Uniform experience
- **Maintainability**: Easy updates and scaling
- **Performance**: Optimized rendering and minimal bundle size
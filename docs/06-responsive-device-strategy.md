# 06-responsive-device-strategy.md

## Document Status

Responsive device strategy and adaptive layout specification for Tahreer v1.

---

## 1. Device Categories

### Desktop Class
- **Screen width**: ≥ 1024px
- **Input**: Mouse + Keyboard
- **Constraints**: No touch gestures, hover available
- **Typical use**: Extended writing sessions, reference work

### Tablet Class
- **Screen width**: ≥ 768px and < 1024px
- **Input**: Touch + Stylus + Keyboard
- **Constraints**: Limited screen real estate
- **Typical use**: Mobile writing with docked panels

### Mobile Class
- **Screen width**: < 768px
- **Input**: Touch only
- **Constraints**: Small screen, thumb reach, limited processing
- **Typical use**: Quick notes, reading, short sessions

---

## 2. Adaptive Layout Rules

### Layout Transitions
- **Breakpoint triggers**: CSS media queries with min-width
- **Transition animations**: 200ms ease-in-out for panel changes
- **State preservation**: Scroll positions, cursor position maintained
- **No layout jumps**: Content reflow avoids visual disruption

### Panel Behavior

#### Desktop → Tablet
- Right panel (preview) docks below editor
- File panel remains left, width adjusts proportionally
- All functionality preserved, no feature loss

#### Tablet → Mobile
- File panel slides in from left (modal overlay)
- Editor or preview takes full width (user selection)
- Tab bar appears at bottom for primary mode switching
- Overlay closes on item selection

#### Mobile → Tablet/Desktop
- File panel returns to edge position
- Previous panel layout restored
- No data reload required

---

## 3. Touch Interaction Design

### Touch Targets
- **Minimum size**: 44px × 44px
- **Spacing**: 8px minimum between targets
- **Hit area expansion**: Visual target larger than visible element
- **No hover-only actions**: All functionality accessible via touch

### Gestures
- **Swipe left/right**: Navigate between recent documents (mobile)
- **Swipe down**: Close overlays, panels
- **Two-finger scroll**: Native scrolling, no conflicts
- **Long press**: Context menus for file operations

### Virtual Keyboard
- **Appears on**: Focus on text inputs
- **Avoids**: Blocking primary content
- **Dismissal**: Done button, outside tap
- **Resize behavior**: Content area shrinks, not scrolls

---

## 4. Performance by Device Class

### Desktop Performance Budget
- **Initial load**: < 2.0 seconds
- **Document open**: < 500ms
- **Export**: < 5.0 seconds (100 pages)
- **Memory**: < 150MB baseline

### Tablet Performance Budget
- **Initial load**: < 3.0 seconds (potentially slower CPUs)
- **Document open**: < 800ms
- **Export**: < 8.0 seconds
- **Memory**: < 120MB (throttling consideration)

### Mobile Performance Budget
- **Initial load**: < 5.0 seconds (4G, variable CPU)
- **Document open**: < 1200ms
- **Export**: < 10.0 seconds, warn on large docs
- **Memory**: < 100MB strict limit
- **Battery**: Minimize wake locks, background processing

---

## 5. Network Conditions

### Offline Mode (Primary)
- **All features available**: No network dependency
- **Service worker**: Caches application shell
- **IndexedDB**: Full local storage
- **File access**: User-granted via file system API

### Online Mode (Optional)
- **Cloud sync**: Additive layer only (v2+)
- **Background sync**: Queue exports when network recovers
- **No blocking**: Online checks don't affect core workflow
- **Conflict resolution**: User notification only

---

## 6. Platform-Specific Considerations

### iOS Safari
- **Font loading**: Preload Mehr Nastaliq Web
- **Touch scrolling**: Momentum scrolling enabled
- **Viewport**: Meta viewport tag for proper scaling
- **Keyboard**: Different dismiss behavior

### Android Chrome
- **Storage**: IndexedDB with persistent quota
- **Service worker**: Must use HTTPS or localhost
- **File system**: Limited access, use file picker
- **Memory**: Aggressive tab management

### Desktop Browsers
- **Chrome/Edge/Firefox**: Full feature support
- **Safari**: Test font rendering and IndexedDB
- **Progressive enhancement**: Advanced features where supported

---

## 7. Device Feature Detection

### Runtime Checks
```javascript
// Touch support
const hasTouch = 'ontouchstart' in window;

// Storage availability
const hasStorage = () => {
  try { /* test IndexedDB */ } catch(e) { return false; }
};

// Performance timing
const perfData = performance.timing;
const loadTime = perfData.loadEventEnd - perfData.navigationStart;
```

### Adaptive Features
- **High-end desktop**: Full 3-panel layout, animations enabled
- **Mid-tier device**: 2-panel layout, simplified animations
- **Low-end mobile**: Single panel, minimal animations, export warnings

---

## 8. Accessibility Across Devices

### Mobile Accessibility
- **Zoom support**: UI scales with browser zoom
- **Screen readers**: VoiceOver, TalkBack compatibility
- **Tap target testing**: Verify 44px minimum on actual devices
- **Orientation change**: Layout adapts to portrait/landscape

### Tablet Accessibility
- **Split view**: Works with assistive technologies
- **Docking**: Keyboard navigation for docked panels
- **Stylus support**: Precise text selection

### Desktop Accessibility
- **Keyboard only**: Full navigation without mouse
- **Screen readers**: Landmark navigation
- **High DPI**: Retina display support

---

## 9. Testing Matrix

### Device Testing Checklist
- [ ] Desktop Chrome/Firefox/Safari
- [ ] Tablet Chrome/Safari
- [ ] Mobile Chrome/Safari/iOS
- [ ] Touch devices (stylus, finger)
- [ ] Low-spec devices (2GB RAM, slow CPU)
- [ ] Offline scenarios
- [ ] Variable network conditions
- [ ] Orientation changes (mobile/tablet)

### Automated Testing
- **Layout tests**: Per breakpoints
- **Performance tests**: Lighthouse budgets
- **Accessibility**: Axe-core integration
- **Cross-browser**: BrowserStack/Sauce Labs

---

## 10. Monitoring & Analytics (Non-telemetry)

### Performance Metrics (local only)
- **Load time**: Tracked locally for debugging
- **Interaction latency**: Measured but not sent
- **Export time**: User-visible timing
- **Error rates**: Local reporting only

These metrics are available in a local debug panel, never transmitted externally.

---

## 11. Future Enhancements (v2+)

### Device-Specific Features
- **Tablet**: Drag-and-drop between panels
- **Desktop**: Multi-monitor support
- **Mobile**: Share sheet integration
- **All**: High-contrast mode, font scaling preferences

### Adaptive Loading
- **Device detection**: Adjust initial bundle size
- **Resource prioritization**: Critical CSS/JS first
- **Progressive enhancement**: Advanced features based on capability
# 12-performance-budget.md

## Document Status

Performance budget and optimization targets for Tahreer v1.

---

## 1. Performance Goals

### Core Philosophy
- **Perceived performance**: Make app feel instant
- **Actual performance**: Meet specific timing budgets
- **Progressive enhancement**: Work everywhere, fast on capable devices
- **Offline-first**: No network latency considerations

### Success Criteria
- **Zero typing latency**: Keypress to visual feedback < 50ms
- **Smooth scrolling**: 60fps during active editing
- **Fast startup**: < 2s for cold start on mid-tier device
- **Responsive UI**: All interactions < 100ms

---

## 2. Budget Categories

### Startup Performance

#### Cold Start (No Cache)
| Metric | Budget | Target |
|--------|--------|--------|
| Load time | < 2.0s | < 1.5s |
| DOM ready | < 1.2s | < 0.8s |
| Editor ready | < 2.5s | < 1.8s |

#### Warm Start (With Cache)
| Metric | Budget | Target |
|--------|--------|--------|
| Load time | < 1.0s | < 0.5s |
| DOM ready | < 0.5s | < 0.3s |
| Editor ready | < 1.0s | < 0.5s |

### Runtime Performance

#### Typing Responsiveness
| Metric | Budget | Target |
|--------|--------|--------|
| Keypress latency | < 100ms | < 50ms |
| Input lag | < 50ms | < 25ms |
| Debounce time | 300ms | 300ms |
| Autosave interval | 30s | 30s |

#### Rendering Performance
| Metric | Budget | Target |
|--------|--------|--------|
| FPS (typing) | 60fps | 60fps |
| Frame time | < 16ms | < 12ms |
| Layout time | < 10ms | < 5ms |
| Paint time | < 8ms | < 4ms |

### Large Document Performance

#### Document Open
| Document Size | Budget | Target |
|---------------|--------|--------|
| 10 pages | < 500ms | < 300ms |
| 50 pages | < 1200ms | < 800ms |
| 100 pages | < 2000ms | < 1500ms |

#### Document Export
| Document Size | Budget | Target |
|---------------|--------|--------|
| 10 pages | < 2s | < 1s |
| 50 pages | < 15s | < 8s |
| 100 pages | < 30s | < 15s |

#### Search
| Index Size | Budget | Target |
|------------|--------|--------|
| 100 docs | < 100ms | < 50ms |
| 1000 docs | < 300ms | < 150ms |
| 10000 docs | < 800ms | < 400ms |

### Memory Usage

#### Baseline Memory
| Scenario | Budget | Target |
|----------|--------|--------|
| Idle | < 50MB | < 30MB |
| Editing (1 doc) | < 100MB | < 60MB |
| Editing (10 docs) | < 200MB | < 120MB |
| Export (100 pages) | < 300MB | < 150MB |

#### Memory Growth
- **Per 100 pages**: < 20MB additional
- **Per hour editing**: < 5MB additional
- **After 1hr session**: < 100MB total

### Bundle Size

#### JavaScript
| Metric | Budget | Target |
|--------|--------|--------|
| Core bundle | < 500KB | < 300KB |
| Compressed (gzip) | < 150KB | < 100KB |
| Code-split chunks | < 100KB each | < 60KB each |

#### CSS
| Metric | Budget | Target |
|--------|--------|--------|
| Core styles | < 50KB | < 30KB |
| Compressed | < 15KB | < 10KB |

#### Fonts
| Font | Budget | Target |
|------|--------|--------|
| Mehr Nastaliq Web | 67KB | Preloaded |
| Amiri (Arabic) | 45KB | Preloaded |
| Noto Sans Mono | 30KB | Lazy load |

---

## 3. Optimization Strategies

### Code Splitting
- **Core editor**: Essential functionality (< 300KB)
- **RTL engine**: Separate module (~50KB)
- **Export renderers**: Lazy loaded on demand
- **Service worker**: Precache critical resources

### Resource Loading
- **Preload**: Critical fonts and styles
- **Preconnect**: DNS pre-resolution for cloud features (v2+)
- **Lazy load**: Non-critical features
- **Priority hints**: Set `fetchpriority` for key resources

### Caching Strategy
- **App shell**: Cache for instant startup
- **Static assets**: Long cache times (1 year)
- **Dynamic data**: Short cache (5 minutes)
- **Versioned URLs**: Cache busting on updates

### Rendering Optimizations
- **Virtual scrolling**: Only render visible content
- **Debounced updates**: Batch state changes
- **GPU acceleration**: Use `will-change` and transforms
- **Layer promotion**: Complex elements to own layers

### Network Optimization (v2+)
- **Compression**: Brotli for text assets
- **Chunked uploads**: Stream large documents
- **Delta sync**: Only sync changes
- **Bandwidth detection**: Adjust quality based on connection

---

## 4. Performance Monitoring

### Runtime Metrics
```javascript
const perfMetrics = {
  // Timing marks
  'startup.load': 1200,      // App shell loaded
  'editor.ready': 1800,       // Editor interactive
  'first.key': 50,           // Time to first keypress
  'export.complete': 5000,   // Export duration
  
  // Frame timing
  'fps.avg': 58,              // Average FPS
  'fps.min': 45,              // Minimum FPS
  'frame.time.max': 14,       // Worst frame time
  
  // Memory usage
  'memory.used': 65,          // MB currently used
  'memory.peak': 85,          // Peak during session
  
  // Interaction metrics
  'input.latency.avg': 30,    // Average keypress delay
  'input.latency.p95': 60,    // 95th percentile
};
```

### Performance Budget Enforcement
- **CI integration**: Fail builds if budgets exceeded
- **Threshold warnings**: Warn when approaching limits
- **Trend tracking**: Monitor performance over time
- **Regression detection**: Alert on significant drops

### User-Visible Metrics
- **Loading indicators**: Show progress for long operations
- **Performance panel**: Debug mode shows timings
- **Memory warnings**: Alert before hitting limits
- **Export progress**: Visual feedback for large exports

---

## 5. Device-Specific Budgets

### Desktop (High-End)
- **CPU**: 4+ cores, GHz+
- **RAM**: 8GB+
- **Budget**: All features enabled
- **Target**: 60fps, < 1s operations

### Desktop (Mid-Tier)
- **CPU**: Dual-core, 2-3GHz
- **RAM**: 4-8GB
- **Budget**: All features, some optimizations
- **Target**: 60fps, < 2s operations

### Tablet (Modern)
- **CPU**: ARM 2-4 cores, 2-3GHz
- **RAM**: 3-4GB
- **Budget**: All features, aggressive optimizations
- **Target**: 60fps, < 3s operations

### Mobile (Modern)
- **CPU**: Dual-core, 2-3GHz
- **RAM**: 2-3GB
- **Budget**: Core features only
- **Target**: 30-60fps, < 5s operations
- **Constraints**: No background sync, limited exports

### Mobile (Low-End)
- **CPU**: Single-core, 1-2GHz
- **RAM**: 1-2GB
- **Budget**: Minimal features
- **Target**: 30fps, warn on large operations
- **Disabled**: Complex exports, real-time features

---

## 6. Profiling & Analysis

### Development Tools
- **Chrome DevTools**: Performance and memory profiling
- **Lighthouse**: Performance audits
- **WebPageTest**: Real-world performance testing
- **Custom benchmarks**: Automated performance tests

### Key Performance Indicators
1. **Input Latency**: Time from keypress to visual update
2. **Frame Rate**: Consistent 60fps during typing
3. **Memory Footprint**: Growth over extended sessions
4. **Startup Time**: Time to interactive
5. **Export Speed**: Time per page exported

### Test Scenarios
- **Typing burst**: 1000 characters in 10 seconds
- **Scroll stress**: Rapid scrolling through 100 pages
- **Export load**: 100-page document export
- **Memory pressure**: 10 documents open simultaneously
- **Cold start**: First load after clearing cache

---

## 7. Optimization Techniques

### Code-Level
- **Tree shaking**: Remove unused code
- **Lazy loading**: Defer non-critical features
- **Memoization**: Cache expensive computations
- **Debouncing**: Batch rapid operations
- **Throttling**: Limit expensive operations

### Asset-Level
- **Font optimization**: Subset fonts, preload critical
- **Image optimization**: SVG for icons, compress images
- **Minification**: Reduce JS/CSS size
- **Compression**: Brotli/gzip for text assets

### Architecture-Level
- **Web Workers**: Offload heavy processing
- **Service workers**: Cache and offline support
- **IndexedDB optimization**: Efficient queries
- **Streaming**: Progressive data loading

---

## 8. Regression Prevention

### Automated Testing
- **Performance budgets**: CI-enforced limits
- **Benchmark suite**: Track performance over time
- **Memory leak detection**: Identify growing allocations
- **Frame rate monitoring**: Ensure smooth scrolling

### Manual Testing
- **Device labs**: Test on actual hardware
- **Network throttling**: Simulate various conditions
- **Memory profiling**: Monitor long-running sessions
- **Real-world scenarios**: Actual usage patterns

### Alerting
- **Build failures**: Performance regressions block merges
- **Runtime warnings**: Notify users of degraded performance
- **Metrics dashboards**: Track trends over time
- **Release gates**: Performance requirements for releases

---

## 9. Future Optimizations

### Planned Improvements
- **WebAssembly**: Performance-critical code in WASM
- **IndexedDB optimization**: Better query patterns
- **Streaming exports**: Progressive output generation
- **Smart caching**: Predictive resource loading
- **Code splitting**: More granular chunking

### Advanced Techniques
- **Pre-rendering**: Generate common exports ahead of time
- **Compression algorithms**: Better text compression
- **GPU rendering**: Canvas-based text rendering
- **Predictive loading**: Anticipate user actions

### Emerging Standards
- **Web Components**: Framework-agnostic components
- **ES modules**: Modern JavaScript features
- **Web Workers**: Parallel processing
- **WebAssembly**: Performance-critical operations
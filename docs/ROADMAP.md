# Roadmap

Phases are tracked with checkboxes. Complete the current phase's acceptance
review before starting a later phase. Tests remain unauthored and unrun unless
the user changes that instruction.

## [x] Phase 0 — Planning and initialization

- [x] Standalone Git repository and runnable React/TypeScript/Vite scaffold.
- [x] Strict TypeScript, Tailwind, routing, lint/format, and browser-test
      foundations configured; existing test scaffolding remains unused.
- [x] Architecture, decisions, feature scope, compatibility notes, roadmap, and
      agent handoff documented.
- [x] Formatting, lint, and production build checks pass.

## [ ] Phase 1 — Application foundation

- [x] Terminal-inspired tokens and persisted dark/light theme.
- [x] Responsive shell, collapsible sidebar, compact header, status row, routes,
      dashboard cards, and command menu.
- [x] Green sidebar group labels, bottom terminal navigator, configurable
      Vim-style navigation shortcuts, and in-app Manual.
- [x] Apply the requested translucent, softly blurred surface treatment while
      maintaining readable contrast in both themes.
- [ ] Review and accept the UI visually.

## [ ] Phase 2 — Core offline utilities

- [ ] Unit conversion.
- [ ] Password generator.
- [ ] Time conversion.
- [ ] Date calculator.
- [ ] Megapixel calculator.
- [ ] Preserve offline behavior and follow the project's testing restriction.

## [ ] Phase 3 — Currency conversion

- [ ] Research and select a reference-rate provider.
- [ ] Implement a provider boundary, currency selection, and decimal-safe
      calculations.
- [ ] Add caching, stale/offline labeling, and failure handling.

## [ ] Phase 4 — Image metadata inspector

- [ ] Inspect local image files and show supported standard metadata.
- [ ] Research supported maker-note and shutter-count availability.
- [ ] Add exports and a compatibility matrix.

## [ ] Phase 5 — Metadata removal

- [ ] Implement format-aware metadata removal and a clearly labeled fallback.
- [ ] Add batch workflow, output verification, and download behavior.

## [ ] Phase 6 — Productivity features

- [ ] Implement favorites, recents, history, and settings behavior.
- [ ] Add deterministic quick commands and complete keyboard workflows.

## [ ] Phase 7 — PWA and optimization

- [ ] Add manifest, service worker, safe offline shell, and update flow.
- [ ] Lazy-load features and use workers where measured work justifies them.
- [ ] Measure and address performance.

## [ ] Phase 8 — Quality assurance and release

- [ ] Review accessibility, security, and dependencies.
- [ ] Check browser and responsive behavior.
- [ ] Verify the production build and prepare release documentation.
- [ ] Complete release acceptance within the user's testing policy.

## Future idea — Color generator

- [ ] Explore HEX color input/generation, contrast checking, and analogous,
      complementary, and shade palettes.
- [ ] Keep this idea out of implementation scope until separately approved.

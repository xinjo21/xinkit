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

## [x] Phase 1 — Application foundation

- [x] Terminal-inspired tokens and persisted dark/light theme.
- [x] Responsive shell, collapsible sidebar, compact header, status row, routes,
      dashboard cards, and command menu.
- [x] Blue sidebar group labels, bottom terminal command prompt, command
      aliases, and in-app Manual.
- [x] Apply the requested translucent, softly blurred surface treatment while
      maintaining readable contrast in both themes.
- [x] Review and accept the UI visually.

## [x] Phase 2 — Core offline utilities

- [x] Unit conversion.
- [x] Password generator.
- [x] Time conversion.
- [x] Date calculator.
- [x] Megapixel calculator.
- [x] Preserve offline behavior and follow the project's testing restriction.

## [x] Phase 3 — Currency conversion

- [x] Research and select Frankfurter for reference rates.
- [x] Implement a provider boundary, currency selection, and decimal-safe
      calculations.
- [x] Add caching, stale/offline labeling, and failure handling.

## [x] Phase 4 — Image metadata inspector

- [x] Inspect local image files and show supported standard metadata.
- [x] Research supported maker-note and shutter-count availability.
- [x] Add a compatibility matrix.

## [x] Phase 5 — Metadata removal

- [x] Implement format-aware metadata removal and a clearly labeled fallback.
- [x] Add batch workflow, output verification, and download behavior.

## [x] Phase 6 — Productivity features

- [x] Implement favorites, recents, history, and settings behavior.
- [x] Add deterministic quick commands and complete keyboard workflows.
- Favorites and history are currently archived from the UI; their code and
  existing local records are preserved.

## [x] Phase 7 — PWA and optimization

- [x] Add a manifest, service worker, precached app shell, and prompted update
      flow.
- [x] Lazy-load utility routes and the command menu; defer workers until runtime
      profiling justifies them.
- [x] Measure and improve startup loading with route-level splitting. The entry
      JavaScript is still above Vite's 500 kB warning threshold.

## [x] Phase 8 — Quality assurance and release

- [x] Review accessible names, roles, keyboard interactions, theme contrast,
      local-data/network boundaries, and dependencies.
- [x] Fix the command dialog's missing accessible name and invisible content;
      pin Workbox to patched `glob` 14.0.7.
- [x] Inspect production rendering and exercise utility, command, theme, and
      responsive behavior in Chromium, Firefox, and WebKit.
- [x] Verify PWA manifest, service-worker activation, offline cached utility
      navigation, and offline currency messaging across browser engines.
- [x] Run applicable non-test checks and document release verification and
      remaining manual assistive-technology/install-prompt limitations.
- [x] Complete release acceptance within the user's no-tests policy.

## [ ] Future feature — Metadata exports

- [ ] Add explicit user-triggered metadata export formats.

## [ ] Additional feature — Video metadata inspection (WIP)

- [ ] Verify local parsing across common video containers and representative
      camera files; document format and metadata-tag compatibility.
- [ ] Validate duration, dimensions, frame rate, codec, camera, lens, and
      exposure metadata mappings against real files.
- [ ] Resolve the ExifTool WebAssembly browser-build warning and assess
      performance with large local video files.
- [ ] Verify unsupported-file and missing-metadata behavior in supported
      browsers while preserving local-only processing.

## Approved additional utility — Color generator

- [x] Add HEX color input and analogous,
      complementary, and shade palettes.
- [x] Add a separate WCAG contrast checker.

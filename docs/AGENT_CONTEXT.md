# Agent context

## Current phase

Phases 0–8 are implemented. Phases 1 and 2 have been visually accepted.

## Completed

- Created a standalone React, TypeScript, and Vite project.
- Added strict TypeScript, React Router, Tailwind v4 Vite integration, ESLint,
  Prettier, Vitest/jsdom/React Testing Library, and Playwright configuration.
- Added root-route unit/component and browser smoke tests.
- Documented architecture, roadmap, decisions, feature inventory, and known
  compatibility boundaries.
- Implemented unit, password, time, date, megapixel, color, contrast, and
  currency utilities with feature logic separated from React presentation.
- Added local image metadata inspection using ExifTool WebAssembly; metadata is
  displayed in the browser and is not persisted or transmitted.
- Added batched local image metadata removal with ExifTool-first processing,
  verified outputs, a labeled browser re-encode fallback, and downloads.
- Added IndexedDB-backed favorites, recent utilities, bounded route-only
  history, workspace settings, and command-palette shortcuts. Favorites and
  utility history are archived from the UI; their implementation and existing
  local records are retained. The app no longer records utility visits.
- Added a root-scoped PWA manifest, precached offline shell, prompted updates,
  and lazy-loaded utility routes and command menu. The ExifTool WebAssembly
  binary is not precached.

## Known verification limits

- Metadata exports remain a future feature.
- Phase 8 is complete. Remaining manual verification limits are recorded in
  [RELEASE.md](RELEASE.md); no human screen-reader session or browser install /
  update prompt interaction was performed.
- `npm audit` and `npm audit --omit=dev` report zero vulnerabilities. Workbox's
  `glob` dependency is pinned to patched version 14.0.7 through a scoped npm
  override.

## Modified areas

Project root configuration, `src` entry route and test setup, `tests/e2e`, and
`docs`.
UI modules are organized in `src/app`, `src/components`, `src/config`, and
`src/features`.
Prettier and ESLint have explicit project configuration. Dark/light mode is
available at the right of the header and persisted in local storage. Surfaces
use neutral gray tokens, with a moderately vivid blue accent. The sidebar no
longer shows the "Local-first workspace" label.

## UI direction

- Keep the interface compact, terminal-inspired, and keyboard-first.
- Use translucent, softly blurred surfaces with subtle borders; preserve
  readable contrast in dark and light themes.
- Keep blue sidebar group labels and the terminal-style utility navigator
  directly above the bottom online/offline, date/time, and local-mode row.
- Keep the dashboard free of the workspace breadcrumb, welcome heading, filter,
  and descriptive subtitle.
- Use direct command aliases for tool navigation and live command previews.
  Keep aliases centralized in the utility catalog and derive displayed command
  hints and Manual instructions from that configuration.
- Color palettes are available at `/utils/colors`; contrast checking has its own
  route at `/utils/contrast`.

## Architectural decisions

- Client-side feature-oriented modules, with calculations outside React.
- User requested one combined implementation instead of phase-by-phase delivery.
- Do not author or run tests; retain the initial scaffold unused.
- TypeScript 5.9 selected because the current typescript-eslint peer range
  excludes TypeScript 7.
- npm lockfile is authoritative.

## Known issues and blockers

- ExifTool MakerNote decoding exposes shutter counts when supported for the
  camera/file; universal shutter-count support is not provided.
- Phase 2 feature behavior is not test-verified per the user's testing policy.

## Testing results

Tests are intentionally not authored or run per user instruction.

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run build`: passed.

## Recommended next steps

Phase 8 is complete. See `docs/RELEASE.md` for verification limits. Do not
author or run tests.

## Rejected approaches

- Forcing TypeScript 7 into typescript-eslint despite its declared peer range.
- Adding all planned feature libraries before the features need them.

## User's interruption and request

The user stopped the all-at-once implementation because it was not using the
requested architecture and styling approach. Their explicit direction:

- Use Tailwind CSS.
- Keep implementation modular and make components shareable.
- Apply KISS, DRY, and SOLID.
- Document why implementation was stopped and what they requested.
- Do not author or run tests.
- They still want the planned work done together, rather than phase by phase.
- In the latest instruction, they specified that the UI comes first, even
  without functionality, and asked that code be organized into relevant folders
  and componentized.

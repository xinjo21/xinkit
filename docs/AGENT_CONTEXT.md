# Agent context

## Current phase

Phase 2 — Core offline utilities. Phase 1 has been visually accepted.

## Completed

- Created a standalone React, TypeScript, and Vite project.
- Added strict TypeScript, React Router, Tailwind v4 Vite integration, ESLint,
  Prettier, Vitest/jsdom/React Testing Library, and Playwright configuration.
- Added root-route unit/component and browser smoke tests.
- Documented architecture, roadmap, decisions, feature inventory, and known
  compatibility boundaries.
- Implemented unit, password, time, date, megapixel, and color utilities with
  feature logic separated from React presentation.

## Pending

- Currency conversion and photography metadata tools remain unimplemented.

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
- Support Vim-style prefix-then-key route shortcuts. Keep the prefix, timeout,
  and destination keys centralized and derive their behavior and all displayed
  hints, including the terminal prompt and Manual page, from that configuration.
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

- Image format and shutter count capability is deliberately unverified.
- Currency conversion and image-related behavior are not implemented.
- Phase 2 feature behavior is not test-verified per the user's testing policy.

## Testing results

Tests are intentionally not authored or run per user instruction.

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run build`: passed.

## Recommended next steps

Implement Phase 3 currency conversion after researching a reference-rate
provider. Keep feature logic in relevant folders and separate from view
components. Do not author or run tests.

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

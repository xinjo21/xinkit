# Architecture

## Application shape

XinKit is a client-side React single-page application built with Vite and
TypeScript. Feature UI is grouped under `src/features/<feature>`, shared
primitives and application chrome under `src/components`, and route/config
composition under `src/app` and `src/config`.

The initial interface is a visual foundation: utility pages are placeholders
until the user approves the UI. Build and review the UI before implementing
utility behavior. When behavior is added, keep calculations and I/O in relevant
feature folders, separate from React presentation.

Use Tailwind utility classes for component styling. Keep global CSS to the
Tailwind import, theme tokens, and truly global browser defaults. Use the
project's shared UI components for repeated controls and composition.
The theme uses semantic Tailwind tokens switched by the root `data-theme`
attribute. The selected dark/light preference is stored locally.

The visual direction is terminal-inspired, keyboard-first, and compact. Prefer
translucent surfaces and restrained backdrop blur for glass-like treatments,
with readable contrast in both themes. Keep the terminal navigator immediately
above the persistent online/offline, date/time, and local-mode status row.
Use the displayed Vim-style prefix-plus-key sequences as active
route-navigation bindings. Keep the prefix, timeout, and per-destination keys
centralized in `src/config/utilities.ts`; derive shortcut labels, terminal
prompt hints, behavior, and the in-app manual from that configuration.

## Planned layers

- `src/app`: router and app-level composition.
- `src/components/ui`: reusable UI primitives.
- `src/components/layout`: app shell, navigation, status bar, and command UI.
- `src/features`: dashboard and individual tools organized by feature.
- `src/database`: local structured storage using IndexedDB/Dexie where needed.
- `src/services`: external exchange-rate provider boundary and other I/O.
- `src/workers`: expensive image or calculation work.
- `src/lib`, `src/utils`, `src/hooks`, `src/types`, `src/config`: shared
  primitives only when a concrete caller requires them.
- `docs`: architecture, roadmap, decisions, compatibility, feature inventory,
  and persistent agent handoff.

No future directories are created until implementation needs them.

## Data and privacy boundaries

The application is local-first. The initial network boundary is currency
reference-rate retrieval; it must be isolated behind a provider interface.
Passwords, source image files, and private extracted metadata must not enter
application history or persistent storage. Image processing must remain in the
browser and must not upload files.

## Routing and loading

Utility routes use React Router. Lazy-load routes as feature behavior is added.

## Testing

Vitest and jsdom support focused unit/component tests, with React Testing
Library for user-observable component behavior. Playwright is configured for
browser workflows. Domain calculations should be testable without mounting
React. Use sanitized fixtures for any future image-format tests.

## Current UI foundation

The shell, dashboard, utility catalog, navigation, command dialog, status bar,
and shared primitives are separated into focused files. Utility routes currently
render placeholders and contain no calculation or image-processing behavior.

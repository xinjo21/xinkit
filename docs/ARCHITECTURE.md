# Architecture

## Application shape

XinKit is a client-side React single-page application built with Vite and
TypeScript. Feature UI is grouped under `src/features/<feature>`, shared
primitives and application chrome under `src/components`, and route/config
composition under `src/app` and `src/config`.

The application uses feature-oriented utility pages. Keep calculations and I/O
in relevant feature folders, separate from React presentation.

Production builds provide an installable PWA with a precached application shell.
Keep large WebAssembly binaries and runtime API responses outside the shell
cache; utility calculations and user files remain local, while currency rates
still require the network.

Use Tailwind utility classes for component styling. Keep global CSS to the
Tailwind import, theme tokens, and truly global browser defaults. Use the
project's shared UI components for repeated controls and composition.
The theme uses semantic Tailwind tokens switched by the root `data-theme`
attribute. The selected dark/light preference is stored locally.

The visual direction is terminal-inspired, keyboard-first, and compact. Prefer
translucent surfaces and restrained backdrop blur for glass-like treatments,
with readable contrast in both themes. Keep the terminal navigator immediately
above the persistent online/offline, date/time, and local-mode status row.
Use direct command aliases in `src/config/utilities.ts` for navigation and
calculations. Preview valid commands in the terminal prompt and open the
corresponding tool with its inputs when Enter is pressed. Keep displayed
aliases, command suggestions, and the in-app manual derived from that catalog.

## Planned layers

- `src/app`: router and app-level composition.
- `src/components/ui`: reusable UI primitives.
- `src/components/layout`: app shell, navigation, status bar, and command UI.
- `src/features`: dashboard and individual tools organized by feature.
- `src/database`: local structured storage using IndexedDB/Dexie.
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
shared primitives, and feature pages are separated into focused files. Unit,
password, time, date, and megapixel calculations run locally in the browser.
Currency reference rates come from Frankfurter through the currency feature's
provider boundary and are cached locally. Image metadata
inspection and removal run locally in the browser. Workspace preferences use
IndexedDB. Archived favorites and utility-history implementations remain in the
repository; existing local records are preserved, and utility visits are no
longer recorded.

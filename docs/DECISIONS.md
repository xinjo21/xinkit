# Decisions

## Phase 0

- **Implementation pause and direction:** The user stopped the all-at-once
  implementation because the emerging UI was not sufficiently modular and was
  using hand-authored component CSS instead of Tailwind utilities. The user
  explicitly requested Tailwind CSS, feature-based modularity, shareable
  components, and KISS/DRY/SOLID. Resume by splitting the in-progress UI into
  focused feature components and shared primitives before adding more behavior.
- **UI-first delivery:** Implement the visual interface before utility
  functionality. Keep utility routes as UI placeholders until the user asks to
  add behavior. Component styling uses Tailwind utilities and shared components;
  do not create component-level stylesheet systems.
- **Theme:** Use a manually selected dark/light theme through semantic Tailwind
  tokens and persist the preference locally. Use neutral gray surfaces and a
  moderately vivid blue accent.
- **Visual direction:** Keep the interface terminal-inspired and keyboard-first.
  Use translucent surfaces, subtle borders, and backdrop blur for a restrained
  glass effect, while keeping text legible over both themes. Keep sidebar group
  labels blue. The dashboard should stay compact without the workspace
  breadcrumb, welcome heading, utility filter, or descriptive subtitle.
- **Navigation and status:** Keep the terminal-style command prompt directly
  above the bottom online/offline, date/time, and local-mode status row. Use
  direct aliases for tool navigation and command calculations. Preview valid
  calculations while typing; Enter opens the relevant tool with the parsed
  inputs. Keep aliases centralized in the utility catalog and document them in
  the in-app manual. Retain Ctrl/⌘ K for the searchable command menu.
- **Color tools:** Keep HEX palette generation and WCAG contrast checking as
  separate utilities. Include a golden-angle palette that steps hues by
  approximately 137.5°. The user approved both tools, with contrast available
  from its own navigation destination.
- **Currency rates:** Use Frankfurter's v2 reference-rate API behind a
  feature-local provider boundary. Cache rates locally and distinguish stale
  cached data from newly retrieved rates.
- **Formatting and linting:** Keep Prettier options explicit in
  `.prettierrc.json` and use ESLint flat config for JavaScript and TypeScript.
- **Testing policy:** Do not author or run tests unless the user changes this
  instruction. Existing Phase 0 test scaffolding is retained but unused.
- **Vite + React + TypeScript:** use the official Vite React TypeScript
  scaffold as the client application baseline.
- **Node/npm:** use the installed Node 22 LTS line and npm; keep the npm lockfile
  authoritative.
- **Tailwind CSS v4:** use the official `@tailwindcss/vite` plugin integration.
- **React Router:** use the current declarative browser-router API with a
  minimal root route.
- **Vitest:** use it with the existing Vite configuration, jsdom, and React
  Testing Library for unit/component testing.
- **Playwright:** configure Chromium browser tests as a separately runnable
  end-to-end layer.
- **TypeScript compatibility:** Vite scaffold selected TypeScript 7, but
  current typescript-eslint declares support only for TypeScript below 6.1.
  Pin TypeScript to the compatible 5.9 line rather than forcing an unsupported
  peer dependency. Re-evaluate this during future dependency upgrades.
- **Scope:** add only foundation dependencies in Phase 0. Feature libraries
  such as Zustand, Luxon, Dexie, image parsers, and PWA tooling are deferred
  until their owning phase validates compatibility and need.

## Open technical investigations

- Confirm exchange-rate provider currency coverage, licensing, CORS behavior,
  quotas, and update cadence before Phase 3.
- Confirm real format/parser support and actual shutter-count availability
  before promising camera compatibility in Phase 4.
- Confirm lossless and selective metadata-removal coverage by format before
  Phase 5.
- PWA support targets current evergreen Chrome, Edge, Firefox, and Safari. The
  deployment serves the app from the HTTPS site root without a custom CSP.

## Phase 4

- **Image metadata inspection:** Parse a user-selected local image in the
  browser with ExifTool compiled to WebAssembly. Display parsed metadata in the
  inspector without persisting it, logging it, or sending it over the network.
- **Metadata exports:** Defer exports to a future feature; Phase 4 displays
  metadata only.
- **Maker notes and shutter counts:** Use ExifTool's manufacturer/model-aware
  MakerNote decoding to expose shutter counts where available. Do not promise
  universal camera/model support.

## Phases 5 and 6

- **Metadata removal:** Try the installed ExifTool WebAssembly writer first
  with all metadata groups removed, preserving the input image data when the
  format is supported. Verify the output before enabling downloads. If format
  writing or verification fails, use a browser canvas re-encode only when the
  browser can decode the image; label the fallback and its format/quality
  limitations. Keep original files untouched and process them locally.
- **Batch outputs:** Process selected files sequentially, retain outputs only
  in page memory, and offer individual and batch downloads. Do not persist
  source files, image metadata, or cleaned output.
- **Workspace data:** Use the installed Dexie/IndexedDB dependency for
  favorites, workspace preferences, and a bounded utility-visit history.
  History stores utility paths and timestamps only; omit URL search parameters,
  command inputs, generated passwords, and image metadata.
- **Quick access:** Keep aliases derived from the utility catalog. Favorites,
  recent tools, and utility routes are available from the command palette and
  workspace pages.

## Archived workspace quick access

- This policy supersedes the earlier Phase 6 quick-access decision below.
- Keep the favorites and utility-history implementation and documentation in
  the repository, but remove their routes and user-facing controls from the
  application until they are useful for the current toolkit.
- Stop recording utility visits. Preserve existing local favorites and visit
  records without reading, changing, or deleting them in the application.

## Phase 7

- **PWA and deployment:** Serve from the HTTPS site root and target current
  evergreen Chrome, Edge, Firefox, and Safari. No custom CSP is configured.
- **Offline behavior:** Precache the built app shell and route chunks, but not
  the 27 MB ExifTool WebAssembly binary or currency responses. Offline use does
  not imply that currency rates or ExifTool-backed metadata are available.
- **Updates:** Prompt before activating a new application version so an update
  does not unexpectedly discard in-progress utility input.
- **Performance:** Lazy-load utility routes and the command menu. Add workers
  only when runtime profiling demonstrates a main-thread workload that
  justifies them; the current build-size measurement alone does not establish
  that need.

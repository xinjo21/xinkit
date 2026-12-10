# Release readiness

## Reviewed

- Production build completes and emits a root-scoped PWA manifest and service
  worker. The precache contains 35 entries (about 1.0 MiB); the 27.8 MB
  ExifTool WebAssembly asset is excluded.
- Chromium, Firefox, and WebKit production previews were exercised at desktop
  and 390×844 mobile viewports. Password generation, command-menu visibility
  and accessible name, Escape dismissal, mobile navigation, and absence of
  horizontal overflow were verified without page errors.
- Chromium screenshots of the application and command menu were inspected at
  desktop and mobile sizes; the light theme was also visually inspected.
- Browser accessibility snapshots exposed the command dialog and its search
  control by name. Keyboard checks verified dialog opening, Escape dismissal,
  command entry, and seeded password generation. The theme's foreground tokens
  exceed WCAG AA's 4.5:1 text contrast threshold against the base and surface
  tokens in both themes.
- The production manifest and icons load, the service worker activates, and
  cached utility navigation works offline in Chromium, Firefox, and WebKit.
  In Chromium, the offline currency page showed its network/cache limitations.
- A bundled PNG was inspected by the image metadata utility. No external or
  non-GET network requests occurred during that workflow.
- `npm audit` and `npm audit --omit=dev` report zero vulnerabilities. A scoped
  `workbox-build` override selects `glob` 14.0.7, a patched release compatible
  with the Node engine and CommonJS `globSync` API Workbox uses. Production
  build verification passed with the override in place.
- Passwords and image metadata are processed locally. Passwords and seed
  phrases are not saved; image metadata is neither persisted nor transmitted.
  Currency reference rates and the ExifTool WebAssembly runtime are the
  documented network-dependent features.
- Settings links opened in a new tab include `rel="noopener noreferrer"`.
- Build output reports an existing 581.74 kB entry chunk warning and the
  ExifTool package's `node:fs/promises` browser-externalization warning.

## Verification limits

- A human screen-reader session was not performed. Browser accessibility
  snapshots and keyboard interactions are not a substitute for assistive
  technology interoperability testing.
- Browser engines were Playwright Chromium, Firefox, and WebKit; branded Chrome,
  Firefox, Safari, and Edge UI/install prompts were not manually tested.
- The ExifTool offline failure path and service-worker update prompt were not
  exercised interactively.

## Verification

- `npm run format:check`: passed.
- `npm run lint`: passed.
- `npm run build`: passed with the warnings noted above.
- `git diff --check`: passed.
- `npm audit --omit=dev`: zero vulnerabilities.
- `npm audit`: zero vulnerabilities after the scoped Workbox glob override.
- Chromium production review: exercised dialogs, password generation, mobile
  navigation, theme persistence, service worker, manifest, and offline routes.
- Firefox and WebKit production review: dialog/keyboard, seeded generation,
  mobile overflow, and cached offline utility routes.
- Local image review: bundled PNG loaded in the metadata utility without
  external or non-GET requests.
- `npm run build`: passed with the override; no dependency compatibility errors.
- Tests were not authored or run, per project policy.

Phase 8 is complete under the project's no-tests policy. The verification
limits above remain explicit; this review does not certify WCAG conformance or
replace a human assistive-technology acceptance pass.

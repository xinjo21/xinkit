# Compatibility

## Phase 0 verified environment

- Node.js: `v22.14.0`
- npm: `11.4.2`
- Git: `2.55.0`
- Vite: `8.4.2`
- React: `19.3.1`
- TypeScript: `5.9.3`
- Tailwind CSS: `4.3.5`
- Vitest: `5.1.2`
- React Router: `7.18.7`

See `package.json` and `package-lock.json` for resolved dependency versions.

## Current known boundaries

- The scaffold targets modern browsers consistent with Vite's production
  baseline. Legacy browser support has not been configured.
- Playwright's Chromium browser binary must be installed separately with
  `npx playwright install chromium`.
- Raw image, HEIC/HEIF, maker-note, shutter-count, and metadata-removal support
  have not been established in Phase 0. No compatibility claims are made.
- PWA and offline cache behavior are not implemented yet.

Revisit this matrix when each owning phase establishes and verifies its support.

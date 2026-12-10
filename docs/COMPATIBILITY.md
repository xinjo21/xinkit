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
- Image metadata inspection uses ExifTool 13.67 through
  `@colorhythm/exiftool-wasm` 1.0.12. The parser runs locally in WebAssembly and
  does not send image bytes to a server. ExifTool supports broad image metadata
  extraction and camera-specific MakerNote decoding; support still depends on
  file format, camera model, and the metadata present in the file.

- Shutter count is not a standard EXIF field; cameras store it in
  manufacturer-specific MakerNotes, with tag names and decoding varying by
  maker and model. ExifTool's [Nikon](https://exiftool.org/TagNames/Nikon.html)
  reference documents `MechanicalShutterCount` and model-specific encrypted
  ShotInfo shutter-count tags; its
  [Pentax](https://exiftool.org/TagNames/Pentax.html) reference documents a
  MakerNote `ShutterCount`, and its
  [Sony](https://exiftool.org/TagNames/Sony.html) reference lists shutter counts
  as valid only for some DSLR models.
- ExifTool decodes recognized shutter-count MakerNotes, including some Nikon,
  Pentax, and Sony models. There is no universal camera/model coverage; a count
  remains unavailable when ExifTool cannot decode one from the selected file.
- File selection is local to the browser. Browser preview availability may
  differ by format and browser; metadata parsing can still succeed without a
  preview.
- Metadata removal uses `@colorhythm/exiftool-wasm` 1.0.12 and ExifTool 13.67
  locally. Format writing varies; the browser fallback re-encodes only images
  that the browser can decode and is explicitly labeled. Browser/format
  behavior has not received a manual acceptance pass.
- Removal outputs are checked with ExifTool for supported EXIF, IPTC, XMP,
  MakerNotes, GPS, ICC, Photoshop, PNG, JFIF, QuickTime, RIFF, and JUMBF groups.
- PWA and offline cache behavior are not implemented yet.

Revisit this matrix when each owning phase establishes and verifies its support.

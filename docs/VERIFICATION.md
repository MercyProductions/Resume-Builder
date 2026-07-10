# Verification Log

Last run: 2026-07-08 21:55 CDT.

## Automated Gate

- `npm run test`: 11 files passed, 55 tests passed.
- `npm run lint`: passed.
- `npm run build`: passed. Vite still reports a chunk-size warning for the main bundle and dynamic DOCX chunk; this is a performance note, not a build failure.

## Browser QA

- Target: `http://127.0.0.1:5173`.
- Saved resume opened in Builder with the sample nursing resume.
- Export dialog verified PDF, Print, JSON single-resume, JSON full-backup, and DOCX actions. The DOCX note is visible: simplified ATS-safe layout, not visual template design.
- Print route verified with the same render path: `.resume-root` present, no resume `img`/`canvas`/`svg` raster assets, contact phone/email/LinkedIn rendered as PDF-preservable anchors.
- Settings paper-size switch verified: Letter print canvas `816px`; A4 print canvas `794px`; setting restored to Letter.
- Template gallery verified all 12 templates: Meridian, Atlas, Slate, Circuit, Sprout, Metro, Summit, Pulse, Chronicle, Duotone, Forge, Canvas.
- Gallery zero-results state verified with Creative + ATS 5 filter; reset action restores all templates.
- Mobile Builder viewport `390x844` verified: Edit/Preview tabs visible, Export visible, no horizontal overflow, console clean.
- Browser console checks for the exercised routes returned no warnings or errors.
- Browser plugin DOM snapshots were unavailable due a plugin-side `incrementalAriaSnapshot` error; verification used scoped DOM reads, interactions, screenshots, and console logs instead.

## PDF Export Smoke

- Captured live `/print/:resumeId` HTML snapshots for all 12 templates in both Letter and A4.
- Chrome headless printed 24 PDFs from those live snapshots.
- `pypdf` inspection summary:
  - 24 PDFs inspected.
  - Letter: 12 PDFs, page size `612x792`, all nonblank, all with extractable resume text and at least 3 link annotations.
  - A4: 12 PDFs, page size `595x842`, all nonblank, all with extractable resume text and at least 3 link annotations.
  - Page counts: Letter = 12 two-page PDFs; A4 = 10 two-page PDFs and 2 one-page PDFs.
  - Failures: 0.
- Visual spot checks rendered with Poppler:
  - Letter Pulse page 1 and page 2: text sharp/readable, no clipping, no blank trailing page.
  - A4 Duotone page 1: side rail tint prints, text remains readable, content fits on one page.
- Edge-specific print-dialog verification was not run because Microsoft Edge was not installed in the normal executable locations on this machine. The print route is browser-native and remains ready for Edge manual verification on a machine that has Edge.

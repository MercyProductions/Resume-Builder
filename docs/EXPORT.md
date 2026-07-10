# Export & Page System

## PDF export (D-04: print route + browser print-to-PDF)

Why: the browser's print engine renders real vector text from the exact CSS the preview uses — the only zero-drift, selectable-text, ATS-readable option without a server. jsPDF/pdfmake can't reproduce our layouts; html2canvas rasterizes text. Do not revisit this without a QUESTIONS.md entry.

### `/print/:resumeId` (PrintView page)

- Renders **only** the resume — no app chrome, no providers beyond stores/router. Reuses the exact same render path as the preview: build `ResumeRenderModel` → engine component. Any styling difference between preview and print is a bug.
- `styles/print.css`:
  ```css
  @page { size: letter; margin: 0; }        /* set to a4 from settings via a data attr */
  @media print {
    html, body { background: white !important; }
    .print-toolbar { display: none; }
  }
  ```
  Page margins are NOT `@page` margins — the template's `--r-page-pad` provides them, so preview and print share one geometry source.
- On screen, the route shows a slim toolbar: "Open print dialog" button + tip text ("In the dialog choose **Save as PDF**, set margins to **None**, enable **Background graphics**"). With `?auto=1` (used by the Export dialog) it calls `window.print()` after `document.fonts.ready` resolves — **never before**, or fonts fall back and metrics shift.
- Pagination correctness: `break-inside: avoid` on every item and heading (already in engine CSS); test wave-1 templates at 1 and 2+ pages in Chrome and Edge.

### Export dialog (Builder top bar)

Options: **PDF** (opens `/print/:id?auto=1` in a new tab), **Print** (same route, framed as printing), **JSON — this resume** (`downloadJson(resume)`), **JSON — full backup** (`exportAllAsJson()`), **DOCX** (implemented Phase 7 stretch; simplified ATS-safe layout). Show the template's ATS score + `bestUse` chips in the dialog footer as a last-moment nudge.

### DOCX (stretch, Phase 7)

Implemented via the `docx` npm package, generated from the render model: content-faithful, single-column, standard headings — deliberately *not* design-faithful (Word can't mirror our CSS). Label it in the UI: "DOCX export uses a simplified ATS-safe layout."

## JSON import/export

- Full backup shape: `{ app: 'resume-studio', schemaVersion, exportedAt, profile, resumes, settings }`.
- Import (Settings page): validate shape → run migrations if older → preview counts ("1 profile, 3 resumes") → **merge or replace** choice; merge dedupes by id. Single-resume import attaches to the existing profile untouched.
- Validation failures produce a human error ("This file doesn't look like a Resume Studio backup"), never a crash.

## Page metrics & overflow detection (`lib/export/pageMetrics.ts`)

Single source of page truth:

```ts
const PAGE = {
  letter: { w: 816, h: 1056 },   // px @ 96dpi (8.5×11in)
  a4:     { w: 794, h: 1123 },
};
```

- **PagedPreview** renders the resume at true page width inside a scaled wrapper (`transform: scale(zoom)`). Zoom controls: fit-width / 100% / ± steps (50–150%).
- **Page count**: measure rendered content height (`ResizeObserver` on the resume root, debounced ~150 ms) → `ceil(contentH / pageH)`. Draw hairline page-break guides at each page boundary and a paper-edge shadow per page so users *see* pages, not one endless strip.
- **Overflow warning**: when page count > `DesignConfig.pageLimit`, show `PageOverflowBadge` on the preview ("Runs 4 lines onto page 2") with one-click remedies: density → compact, detail level → brief, or open the Check tab (QC-21 lists the longest sections). Same measurement feeds QC-20/21 — never implement page math twice.
- Known limit: measured height is an approximation of print pagination (break-avoid can push items). Treat the badge as guidance; the print route is truth. Acceptable.

## Print quality bar (manual checks, every wave-1 template)

- Text selectable in the exported PDF; no rasterized text anywhere.
- Accent colors and rail tints survive with "Background graphics" on; **templates must not encode meaning in background color alone** (Duotone's rail must still read as a column without its tint).
- 1-page resume exports exactly 1 page (no blank trailing page — watch for margin-collapse at the root).
- Links are clickable in the PDF (`<a href>` in render output).
- A resume with every section populated + a minimal one (contact + 1 job) both export cleanly.

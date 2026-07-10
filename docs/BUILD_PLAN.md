# Build Plan

Seven phases. Each has an **exit criteria** block — all boxes checked (and `npm run build` + `npm run test` green) before the next phase starts. Update checkboxes in this file as you go. When blocked on a product/design decision, use QUESTIONS.md (see CLAUDE.md rules).

---

## Phase 1 — Foundation

- [x] Scaffold Vite + React + TS strict; install deps from ARCHITECTURE.md § Tech stack (React 19 — see DECISIONS.md D-15)
- [x] Tailwind v4 + app design tokens (see § App design language below)
- [x] Folder structure per ARCHITECTURE.md; `types/` copied from DATA_MODEL.md
- [x] Router with all 8 routes stubbed; app shell (sidebar nav, page container, mobile nav)
- [x] `lib/storage/`: persistence wrapper (quota-guarded Zustand `persist` storage), `{ schemaVersion, data }`, migration chain (v1 = identity), quota guard
- [x] Three Zustand stores wired to storage (`lib/store/`)
- [x] `data/sampleProfile.ts`: rich realistic CNA→nursing-student profile (2 jobs × 4 bullets, education in progress, BLS/CNA certs, skills, 1 project, volunteer) — every section populated
- [x] `lib/utils/dates.ts` (YearMonth format/compare/gap math) + tests
- [x] Vitest running; storage + dates tests pass (15/15 green)

**Exit:** app boots, navigates all routes, sample profile loads into the store, refresh persists state.

## Phase 2 — Profile Editor

- [x] Editor layout: section list rail + active section form; per-section completeness ticks
- [x] Contact form (links list with kind picker); validation inline, not blocking (bad email = warning chip)
- [x] Experience editor: item CRUD, @dnd-kit reorder, current-job toggle disabling endDate, bullet list editor (add/remove/reorder/edit), skillsUsed tag input, collapsible notes
- [x] Education, certifications (expiry aware), skills (groups + tag input), projects, awards, volunteer editors — same interaction patterns as experience, one component each conforming to the common editor shape
- [x] Custom sections: add/rename/delete; heading+body+bullets items
- [x] Summary + references statement editors
- [x] Autosave on change (store write = save); "Saved" indicator; `updatedAt` maintained
- [x] Dashboard v1: profile completeness ring, "Load sample profile" empty state, resume list placeholder

**Exit:** full profile enterable, survives refresh, reorder works with keyboard too, empty states designed.

## Phase 3 — Template System (wave 1)

- [x] Render model builder: `buildRenderModel(resume, template)` — ordered visible non-empty sections, formatted dates, resolved theme (accent/fonts/spacing×density) + `reconcileSections` normalizer + tests
- [x] Engines: `single` + `sidebar` with their CSS (custom-property driven, `break-inside` rules)
- [x] Section renderers for all SectionKinds
- [x] Definitions: Meridian, Atlas, Slate, Circuit, Sprout, Metro (all fields incl. creativeSupport ×3, atsNotes, taglines)
- [x] `registry.ts` + integrity test (every definition complete, ids unique, fonts installed, accent ids valid)
- [x] Fonts installed and loaded
- [x] `data/accentPalettes.ts`; `DEFAULT_SECTION_ORDERS` per job type
- [x] Template Gallery: live scaled thumbnails (user data or sample), AtsBadge, bestUse chips, expandable atsNotes, filter bar
- [x] New Resume wizard: job type → creative level → filtered gallery → creates snapshot resume

**Exit:** create a resume via wizard; all 6 templates render the sample profile distinctly and correctly at all 3 creative levels; gallery filters work.

## Phase 4 — Builder Workspace

- [x] Two-pane Builder; mobile tab fallback
- [x] PagedPreview: true-width render, zoom (fit/100%/steps), page-break guides, paper shadow, `ResizeObserver` page count
- [x] Content tab: section reorder (drag + keyboard), visibility toggles, detailLevel control, inline item/bullet editing (reuse Phase 2 editors)
- [x] Design tab: template mini-cards with hover try-on, accent picker, font pairing override, creative level, density, date format, page limit
- [x] PageOverflowBadge + one-click remedies
- [x] Top bar: rename, "Sync from profile" chip (per-section sync dialog, compares `updatedAt`), export dialog
- [x] Saved Resumes page: cards (name, template, jobType, updated, page count), duplicate/rename/delete, "Create ATS version" action

**Exit:** the full edit loop feels live — every design/content change reflects in preview immediately; overflow badge accurate within a couple of lines; two resumes from one profile diverge safely; sync works per-section.

## Phase 5 — Intelligence

- [x] `lib/analysis/qualityRules.ts`: all QC rules from INTELLIGENCE.md + unit tests per rule (fixture resumes)
- [x] Check tab: ScoreDial, grouped FindingCards, Fix/Go-to/Dismiss, dismissed persistence
- [x] `verbBanks.ts` + example bullets per job type (incl. the CNA example) in `data/`
- [x] Bullet Builder dialog: Mode A rewrite prompts, Mode B slot builder, tones, undo toast
- [x] `keywordTaxonomy.ts` (~600 terms w/ synonyms) + `keywords.ts` pipeline + tests (incl. c++/c#/node.js tokenization, synonym matching)
- [x] Tailor tab: paste + meta fields, match summary, missing-keyword chips with the three actions, SuggestionCards, honesty footer
- [x] QC-31 wired to template ATS score; QC-21 wired to page metrics

**Exit:** checker catches seeded flaws in a fixture resume and score reacts to fixes; bullet builder round-trips the CNA example; tailor on a real nursing JD produces sensible matched/missing lists and D-14 holds (nothing auto-edits experience).

## Phase 6 — Export

- [x] `/print/:resumeId` + `print.css` + `?auto=1` after `document.fonts.ready`
- [x] Export dialog: PDF, Print, JSON (single + full backup)
- [x] JSON import in Settings: validate → migrate → preview → merge/replace
- [x] Settings page complete (paper size, defaults, data reset w/ confirm)
- [x] Print-quality pass per EXPORT.md § quality bar, all templates, letter + A4

**Exit:** every template exports a selectable-text PDF from Chrome; backup exports and re-imports losslessly on a cleared browser. Edge-specific print-dialog verification is noted in `docs/VERIFICATION.md` because Edge was not installed on this machine.

## Phase 7 — Wave 2 + Polish

- [x] Engines `banner` + `timeline`; definitions Summit, Pulse, Chronicle, Duotone, Forge, Canvas; print-quality pass on each
- [x] Micro-interactions: panel transitions, template try-on crossfade, dial animation, drag ghosts (CSS transforms only, 150–250 ms, respect `prefers-reduced-motion`)
- [x] Empty-state + tooltip sweep across all pages
- [x] Mobile pass on Dashboard/Profile/Builder/Gallery
- [x] Error boundaries per page; storage-corruption recovery path ("Reset with backup download")
- [x] Validation sweep (dates: end ≥ start; URL shape; required-on-export nudge not block)
- [x] Stretch: DOCX per EXPORT.md (timebox 1 day)
- [x] Full regression: § Testing checklist below

**Exit:** testing checklist green; no console errors anywhere; Lighthouse a11y ≥ 95 on Dashboard/Builder.

---

## Testing checklist (final regression)

**Automated (Vitest, growing from Phase 1):** storage migrations & quota; date utils; `reconcileSections`; render-model builder (hides empty, respects order/visibility/detail); registry integrity; every QC rule positive+negative; keyword pipeline; page math.

**Manual flows:**
1. Fresh browser → sample profile → wizard → builder → export PDF (the demo path — must be flawless)
2. Fresh browser → hand-enter minimal profile → Atlas → 1-page PDF
3. One profile → creative resume + "Create ATS version" → both export, edits don't cross
4. Profile edit after resume creation → chip appears → per-section sync
5. Nursing JD in tailor → add missing skill → keyword flips matched → summary suggestion accept → text lands correctly
6. Overflow: stuff a resume past 1 page w/ limit 1 → badge → compact density fixes it
7. Checker: fixture with 10 seeded flaws → all caught → fixes raise score; dismiss persists across reload
8. Export full backup → clear site data → import → everything identical
9. Every template × 3 creative levels × 2 accents eyeballed in gallery try-on
10. Mobile (390px): enter a job, reorder sections, view preview, export
11. localStorage quota: import a huge backup → graceful toast, no data loss
12. Print dialog in Chrome + Edge; margins None; background graphics on/off noted

## App design language (Phase 1 tokens — the "premium SaaS" feel)

Distinct from resume templates. Suggested: near-black surface-on-light with one confident accent (indigo `#4f46e5` family), Inter Variable for UI, 8px spacing grid, 12px card radius, soft layered shadows, generous whitespace, subtle borders (`#e5e7eb`) over heavy dividers. Dark mode is a future idea — don't build it now, but don't hardcode raw hex in components (use Tailwind theme tokens).

## Future upgrade ideas (out of scope — do not build)

- AI provider plug-in (`lib/analysis/ai/` interface; Anthropic API key in settings) upgrading bullet rewrites, summary generation, JD analysis to real LLM quality
- Cover letter builder sharing profile + tailoring data
- Cloud sync/auth (schemaVersion + UUID ids already make this migration-friendly)
- True DOCX design fidelity per template
- Interview-prep mode from the "be ready to address" list
- Shareable read-only web resume link
- Version history/diff per resume; A/B duplicate comparison view
- Localization (A4 default, date formats, section titles)
- Dark mode for the app shell

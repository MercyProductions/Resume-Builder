# Architecture

## Tech stack

| Concern | Choice | Notes |
|---|---|---|
| Build | Vite 6 | `npm create vite@latest` React + TS template |
| UI | React 18 + TypeScript (strict) | `"strict": true`, `noUncheckedIndexedAccess: true` |
| App styling | Tailwind CSS v4 | App shell only — never inside templates |
| Template styling | Plain CSS + custom properties | One stylesheet per layout engine |
| State | Zustand + `persist` | localStorage, versioned + migrations |
| Routing | react-router-dom v7 (library mode) | |
| Drag & drop | @dnd-kit/core + @dnd-kit/sortable | |
| UI primitives | Radix UI (dialog, dropdown, tooltip, popover, tabs, switch, slider) | |
| Icons | lucide-react | |
| Fonts | @fontsource-variable packages | List in TEMPLATES.md § Fonts |
| Tests | Vitest + @testing-library/react | |
| Lint/format | ESLint + Prettier defaults | Don't spend time customizing |

## Folder structure

```
src/
  main.tsx, App.tsx            # providers + router
  types/                       # data model (copy from docs/DATA_MODEL.md)
    resume.ts, template.ts, analysis.ts, settings.ts
  pages/
    Dashboard/
    ProfileEditor/
    Builder/                   # the main workspace (editor panel + live preview)
    TemplateGallery/
    SavedResumes/
    Settings/
    PrintView/                 # chromeless print route
  components/
    ui/                        # Button, Input, TextArea, Select, Dialog, Tooltip,
                               # EmptyState, Chip, SegmentedControl, ProgressRing...
    editor/                    # section editor forms (ExperienceEditor, SkillsEditor, ...)
    preview/                   # PagedPreview, ZoomControls, PageOverflowBadge
    gallery/                   # TemplateCard, TemplateFilterBar, AtsBadge
    tailor/                    # JobDescriptionInput, KeywordMatchList, SuggestionCard
    checker/                   # FindingCard, ScoreDial, CheckerPanel
  templates/
    engines/                   # SingleColumnEngine.tsx/.css, SidebarEngine.tsx/.css,
                               # BannerEngine.tsx/.css, TimelineEngine.tsx/.css
    sections/                  # shared renderers: HeaderBlock, ExperienceSection,
                               # EducationSection, SkillsSection, ProjectsSection, ...
    definitions/               # one file per template: meridian.ts, atlas.ts, ...
    registry.ts                # id → TemplateDefinition map + integrity test
  lib/
    storage/                   # persistence wrapper, schemaVersion, migrations, import/export
    analysis/                  # qualityRules.ts, keywords.ts, bulletBuilder.ts, verbBanks.ts
    export/                    # pageMetrics.ts, printUtils.ts, (docx.ts later)
    utils/                     # dates.ts, text.ts, ids.ts
  data/
    sampleProfile.ts           # rich realistic sample (a nurse or CNA — matches user's domain)
    accentPalettes.ts          # curated accent colors
    keywordTaxonomy.ts         # skill/keyword taxonomy for the tailor
  styles/
    app.css                    # Tailwind entry
    print.css                  # @page rules, print-only resets
```

## Routes

| Route | Page | Notes |
|---|---|---|
| `/` | Dashboard | Greeting, profile completeness, resume cards, quick actions |
| `/profile` | Profile Editor | The master profile — all sections |
| `/resumes` | Saved Resumes | Card grid, duplicate/delete/rename |
| `/resumes/new` | New Resume Wizard | 3 steps: target job type → creative level → template pick |
| `/builder/:resumeId` | Builder | The core workspace (below) |
| `/templates` | Template Gallery | Browsable cards; "Use this template" → wizard or applies to current resume |
| `/settings` | Settings | Paper size, date format, default template, data reset, JSON import/export |
| `/print/:resumeId` | Print View | Chromeless; renders resume only; auto-opens print dialog via query flag |

## The Builder workspace (most important screen)

Two-pane layout. **Right pane: always-visible live preview** (PagedPreview with zoom controls, page count, overflow warnings). **Left pane: tabbed panel**, tabs:

1. **Content** — section list (drag to reorder, toggle visibility), click a section to edit its items inline. Bullet-level editing with the "Improve" button (bullet builder).
2. **Design** — template switcher (mini cards), accent color, font pairing override, creative level (conservative/balanced/bold), density (compact/normal/roomy), date format, page size.
3. **Tailor** — paste job description → keyword match report + suggestions (INTELLIGENCE.md).
4. **Check** — quality checker findings list with accept/dismiss (INTELLIGENCE.md).

Top bar: resume name (inline rename), "Sync from profile" chip when profile is newer, Export button (opens export dialog → PDF / JSON / print).

Preview updates live on every keystroke (state is already in memory; renders are cheap — memoize section renderers, debounce only the overflow measurement ~150 ms).

Mobile (<900px): panes become tabs (Edit / Preview) — preview stays fully functional, editing is single-column.

## State management

Three Zustand stores, each persisted separately (smaller writes, isolated corruption):

- `useProfileStore` — the master `Profile`
- `useResumesStore` — `Resume[]` (each a snapshot; see DECISIONS.md D-05) + CRUD + `syncSectionFromProfile(resumeId, sectionKind)`
- `useSettingsStore` — `AppSettings`

Persistence wrapper (`lib/storage/`):
- Key names: `resume-studio:profile`, `resume-studio:resumes`, `resume-studio:settings`
- Payload: `{ schemaVersion: number, data: T }`
- `migrate(payload)` — chain of `vN → vN+1` functions; unit-tested
- Quota guard: catch `QuotaExceededError`, surface a toast ("Storage full — export a backup and delete old resumes")
- `exportAllAsJson()` / `importFromJson(file)` with schema validation (hand-rolled guards are fine; zod optional)

## User flow (happy path)

1. First visit → Dashboard shows a strong empty state: "Start your profile" + "Load sample profile" (loads `sampleProfile.ts` so every screen is demo-able immediately).
2. User fills Profile Editor (autosaves on change, per-section completeness ticks).
3. "Create resume" → wizard: pick target job type (chips: Healthcare, Nursing, Tech, Cybersecurity, Software, Business, Customer Service, Management, Trades, Creative, Entry-level, Student) → creative level → template gallery filtered to good fits for that job type (with ATS badges).
4. Lands in Builder. Edits content, reorders sections, tweaks design. Preview live-updates.
5. Runs Check tab → fixes findings.
6. Optionally pastes a job description in Tailor tab → applies suggestions.
7. Export → PDF via print route.

## Component conventions

- Section editors are one component per section kind, all conforming to a common shape (`items`, `onChange`) so the Content tab can render them generically from `SECTION_REGISTRY`.
- Template rendering is pure: `(ResumeRenderModel, TemplateDefinition, ThemeOverrides) → JSX`. No store access inside `templates/` — the Builder assembles a `ResumeRenderModel` (visible sections in order, formatted dates, resolved theme) and passes it down. This keeps PrintView trivially able to reuse the exact same render path.
- Every list screen has a designed empty state (icon, one sentence, primary action). No blank whitescreens.

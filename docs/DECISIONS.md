# Architectural Decisions (locked)

Decisions made by the architect (Fable). Each has rationale. If a decision turns out to be wrong in practice, don't silently change it — add an entry to QUESTIONS.md explaining what broke.

## D-01: Vite + React 18 + TypeScript strict, no framework server
Local-first app with zero backend. SSR/Next.js buys nothing here and complicates the print route and localStorage access. Vite gives fast DX and a simple static build.

## D-02: Tailwind CSS v4 for the app shell; plain CSS + custom properties for resume templates
The app UI benefits from Tailwind's speed. Resume templates must NOT use Tailwind: they need (a) runtime theming (accent color, fonts, spacing scale are user-picked → CSS custom properties), (b) print fidelity (a small, auditable stylesheet per layout engine), and (c) isolation from app styles. Each layout engine gets its own `.css` file; template definitions inject tokens as CSS variables on the resume root element.

## D-03: Zustand with `persist` middleware → localStorage
Redux is overkill; React context alone gets messy across 10 pages. Zustand stores are small, testable, and `persist` handles hydration. Storage payload is wrapped in `{ schemaVersion, data }` with a migration function chain (see ARCHITECTURE.md § State).

## D-04: PDF export = dedicated print route + browser "Save as PDF"
Client-side PDF libs (jsPDF, pdfmake) cannot reproduce CSS layouts; html2canvas rasterizes text (blurry, unselectable, ATS-hostile). The browser's print-to-PDF engine renders real vector text from the exact same CSS as the preview — perfect fidelity by construction. We ship a chromeless `/print/:resumeId` route with `@page` rules and call `window.print()`. Documented UX in EXPORT.md. DOCX is implemented via the `docx` npm package (content-faithful, not design-faithful — set that expectation in the UI).

## D-05: Resume versions are snapshots of the profile, with explicit re-sync
Each saved resume deep-copies the profile content at creation. A "Sync from profile" action (per section or whole resume) pulls updates in. Rationale: an overlay/override system (resume stores diffs against a live profile) is far more bug-prone, and users tailoring a resume to a job *want* it frozen. Trade-off (edits don't auto-propagate) is acceptable and made visible via a "profile has newer data" hint chip.

## D-06: All intelligence features are local, rule-based heuristics — no LLM, no network
There's no backend and no API key handling in scope. The quality checker is a rule engine, the bullet tool is a guided builder + verb banks (not fake NLP), the job tailor is keyword extraction + taxonomy matching. Every feature must be honest in its UI about what it does. An AI-provider plug-in interface is a future idea (BUILD_PLAN.md § Future), not scope.

## D-07: Fonts self-hosted via @fontsource
CDN fonts break offline use and can shift metrics between preview and print. Install only the families the template roster needs (see TEMPLATES.md § Fonts), prefer variable fonts to cap bundle size.

## D-08: Dates stored as `"YYYY-MM"` strings (+ `current: true` flag)
Resumes never need day precision. String compare sorts correctly, no timezone bugs, trivially formatted per-template ("Jun 2024", "06/2024", "2024").

## D-09: IDs via `crypto.randomUUID()`
Everywhere. No incremental counters (breaks on import/merge).

## D-10: Default paper size US Letter; A4 available in Settings
User's locale is US. Page math (see EXPORT.md) reads the size from settings — don't hardcode 1056px anywhere outside the page-metrics util.

## D-11: Drag-and-drop via @dnd-kit
Actively maintained, accessible (keyboard sortable), works with React 18 strict mode. Used for: section reorder, item reorder within sections (experience entries, bullets).

## D-12: UI primitives = Radix UI primitives styled with Tailwind, icons = lucide-react
Hand-rolling dialogs/tooltips/dropdowns wastes time and loses accessibility. No heavyweight component library (Material/Ant would fight the premium custom look).

## D-13: Testing = Vitest + React Testing Library for logic; manual checklist for visual/print
Unit-test what's deterministic and high-value: storage/migrations, quality-checker rules, keyword extraction, page-overflow math, template registry integrity. Visual and print quality are verified with the manual checklist in BUILD_PLAN.md — do not attempt screenshot testing infra.

## D-14: Job-tailoring suggestions never auto-edit experience content
The tailor may add items to the *Skills* section with one click (skills are self-declared) but for experience/summary it only *suggests* wording — the user applies edits manually or via an explicit accept button per suggestion. This is the no-fabrication guarantee: nothing enters the resume that the user didn't affirm.

## D-15: React 19 (not 18)
ARCHITECTURE.md originally specified React 18. The current Vite React-TS template scaffolds React 19 by default, and all chosen libraries (react-router-dom v7, Radix UI, @dnd-kit) support it. No app code depends on an 18-only API. Building against 19 rather than pinning down avoids fighting the toolchain for no benefit.

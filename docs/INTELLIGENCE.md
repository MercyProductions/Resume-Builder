# Intelligence Features (all local, rule-based — D-06)

Three features share `lib/analysis/`. None makes network calls. Each is honest in its UI about being a smart assistant, not magic: suggestions are *offered*, and nothing edits experience content without an explicit user accept (D-14).

## 1. Quality Checker (`lib/analysis/qualityRules.ts`)

A rule engine: `runChecker(resume: Resume): Finding[]`.

```ts
interface Finding {
  ruleId: string;            // stable — used for dismissedFindings
  severity: 'error' | 'warning' | 'tip';
  section: SectionKind | 'general';
  itemId?: Id;               // deep-link: clicking a finding scrolls to + highlights the item
  message: string;           // what's wrong, plainly
  suggestion: string;        // what to do about it
  autoFix?: () => Partial<Resume>;  // only for mechanical fixes (e.g. reorder)
}
```

Rules are pure functions in one array — trivially unit-testable, trivially extensible. Ship these (severity in parens):

**Contact & structure**
- QC-01 (error) Missing phone or email
- QC-02 (warning) No LinkedIn/portfolio link (skip for trades)
- QC-03 (warning) Location missing or looks like a full street address (privacy + convention)
- QC-04 (warning) Summary section empty
- QC-05 (tip) Section order fights convention for the resume's job type (e.g. student resume with education below experience) — has `autoFix`
- QC-06 (warning) Experience items not in reverse-chronological order — has `autoFix`
- QC-07 (warning) Unexplained gap > 12 months between consecutive jobs (tip: address in summary or a custom section)

**Bullet quality** (run per bullet)
- QC-10 (warning) Weak opener: starts with "Responsible for", "Helped", "Worked on", "Duties included", "Tasked with", "Assisted with" (bank of ~15 phrases)
- QC-11 (tip) No metric anywhere in a job's bullets (detect digits/%/$ absence) — "Numbers make bullets believable: how many patients, tickets, users, dollars?"
- QC-12 (warning) Same opening verb used 3+ times across the resume
- QC-13 (warning) Bullet > 220 chars (two lines) or a paragraph masquerading as a bullet
- QC-14 (tip) Bullet < 25 chars — likely a bare duty ("Answered phones")
- QC-15 (warning) First-person pronouns ("I", "my", "we") in bullets or summary
- QC-16 (warning) Buzzword soup: 2+ hits from a bank of empty phrases ("team player", "hard worker", "go-getter", "results-driven", "think outside the box", "detail-oriented" as a bare claim)
- QC-17 (tip) Job with 0 bullets, or > 8 bullets (suggest trimming to the strongest 4–6)

**Content balance**
- QC-20 (warning) Total content ≪ a page (< ~55% fill) — suggest sections to add (pull from empty profile sections)
- QC-21 (warning) Overflows the page limit set in `DesignConfig.pageLimit` (uses the same measurement as the preview badge)
- QC-22 (tip) Skills section: < 4 skills, or > 25 (unfocused)
- QC-23 (tip) Generic summary: contains no term from the resume's own skills/experience and no job-type keyword — "This summary could belong to anyone; name your specialty."
- QC-24 (warning) Expired certification (expiryDate in the past) still listed without renewal

**ATS content checks** (complement the template-level score)
- QC-30 (warning) Non-standard section titles on custom sections that duplicate standard ones (e.g. "Where I've Worked" → suggest "Experience")
- QC-31 (tip) Template ATS score ≤ 3 while `bestUse` of the target is online applications — suggest the "Create ATS version" action
- QC-32 (warning) Email looks unprofessional (nickname patterns, "420", "xX") — suggest firstname.lastname style
- QC-33 (tip) Date ranges with only years while gaps exist (months clarify gaps)

**Spelling/grammar (scoped honestly)**
- QC-40 (warning) Misspellings from a curated resume-domain dictionary (~200 common errors: "recieved", "managment", "cardiacc"...), plus doubled words ("the the"). Do **not** attempt full grammar checking — no library we'd ship does it credibly offline; say what we check in the UI ("common misspellings").

**Checker panel UX**: findings grouped by severity, each a `FindingCard` with Fix (when `autoFix`), Go to item, and Dismiss (persists via `dismissedFindings`). A `ScoreDial` (0–100: start at 100, −8/error, −4/warning, −1/tip, floor 20) gives the satisfying number; label bands Excellent/Strong/Getting there/Needs work.

## 2. Bullet Builder (`lib/analysis/bulletBuilder.ts`, `verbBanks.ts`)

Not fake NLP — a **guided writing tool** with two modes, opened from any bullet's "Improve" button.

**Mode A — Rewrite prompts (default).** Analyzes the existing bullet with the QC-10..16 heuristics and shows targeted prompts *with* suggested rewrites the user can edit before accepting:
- Weak opener → offer 5 verb swaps from the selected tone's bank, re-rendering the bullet with each ("Helped residents with meals" → "**Assisted 20+ residents** with meals" — verb swap + prompt for the number).
- No metric → tone-aware question chips: healthcare ("How many patients per shift?"), tech ("How many users/requests? How much faster?"), service ("Calls per day? Satisfaction score?"). Answer fills a slot in the rewritten bullet.
- Too long → offer the bullet split at conjunctions into two candidates.

**Mode B — Build from scratch.** Four slots: **[Action verb] + [what you did] + [context/scale] + [outcome]** with the verb picker, an examples drawer showing 3 finished bullets for the user's job type (write ~5 per JobType in `data/`, including the CNA example from the product spec), and live assembly preview. Outcome slot is optional but nagged once.

**Tones** (pick applies to verb banks + example set): Simple, Professional, Healthcare, Technical, Leadership, Achievement-focused. `verbBanks.ts`: ~40 verbs per tone, grouped by verb kind (built/improved/led/supported/analyzed). Healthcare bank includes domain verbs: administered, charted, triaged, ambulated, monitored, documented, educated.

Accepting writes the new text to the bullet (single undo step — keep the old text in component state for an "Undo" toast).

## 3. Job Description Tailor (`lib/analysis/keywords.ts`)

Pipeline for `analyzeJobDescription(jd: string, resume: Resume): KeywordReport`:

1. **Normalize**: lowercase, strip punctuation (keep `+ # .` for c++, c#, node.js), collapse whitespace.
2. **Extract candidates**: unigrams + bigrams + trigrams, minus a standard stopword list, minus JD boilerplate ("equal opportunity", "benefits include", salary/legal phrases — small blacklist).
3. **Match against `data/keywordTaxonomy.ts`**: ~600 curated terms with synonyms, grouped by category (`clinical`, `technical`, `tooling`, `certifications`, `soft`, `operations`, `safety`, `customer`, `leadership`). Taxonomy entries: `{ term, synonyms: string[], category, jobTypes: JobType[] }` — synonyms catch "EMR/EHR/Epic", "CI/CD / continuous integration". Also keep high-frequency non-taxonomy bigrams (appear ≥ 2× in the JD) as `category: 'other'` so we don't miss company-specific terms.
4. **Score & bucket**: for each keyword, count JD occurrences; search resume text (skills, bullets, summary, certs — via each item's text + `skillsUsed`) → `matched` / `missing`; resume skills absent from the JD → `extras`.

**Tailor tab UI** (top → bottom):
- Paste box + optional job title/company fields (saved to `TailoringData`).
- **Match summary**: "You match 14 of 21 keywords" with a category breakdown bar.
- **Missing keywords**, sorted by `jdCount`: each chip expands to actions — *Add to Skills* (one click; allowed per D-14), *Find related experience* (searches bullets for the synonyms and shows near-misses: "You mention 'charting' — the posting says 'documentation'"), or *I don't have this* (moves it to a "be ready to address" list — the honest handling of missing qualifications).
- **Suggestions** (generated from the report, each an accept/edit/dismiss `SuggestionCard`):
  - Summary: propose weaving the top 2 missing keywords the user *does* have evidence for + mirroring the JD's job title if the user's target differs only in phrasing.
  - Bullets: for matched-but-buried keywords (found only in `skillsUsed`, not in any bullet), point at the specific job and offer to open the Bullet Builder pre-seeded with that keyword.
  - Verb upgrades: reuse QC-10 findings, reframed as "this posting emphasizes leadership — consider 'coordinated' over 'helped'" when the JD's category profile skews leadership.
- Footer note, always visible: *"Suggestions only reword what's already true in your profile. Nothing is invented."*

## Shared guardrails

- All three features run on the **resume snapshot**, not the master profile.
- Everything in `lib/analysis/` is pure functions over data — zero React imports — and is the primary unit-test target (see BUILD_PLAN.md § Testing).
- Word banks, taxonomies, example bullets live in `data/` as typed constants so they're editable without touching logic.

# Template System

The heart of the product. The goal: 12 templates that feel individually *designed* — different personalities, not one layout with 12 color swaps — while sharing enough machinery that they're cheap to build and impossible to break individually.

## Design: engines × definitions × sections

Three layers:

1. **Layout engines** (4 components, each with its own CSS file) own page geometry: column structure, where the header sits, how sections flow. They render slots.
2. **Template definitions** (12 config objects, `TemplateDefinition` in DATA_MODEL.md) own personality: fonts, spacing scale, header style, skill display, divider treatment, accent behavior per creative level, default section order.
3. **Section renderers** (shared components in `templates/sections/`) own content markup: one component per `SectionKind`, styled entirely through the CSS custom properties the definition injects.

The resume root element gets a class `tpl-<engine>` and inline CSS variables:

```
--r-font-heading, --r-font-body, --r-heading-weight,
--r-accent, --r-accent-soft, --r-ink, --r-ink-muted,
--r-page-pad, --r-section-gap, --r-item-gap, --r-line-height,
--r-name-size, --r-divider-style ...
```

Engine CSS + section CSS reference only these variables and their engine class. Result: a new template = a new definition file + at most a few lines of engine CSS. **This is why every template stays printable and consistent — creativity lives in tokens and composition, not in one-off CSS.**

### The four engines

| Engine | Geometry | Pagination behavior |
|---|---|---|
| `single` | One column, header on top | Excellent — flows naturally across pages |
| `sidebar` | Narrow rail (~32%, contact/skills/certs) + main column | Rail repeats nothing on page 2; warn ≥2 pages (ATS note too) |
| `banner` | Full-width designed header band, then 1 or 2 columns below | Header only on page 1 |
| `timeline` | Single column; experience/education drawn on a vertical spine with date nodes | Good; spine breaks cleanly with `break-inside: avoid` per node |

All engines: `break-inside: avoid` on items and section headings; never on whole sections.

## The 12 templates

Build order: **wave 1** (Phase 3) = Meridian, Atlas, Slate, Circuit, Sprout, Metro (engines: single + sidebar). **Wave 2** (Phase 7, or earlier if ahead of schedule) = Summit, Pulse, Chronicle, Duotone, Forge, Canvas (adds banner + timeline engines).

| # | Name | Style | Engine | Header | Fonts (heading / body) | Skills | ATS | Best for |
|---|---|---|---|---|---|---|---|---|
| 1 | **Meridian** | Clean professional | single | classic (name left, contact right) | Source Serif 4 / Inter | inline | 5 | everything; the safe default |
| 2 | **Atlas** | ATS-safe classic | single | classic, zero decoration | Inter / Inter | inline | 5 | online applications, conservative fields |
| 3 | **Slate** | Modern minimal | single | split (name huge, contact in a quiet row) | Space Grotesk / Inter | tags | 4 | tech, business, modern companies |
| 4 | **Circuit** | Tech-focused | sidebar | split | IBM Plex Sans / IBM Plex Sans, mono accents (dates, links in IBM Plex Mono) | rail-list | 3 | software, cybersecurity, IT |
| 5 | **Sprout** | Student / entry-level | single | centered | Nunito Sans / Inter | grouped-columns | 5 | students, first jobs; education renders above experience |
| 6 | **Metro** | Compact one-page | single | classic, tight | Inter (tight scale) / Inter | grouped-columns | 4 | experienced people who must fit one page |
| 7 | **Summit** | Executive | single | centered, small-caps name, hairline rules | Fraunces / Libre Franklin | inline | 4 | management, senior business |
| 8 | **Pulse** | Healthcare / nursing | single | credential (name + "RN, BSN" credentials on the name line; licenses strip under header) | Source Serif 4 / Source Sans 3 | grouped-columns | 4 | nursing, healthcare, clinical; certifications render high |
| 9 | **Chronicle** | Timeline | timeline | classic | Newsreader / Inter | tags | 3 | career-changers, steady progressions, networking |
| 10 | **Duotone** | Two-column premium | sidebar (tinted rail) | banner-lite (name spans both columns) | Libre Franklin / Inter | rail-list | 3 | business, customer service, print/networking |
| 11 | **Forge** | Trades & skilled labor | single | classic, heavy weight | Archivo / Inter | grouped-columns | 4 | trades, technicians; certifications + skills render above experience |
| 12 | **Canvas** | Creative portfolio | banner | banner (accent block, oversized name) | Fraunces / Inter | tags | 2 | design, media, creative portfolios, print |

Each definition file must fill in every `TemplateDefinition` field, including 2–4 concrete `atsNotes` and honest `bestUse`. Taglines are part of the personality — write them like a design studio would ("Atlas: nothing between your experience and the reader").

### Fonts to install

`@fontsource-variable/`: inter, source-serif-4, space-grotesk, nunito-sans, fraunces, libre-franklin, newsreader, archivo, source-sans-3; `@fontsource/ibm-plex-sans`, `@fontsource/ibm-plex-mono`. Load them all in `main.tsx` (they're subset per weight-axis; total is acceptable for a local app). `FontPairing.fontsourcePackages` documents which template needs what.

### Accent palettes (`data/accentPalettes.ts`)

10 curated accents, each `{ id, name, accent, accentSoft }` with AA contrast on white for text-sized use: Ink `#1a1a1a`, Navy `#1e3a5f`, Forest `#1e4d3b`, Burgundy `#6d1f2c`, Teal `#0f5e5e`, Slate Blue `#3d5a80`, Rust `#a44a3f`, Plum `#5b3758`, Olive `#556b2f`, Charcoal `#36454f`. `accentSoft` = same hue at ~92% lightness for tinted blocks/rails. Templates declare a `defaultAccentId`; the user can override in the Design tab.

## Creative variation logic

A resume's final look = **template × creative level × accent × font pairing × density × section order**. That's what makes output feel generated-for-you rather than template-shaped. Mechanics:

- **Creative level** selects the template's `CreativeTokens`: conservative strips accent to near-zero and shrinks the header; bold enlarges the name, enables accent blocks/glyphs, thickens dividers. Every template must implement all three levels — "Atlas bold" is still quiet, "Canvas conservative" is still designed; the levels move each template within its own personality range, not toward a common middle.
- **Density** multiplies the spacing scale (×0.85 / ×1 / ×1.15) and at `compact` reduces body size 9.5pt→9pt equivalents.
- **Detail level per section** (`SectionConfig.detailLevel`): `brief` renders max 3 bullets per job and collapses jobs older than ~8 years to single lines ("Earlier experience" group); `full` renders everything.
- **Job type nudges defaults**, never forces: the wizard pre-orders sections per job type (e.g. nursing → certifications right after summary; student → education first; software → projects high) by shipping a `DEFAULT_SECTION_ORDERS: Record<JobType, SectionKind[]>` map that seeds `Resume.sections`. The user can drag anything afterward.

Hard rules that keep "creative" ≠ "messy": body text never below 9pt equivalent; ink on paper always ≥ 7:1 contrast for body text; accent never used for body copy; one accent per resume; no photos, no skill-percentage bars (they're noise and an ATS/credibility liability), no more than 2 font families.

## ATS rating system

Score each template 1–5 by construction, not vibes:

| Score | Criteria |
|---|---|
| 5 | Single column, standard section titles, no tables/columns, text order = read order |
| 4 | Single column with light decoration (accent rules, small-caps) or column use limited to skills lists |
| 3 | Two-column body or timeline markup — parses on modern ATS, may scramble order on older ones |
| 2 | Heavy layout design (banner blocks, mixed column flows) — treat as human-eyes/print resume |

Surfacing (Phase 3 + 4):
- **Gallery**: `AtsBadge` on every card (score + one-line meaning), `bestUse` chips, expandable `atsNotes`.
- **Wizard**: if the user's job type is one where online applications dominate (healthcare, nursing, business, customer-service, entry-level) and they pick a ≤3 template, show a gentle inline note — never block.
- **Builder Design tab**: persistent small ATS indicator for the current template.
- **One-click safety net**: "Create ATS version" action on any resume — duplicates it, switches the copy to Atlas, names it "<name> (ATS)". This is the "creative version + safe version" pair from the product spec, and it's cheap because design lives entirely in `DesignConfig`.
- The quality checker (INTELLIGENCE.md) adds content-level ATS findings (missing standard titles, contact info in header graphics, etc.).

## Template gallery

Cards show a **live thumbnail**: render the actual template with the user's real data (or sample data if profile is empty) into a scaled-down (`transform: scale(0.24)`) non-interactive PagedPreview — no static screenshot images to maintain, and users see *their* resume in each style, which is the premium moment of the whole app. Filter bar: job type, ATS score, page-fit, creative energy. Hovering a card in the Builder's Design tab applies the template to the live preview as a transient try-on (revert on mouse-out, commit on click).

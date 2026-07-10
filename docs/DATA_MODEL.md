# Data Model

Copy these types into `src/types/` (split across `resume.ts`, `template.ts`, `analysis.ts`, `settings.ts`). They are the single source of truth — every feature reads and writes these shapes. Fields marked optional are genuinely optional in the UI.

```ts
// ---------- Shared ----------
type Id = string;                    // crypto.randomUUID()
type YearMonth = string;             // "2024-06" — sorts lexicographically (D-08)

// ---------- Profile (master data, entered once) ----------
interface Profile {
  contact: ContactInfo;
  targetRole: string;                // e.g. "Registered Nurse"
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  awards: AwardItem[];
  volunteer: VolunteerItem[];
  referencesStatement: string;       // e.g. "Available upon request" or ""
  customSections: CustomSection[];
  updatedAt: number;                 // epoch ms — powers the "profile is newer" chip
}

interface ContactInfo {
  fullName: string;
  jobTitle: string;                  // headline title shown under the name
  phone: string;
  email: string;
  location: string;                  // "Columbus, OH" — never full street address
  links: ContactLink[];
}

interface ContactLink {
  id: Id;
  kind: 'linkedin' | 'portfolio' | 'github' | 'other';
  label: string;                     // display text, e.g. "linkedin.com/in/gabe"
  url: string;
}

interface ExperienceItem {
  id: Id;
  company: string;
  title: string;
  location: string;
  startDate: YearMonth;
  endDate: YearMonth | null;         // null when current
  current: boolean;
  bullets: Bullet[];
  skillsUsed: string[];              // free-text tags; feed the tailor's matching
  notes: string;                     // private scratchpad, never rendered
}

interface Bullet {
  id: Id;
  text: string;
}

interface EducationItem {
  id: Id;
  school: string;
  degree: string;                    // "BSN, Nursing" / "High School Diploma"
  location: string;
  startDate: YearMonth | null;
  endDate: YearMonth | null;         // null = in progress
  gpa: string;                       // "" to hide
  highlights: Bullet[];              // honors, coursework, activities
}

interface CertificationItem {
  id: Id;
  name: string;                      // "Basic Life Support (BLS)"
  issuer: string;                    // "American Heart Association"
  issueDate: YearMonth | null;
  expiryDate: YearMonth | null;
  credentialId: string;
}

interface SkillGroup {
  id: Id;
  label: string;                     // "Clinical Skills", "Languages", "Tools"
  skills: string[];
}

interface ProjectItem {
  id: Id;
  name: string;
  role: string;
  url: string;
  startDate: YearMonth | null;
  endDate: YearMonth | null;
  bullets: Bullet[];
  technologies: string[];
}

interface AwardItem {
  id: Id;
  title: string;
  issuer: string;
  date: YearMonth | null;
  description: string;
}

interface VolunteerItem {
  id: Id;
  organization: string;
  role: string;
  startDate: YearMonth | null;
  endDate: YearMonth | null;
  bullets: Bullet[];
}

interface CustomSection {
  id: Id;
  title: string;
  items: CustomSectionItem[];
}
interface CustomSectionItem {
  id: Id;
  heading: string;                   // optional bold lead-in ("" to skip)
  body: string;                      // paragraph OR
  bullets: Bullet[];                 // bullet list (render body first if both)
}

// ---------- Resume (a saved version — snapshot of profile, D-05) ----------
type SectionKind =
  | 'summary' | 'experience' | 'education' | 'certifications' | 'skills'
  | 'projects' | 'awards' | 'volunteer' | 'references'
  | `custom:${Id}`;                  // custom sections keyed by their id

interface Resume {
  id: Id;
  name: string;                      // "Nursing — Riverside Hospital"
  createdAt: number;
  updatedAt: number;
  jobType: JobType;
  content: Profile;                  // deep-copied snapshot; edits stay local to this resume
  sections: SectionConfig[];         // order + visibility (one entry per SectionKind present)
  design: DesignConfig;
  tailoring: TailoringData | null;
  dismissedFindings: string[];       // quality-checker rule ids the user dismissed
}

interface SectionConfig {
  kind: SectionKind;
  visible: boolean;
  detailLevel: 'brief' | 'standard' | 'full';  // brief: fewer bullets/older jobs collapse
}

type JobType =
  | 'healthcare' | 'nursing' | 'tech' | 'cybersecurity' | 'software'
  | 'business' | 'customer-service' | 'management' | 'trades'
  | 'creative' | 'entry-level' | 'student';

interface DesignConfig {
  templateId: string;
  accentId: string;                  // key into accentPalettes.ts; 'default' = template's own
  fontPairingId: string | null;      // null = template default
  creativeLevel: 'conservative' | 'balanced' | 'bold';
  density: 'compact' | 'normal' | 'roomy';
  dateFormat: 'MMM YYYY' | 'MM/YYYY' | 'YYYY';
  pageLimit: 1 | 2 | null;           // null = no limit; drives overflow warnings
}

// ---------- Tailoring ----------
interface TailoringData {
  jobDescription: string;
  jobTitle: string;
  company: string;
  analyzedAt: number;
  keywordReport: KeywordReport | null;   // recomputed on demand; cached here
}

interface KeywordReport {
  matched: KeywordHit[];             // in JD and in resume
  missing: KeywordHit[];             // in JD, not in resume
  extras: string[];                  // resume skills the JD never mentions (info only)
}
interface KeywordHit {
  keyword: string;
  category: string;                  // from keywordTaxonomy: 'clinical', 'tooling', 'soft', ...
  jdCount: number;
  foundIn: SectionKind[];            // where it appears in the resume ([] if missing)
}

// ---------- Templates (see TEMPLATES.md for semantics) ----------
type LayoutEngine = 'single' | 'sidebar' | 'banner' | 'timeline';

interface TemplateDefinition {
  id: string;                        // 'meridian'
  name: string;                      // 'Meridian'
  tagline: string;                   // "Quiet confidence for any industry"
  engine: LayoutEngine;
  fontPairing: FontPairing;
  altFontPairings: string[];         // fontPairingIds the user may swap to
  defaultAccentId: string;
  atsScore: 1 | 2 | 3 | 4 | 5;       // 5 = fully machine-readable
  atsNotes: string[];                // concrete risks, shown in gallery ("Two-column body...")
  bestFor: JobType[];
  bestUse: ('online-application' | 'networking' | 'print' | 'portfolio')[];
  defaultSectionOrder: SectionKind[];
  headerStyle: 'classic' | 'centered' | 'banner' | 'split' | 'credential';
  skillStyle: 'inline' | 'tags' | 'grouped-columns' | 'rail-list';
  creativeSupport: Record<'conservative' | 'balanced' | 'bold', CreativeTokens>;
  spacing: SpacingScale;             // base scale; density multiplies it
}

interface FontPairing {
  id: string;
  heading: string;                   // CSS font-family value
  body: string;
  headingWeight: number;
  fontsourcePackages: string[];      // what to npm install
}

interface CreativeTokens {           // what "creative level" changes, per template
  accentUsage: 'none' | 'lines' | 'headings' | 'blocks';
  divider: 'none' | 'hairline' | 'thick' | 'accent-bar';
  headerScale: number;               // name size multiplier, e.g. 1.0 / 1.15 / 1.35
  showAccentGlyphs: boolean;         // small decorative marks next to section titles
}

interface SpacingScale {
  pagePaddingIn: number;             // inches
  sectionGap: number;                // px at 96dpi
  itemGap: number;
  lineHeight: number;
}

// ---------- Settings ----------
interface AppSettings {
  paperSize: 'letter' | 'a4';
  defaultDateFormat: DesignConfig['dateFormat'];
  defaultTemplateId: string;
  lastOpenedResumeId: Id | null;
}
```

## Rules that keep this model healthy

- **Never store derived data** except `TailoringData.keywordReport` (an explicit cache with `analyzedAt`). Page counts, completeness scores, quality findings are always computed.
- **`Resume.content` is a full `Profile`** — the snapshot decision (D-05). `syncSectionFromProfile` replaces one section's array wholesale from the master profile.
- **`SectionConfig[]` must always contain every section that exists in `content`** (including one per custom section). Write a normalizer `reconcileSections(resume)` that runs on load and after sync — it appends configs for new sections (visible if non-empty) and drops configs for deleted custom sections. Unit-test it.
- **Empty sections auto-hide in render** even when `visible: true`; the render model builder filters them. `visible: false` is the user's explicit hide.
- The **render model** (`ResumeRenderModel`) built by the Builder for templates: ordered visible non-empty sections, dates pre-formatted per `dateFormat`, theme resolved (accent hex, font families, spacing after density multiplier). Templates never see raw `Resume`.

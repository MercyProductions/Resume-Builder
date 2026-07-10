// ---------- Shared ----------
export type Id = string // crypto.randomUUID()
export type YearMonth = string // "2024-06" — sorts lexicographically (see docs/DECISIONS.md D-08)

// ---------- Profile (master data, entered once) ----------
export interface Profile {
  contact: ContactInfo
  targetRole: string // e.g. "Registered Nurse"
  summary: string
  experience: ExperienceItem[]
  education: EducationItem[]
  certifications: CertificationItem[]
  skills: SkillGroup[]
  projects: ProjectItem[]
  awards: AwardItem[]
  volunteer: VolunteerItem[]
  referencesStatement: string // e.g. "Available upon request" or ""
  customSections: CustomSection[]
  updatedAt: number // epoch ms — powers the "profile is newer" chip
}

export interface ContactInfo {
  fullName: string
  jobTitle: string // headline title shown under the name
  phone: string
  email: string
  location: string // "Columbus, OH" — never full street address
  links: ContactLink[]
}

export interface ContactLink {
  id: Id
  kind: 'linkedin' | 'portfolio' | 'github' | 'other'
  label: string // display text, e.g. "linkedin.com/in/gabe"
  url: string
}

export interface ExperienceItem {
  id: Id
  company: string
  title: string
  location: string
  startDate: YearMonth
  endDate: YearMonth | null // null when current
  current: boolean
  bullets: Bullet[]
  skillsUsed: string[] // free-text tags; feed the tailor's matching
  notes: string // private scratchpad, never rendered
}

export interface Bullet {
  id: Id
  text: string
}

export interface EducationItem {
  id: Id
  school: string
  degree: string // "BSN, Nursing" / "High School Diploma"
  location: string
  startDate: YearMonth | null
  endDate: YearMonth | null // null = in progress
  gpa: string // "" to hide
  highlights: Bullet[] // honors, coursework, activities
}

export interface CertificationItem {
  id: Id
  name: string // "Basic Life Support (BLS)"
  issuer: string // "American Heart Association"
  issueDate: YearMonth | null
  expiryDate: YearMonth | null
  credentialId: string
}

export interface SkillGroup {
  id: Id
  label: string // "Clinical Skills", "Languages", "Tools"
  skills: string[]
}

export interface ProjectItem {
  id: Id
  name: string
  role: string
  url: string
  startDate: YearMonth | null
  endDate: YearMonth | null
  bullets: Bullet[]
  technologies: string[]
}

export interface AwardItem {
  id: Id
  title: string
  issuer: string
  date: YearMonth | null
  description: string
}

export interface VolunteerItem {
  id: Id
  organization: string
  role: string
  startDate: YearMonth | null
  endDate: YearMonth | null
  bullets: Bullet[]
}

export interface CustomSection {
  id: Id
  title: string
  items: CustomSectionItem[]
}

export interface CustomSectionItem {
  id: Id
  heading: string // optional bold lead-in ("" to skip)
  body: string // paragraph OR
  bullets: Bullet[] // bullet list (render body first if both)
}

// ---------- Resume (a saved version — snapshot of profile, see docs/DECISIONS.md D-05) ----------
export type SectionKind =
  | 'summary'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'skills'
  | 'projects'
  | 'awards'
  | 'volunteer'
  | 'references'
  | `custom:${Id}` // custom sections keyed by their id

export interface Resume {
  id: Id
  name: string // "Nursing — Riverside Hospital"
  createdAt: number
  updatedAt: number
  jobType: JobType
  content: Profile // deep-copied snapshot; edits stay local to this resume
  sections: SectionConfig[] // order + visibility (one entry per SectionKind present)
  design: DesignConfig
  tailoring: TailoringData | null
  dismissedFindings: string[] // quality-checker rule ids the user dismissed
}

export interface SectionConfig {
  kind: SectionKind
  visible: boolean
  detailLevel: 'brief' | 'standard' | 'full' // brief: fewer bullets/older jobs collapse
}

export type JobType =
  | 'healthcare'
  | 'nursing'
  | 'tech'
  | 'cybersecurity'
  | 'software'
  | 'business'
  | 'customer-service'
  | 'management'
  | 'trades'
  | 'creative'
  | 'entry-level'
  | 'student'

export interface DesignConfig {
  templateId: string
  accentId: string // key into accentPalettes.ts; 'default' = template's own
  fontPairingId: string | null // null = template default
  creativeLevel: 'conservative' | 'balanced' | 'bold'
  density: 'compact' | 'normal' | 'roomy'
  dateFormat: 'MMM YYYY' | 'MM/YYYY' | 'YYYY'
  pageLimit: 1 | 2 | null // null = no limit; drives overflow warnings
}

// ---------- Tailoring ----------
export interface TailoringData {
  jobDescription: string
  jobTitle: string
  company: string
  analyzedAt: number
  keywordReport: KeywordReport | null // recomputed on demand; cached here
}

export interface KeywordReport {
  matched: KeywordHit[] // in JD and in resume
  missing: KeywordHit[] // in JD, not in resume
  extras: string[] // resume skills the JD never mentions (info only)
}

export interface KeywordHit {
  keyword: string
  category: string // from keywordTaxonomy: 'clinical', 'tooling', 'soft', ...
  jdCount: number
  foundIn: SectionKind[] // where it appears in the resume ([] if missing)
}

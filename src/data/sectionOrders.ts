import type { JobType, SectionKind } from '@/types'

/**
 * Default section order per target job type (docs/TEMPLATES.md § Creative variation logic).
 * A nudge, not a constraint — seeds Resume.sections when a resume is created; the user can
 * still drag anything afterward. Custom sections aren't included since none exist by default.
 */
export const DEFAULT_SECTION_ORDERS: Record<JobType, SectionKind[]> = {
  healthcare: ['summary', 'certifications', 'experience', 'skills', 'education', 'projects', 'awards', 'volunteer', 'references'],
  nursing: ['summary', 'certifications', 'experience', 'skills', 'education', 'awards', 'volunteer', 'projects', 'references'],
  tech: ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'awards', 'volunteer', 'references'],
  cybersecurity: ['summary', 'certifications', 'skills', 'experience', 'projects', 'education', 'awards', 'volunteer', 'references'],
  software: ['summary', 'skills', 'experience', 'projects', 'education', 'certifications', 'awards', 'volunteer', 'references'],
  business: ['summary', 'experience', 'skills', 'education', 'certifications', 'awards', 'projects', 'volunteer', 'references'],
  'customer-service': ['summary', 'experience', 'skills', 'certifications', 'education', 'awards', 'volunteer', 'projects', 'references'],
  management: ['summary', 'experience', 'awards', 'skills', 'education', 'certifications', 'projects', 'volunteer', 'references'],
  trades: ['summary', 'certifications', 'skills', 'experience', 'education', 'awards', 'projects', 'volunteer', 'references'],
  creative: ['summary', 'projects', 'experience', 'skills', 'education', 'awards', 'certifications', 'volunteer', 'references'],
  'entry-level': ['summary', 'education', 'skills', 'experience', 'projects', 'certifications', 'awards', 'volunteer', 'references'],
  student: ['summary', 'education', 'skills', 'projects', 'experience', 'certifications', 'awards', 'volunteer', 'references'],
}

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  healthcare: 'Healthcare',
  nursing: 'Nursing',
  tech: 'Tech',
  cybersecurity: 'Cybersecurity',
  software: 'Software Development',
  business: 'Business',
  'customer-service': 'Customer Service',
  management: 'Management',
  trades: 'Trades',
  creative: 'Creative',
  'entry-level': 'Entry-Level',
  student: 'Student',
}

import type { Profile, SectionKind } from '@/types'

const STANDARD_TITLES: Record<string, string> = {
  summary: 'Summary',
  experience: 'Experience',
  education: 'Education',
  certifications: 'Certifications',
  skills: 'Skills',
  projects: 'Projects',
  awards: 'Awards',
  volunteer: 'Volunteer Experience',
  references: 'References',
}

export function sectionTitle(kind: SectionKind, content: Profile): string {
  if (kind.startsWith('custom:')) {
    const id = kind.slice('custom:'.length)
    return content.customSections.find((s) => s.id === id)?.title || 'Additional Information'
  }
  return STANDARD_TITLES[kind] ?? kind
}

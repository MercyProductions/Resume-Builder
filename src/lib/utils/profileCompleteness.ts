import type { Profile } from '@/types'

export type ProfileSectionKey =
  | 'contact'
  | 'summary'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'skills'
  | 'projects'
  | 'awards'
  | 'volunteer'
  | 'custom'

export const PROFILE_SECTIONS: { key: ProfileSectionKey; label: string }[] = [
  { key: 'contact', label: 'Contact' },
  { key: 'summary', label: 'Summary' },
  { key: 'experience', label: 'Experience' },
  { key: 'education', label: 'Education' },
  { key: 'certifications', label: 'Certifications' },
  { key: 'skills', label: 'Skills' },
  { key: 'projects', label: 'Projects' },
  { key: 'awards', label: 'Awards' },
  { key: 'volunteer', label: 'Volunteer' },
  { key: 'custom', label: 'Custom Sections' },
]

export function isProfileSectionComplete(profile: Profile, key: ProfileSectionKey): boolean {
  switch (key) {
    case 'contact':
      return (
        profile.contact.fullName.trim() !== '' &&
        profile.contact.email.trim() !== '' &&
        profile.contact.phone.trim() !== ''
      )
    case 'summary':
      return profile.summary.trim() !== ''
    case 'experience':
      return profile.experience.length > 0
    case 'education':
      return profile.education.length > 0
    case 'certifications':
      return profile.certifications.length > 0
    case 'skills':
      return profile.skills.length > 0
    case 'projects':
      return profile.projects.length > 0
    case 'awards':
      return profile.awards.length > 0
    case 'volunteer':
      return profile.volunteer.length > 0
    case 'custom':
      return profile.customSections.length > 0
  }
}

export function computeProfileCompleteness(profile: Profile): number {
  const complete = PROFILE_SECTIONS.filter((s) => isProfileSectionComplete(profile, s.key)).length
  return Math.round((complete / PROFILE_SECTIONS.length) * 100)
}

/** True for a freshly-scaffolded profile the user hasn't started filling in yet. */
export function isProfileEmpty(profile: Profile): boolean {
  return (
    profile.contact.fullName.trim() === '' &&
    profile.experience.length === 0 &&
    profile.education.length === 0
  )
}

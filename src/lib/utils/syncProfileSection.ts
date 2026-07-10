import type { Profile, SectionKind } from '@/types'

/** Copies one section's content from the live profile into a resume snapshot (docs/DECISIONS.md D-05). */
export function syncProfileSection(content: Profile, profile: Profile, kind: SectionKind): Profile {
  switch (kind) {
    case 'summary':
      return { ...content, summary: profile.summary }
    case 'experience':
      return { ...content, experience: structuredClone(profile.experience) }
    case 'education':
      return { ...content, education: structuredClone(profile.education) }
    case 'certifications':
      return { ...content, certifications: structuredClone(profile.certifications) }
    case 'skills':
      return { ...content, skills: structuredClone(profile.skills) }
    case 'projects':
      return { ...content, projects: structuredClone(profile.projects) }
    case 'awards':
      return { ...content, awards: structuredClone(profile.awards) }
    case 'volunteer':
      return { ...content, volunteer: structuredClone(profile.volunteer) }
    case 'references':
      return { ...content, referencesStatement: profile.referencesStatement }
    default: {
      if (kind.startsWith('custom:')) {
        const id = kind.slice('custom:'.length)
        const source = profile.customSections.find((s) => s.id === id)
        if (!source) return content
        return {
          ...content,
          customSections: content.customSections.map((s) =>
            s.id === id ? structuredClone(source) : s,
          ),
        }
      }
      return content
    }
  }
}

/** Copies contact info + target role — the parts of a profile that aren't a toggleable SectionKind. */
export function syncProfileContact(content: Profile, profile: Profile): Profile {
  return {
    ...content,
    contact: structuredClone(profile.contact),
    targetRole: profile.targetRole,
  }
}

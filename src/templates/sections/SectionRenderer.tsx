import type { SectionKind } from '@/types'
import type { RenderModel } from '../renderModel'
import { sectionTitle } from './sectionTitles'
import { SummarySection } from './SummarySection'
import { ExperienceSection } from './ExperienceSection'
import { EducationSection } from './EducationSection'
import { CertificationsSection } from './CertificationsSection'
import { SkillsSection } from './SkillsSection'
import { ProjectsSection } from './ProjectsSection'
import { AwardsSection } from './AwardsSection'
import { VolunteerSection } from './VolunteerSection'
import { ReferencesSection } from './ReferencesSection'
import { CustomSectionBlock } from './CustomSectionBlock'

export function SectionRenderer({ kind, model }: { kind: SectionKind; model: RenderModel }) {
  const { content, dateFormat, template } = model
  const title = sectionTitle(kind, content)

  switch (kind) {
    case 'summary':
      return <SummarySection title={title} summary={content.summary} />
    case 'experience':
      return <ExperienceSection title={title} items={content.experience} dateFormat={dateFormat} />
    case 'education':
      return <EducationSection title={title} items={content.education} dateFormat={dateFormat} />
    case 'certifications':
      return (
        <CertificationsSection title={title} items={content.certifications} dateFormat={dateFormat} />
      )
    case 'skills':
      return <SkillsSection title={title} groups={content.skills} skillStyle={template.skillStyle} />
    case 'projects':
      return <ProjectsSection title={title} items={content.projects} dateFormat={dateFormat} />
    case 'awards':
      return <AwardsSection title={title} items={content.awards} dateFormat={dateFormat} />
    case 'volunteer':
      return <VolunteerSection title={title} items={content.volunteer} dateFormat={dateFormat} />
    case 'references':
      return <ReferencesSection title={title} statement={content.referencesStatement} />
    default: {
      if (kind.startsWith('custom:')) {
        const id = kind.slice('custom:'.length)
        const section = content.customSections.find((s) => s.id === id)
        if (!section) return null
        return <CustomSectionBlock title={title} items={section.items} />
      }
      return null
    }
  }
}

import type { JobType, Profile, SectionKind } from '@/types'
import { SummaryEditor } from '@/components/editor/SummaryEditor'
import { ExperienceEditor } from '@/components/editor/ExperienceEditor'
import { EducationEditor } from '@/components/editor/EducationEditor'
import { CertificationsEditor } from '@/components/editor/CertificationsEditor'
import { SkillsEditor } from '@/components/editor/SkillsEditor'
import { ProjectsEditor } from '@/components/editor/ProjectsEditor'
import { AwardsEditor } from '@/components/editor/AwardsEditor'
import { VolunteerEditor } from '@/components/editor/VolunteerEditor'
import { CustomSectionsEditor } from '@/components/editor/CustomSectionsEditor'
import { Field } from '@/components/ui/Field'
import { Textarea } from '@/components/ui/Textarea'

interface BuilderSectionEditorProps {
  kind: SectionKind
  content: Profile
  jobType?: JobType
  onChange: (content: Profile) => void
}

export function BuilderSectionEditor({ kind, content, jobType, onChange }: BuilderSectionEditorProps) {
  function patch(partial: Partial<Profile>) {
    onChange({ ...content, ...partial })
  }

  switch (kind) {
    case 'summary':
      return (
        <SummaryEditor
          targetRole={content.targetRole}
          summary={content.summary}
          referencesStatement={content.referencesStatement}
          onChange={patch}
        />
      )
    case 'experience':
      return (
        <ExperienceEditor
          items={content.experience}
          jobType={jobType}
          onChange={(experience) => patch({ experience })}
        />
      )
    case 'education':
      return <EducationEditor items={content.education} onChange={(education) => patch({ education })} />
    case 'certifications':
      return (
        <CertificationsEditor
          items={content.certifications}
          onChange={(certifications) => patch({ certifications })}
        />
      )
    case 'skills':
      return <SkillsEditor groups={content.skills} onChange={(skills) => patch({ skills })} />
    case 'projects':
      return <ProjectsEditor items={content.projects} onChange={(projects) => patch({ projects })} />
    case 'awards':
      return <AwardsEditor items={content.awards} onChange={(awards) => patch({ awards })} />
    case 'volunteer':
      return <VolunteerEditor items={content.volunteer} onChange={(volunteer) => patch({ volunteer })} />
    case 'references':
      return (
        <Field label="References statement">
          <Textarea
            rows={2}
            value={content.referencesStatement}
            onChange={(e) => patch({ referencesStatement: e.target.value })}
          />
        </Field>
      )
    default:
      if (kind.startsWith('custom:')) {
        // Shows the full custom-sections editor rather than scoping to just this one —
        // acceptable for now since most profiles have zero or one custom section.
        return (
          <CustomSectionsEditor
            sections={content.customSections}
            onChange={(customSections) => patch({ customSections })}
          />
        )
      }
      return null
  }
}

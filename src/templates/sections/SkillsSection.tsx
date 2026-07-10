import type { SkillGroup, TemplateDefinition } from '@/types'
import { SectionHeading } from './SectionHeading'

interface SkillsSectionProps {
  title: string
  groups: SkillGroup[]
  skillStyle: TemplateDefinition['skillStyle']
}

export function SkillsSection({ title, groups, skillStyle }: SkillsSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-skills" data-skill-style={skillStyle}>
        {groups.map((group) => (
          <div key={group.id} className="r-skill-group">
            {group.label && <span className="r-skill-group-label">{group.label}: </span>}
            {skillStyle === 'tags' ? (
              <span className="r-skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="r-skill-tag">
                    {skill}
                  </span>
                ))}
              </span>
            ) : skillStyle === 'rail-list' ? (
              <ul className="r-skill-rail-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : (
              <span className="r-skill-inline">{group.skills.join(', ')}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

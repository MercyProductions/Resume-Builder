import type { ProjectItem, DesignConfig } from '@/types'
import { formatDateRange } from '@/lib/utils/dates'
import { SectionHeading } from './SectionHeading'

interface ProjectsSectionProps {
  title: string
  items: ProjectItem[]
  dateFormat: DesignConfig['dateFormat']
}

export function ProjectsSection({ title, items, dateFormat }: ProjectsSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list">
        {items.map((item) => (
          <div key={item.id} className="r-item">
            <div className="r-item-row">
              <div>
                <span className="r-item-title">{item.name}</span>
                {item.role && <span className="r-item-org"> · {item.role}</span>}
              </div>
              {(item.startDate || item.endDate) && (
                <span className="r-item-date">
                  {formatDateRange(item.startDate, item.endDate, false, dateFormat)}
                </span>
              )}
            </div>
            {item.bullets.length > 0 && (
              <ul className="r-bullets">
                {item.bullets.map((b) => (
                  <li key={b.id}>{b.text}</li>
                ))}
              </ul>
            )}
            {item.technologies.length > 0 && (
              <p className="r-item-location">{item.technologies.join(', ')}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

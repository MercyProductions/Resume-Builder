import type { ExperienceItem, DesignConfig } from '@/types'
import { formatDateRange } from '@/lib/utils/dates'
import { SectionHeading } from './SectionHeading'

interface ExperienceSectionProps {
  title: string
  items: ExperienceItem[]
  dateFormat: DesignConfig['dateFormat']
}

export function ExperienceSection({ title, items, dateFormat }: ExperienceSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list">
        {items.map((item) => (
          <div key={item.id} className="r-item">
            <div className="r-item-row">
              <div>
                <span className="r-item-title">{item.title}</span>
                {item.company && <span className="r-item-org"> · {item.company}</span>}
              </div>
              <span className="r-item-date">
                {formatDateRange(item.startDate, item.endDate, item.current, dateFormat)}
              </span>
            </div>
            {item.location && <p className="r-item-location">{item.location}</p>}
            {item.bullets.length > 0 && (
              <ul className="r-bullets">
                {item.bullets.map((b) => (
                  <li key={b.id}>{b.text}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

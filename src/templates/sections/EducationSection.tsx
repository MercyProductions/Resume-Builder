import type { EducationItem, DesignConfig } from '@/types'
import { formatDateRange } from '@/lib/utils/dates'
import { SectionHeading } from './SectionHeading'

interface EducationSectionProps {
  title: string
  items: EducationItem[]
  dateFormat: DesignConfig['dateFormat']
}

export function EducationSection({ title, items, dateFormat }: EducationSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list">
        {items.map((item) => (
          <div key={item.id} className="r-item">
            <div className="r-item-row">
              <div>
                <span className="r-item-title">{item.degree}</span>
                {item.school && <span className="r-item-org"> · {item.school}</span>}
              </div>
              <span className="r-item-date">
                {formatDateRange(item.startDate, item.endDate, false, dateFormat)}
              </span>
            </div>
            {(item.location || item.gpa) && (
              <p className="r-item-location">
                {item.location}
                {item.location && item.gpa && ' · '}
                {item.gpa && `GPA: ${item.gpa}`}
              </p>
            )}
            {item.highlights.length > 0 && (
              <ul className="r-bullets">
                {item.highlights.map((h) => (
                  <li key={h.id}>{h.text}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

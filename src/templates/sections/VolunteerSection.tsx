import type { VolunteerItem, DesignConfig } from '@/types'
import { formatDateRange } from '@/lib/utils/dates'
import { SectionHeading } from './SectionHeading'

interface VolunteerSectionProps {
  title: string
  items: VolunteerItem[]
  dateFormat: DesignConfig['dateFormat']
}

export function VolunteerSection({ title, items, dateFormat }: VolunteerSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list">
        {items.map((item) => (
          <div key={item.id} className="r-item">
            <div className="r-item-row">
              <div>
                <span className="r-item-title">{item.role}</span>
                {item.organization && <span className="r-item-org"> · {item.organization}</span>}
              </div>
              <span className="r-item-date">
                {formatDateRange(item.startDate, item.endDate, false, dateFormat)}
              </span>
            </div>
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

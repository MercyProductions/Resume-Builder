import type { AwardItem, DesignConfig } from '@/types'
import { formatYearMonth } from '@/lib/utils/dates'
import { SectionHeading } from './SectionHeading'

interface AwardsSectionProps {
  title: string
  items: AwardItem[]
  dateFormat: DesignConfig['dateFormat']
}

export function AwardsSection({ title, items, dateFormat }: AwardsSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list">
        {items.map((item) => (
          <div key={item.id} className="r-item">
            <div className="r-item-row">
              <div>
                <span className="r-item-title">{item.title}</span>
                {item.issuer && <span className="r-item-org"> · {item.issuer}</span>}
              </div>
              {item.date && (
                <span className="r-item-date">{formatYearMonth(item.date, dateFormat)}</span>
              )}
            </div>
            {item.description && <p className="r-item-location">{item.description}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

import type { CertificationItem, DesignConfig } from '@/types'
import { formatYearMonth } from '@/lib/utils/dates'
import { SectionHeading } from './SectionHeading'

interface CertificationsSectionProps {
  title: string
  items: CertificationItem[]
  dateFormat: DesignConfig['dateFormat']
}

export function CertificationsSection({ title, items, dateFormat }: CertificationsSectionProps) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list r-item-list-tight">
        {items.map((item) => (
          <div key={item.id} className="r-item-row">
            <div>
              <span className="r-item-title">{item.name}</span>
              {item.issuer && <span className="r-item-org"> · {item.issuer}</span>}
            </div>
            {item.issueDate && (
              <span className="r-item-date">{formatYearMonth(item.issueDate, dateFormat)}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

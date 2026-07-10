import type { CustomSectionItem } from '@/types'
import { SectionHeading } from './SectionHeading'

export function CustomSectionBlock({
  title,
  items,
}: {
  title: string
  items: CustomSectionItem[]
}) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <div className="r-item-list">
        {items.map((item) => (
          <div key={item.id} className="r-item">
            {item.heading && <p className="r-item-title">{item.heading}</p>}
            {item.body && <p className="r-summary-text">{item.body}</p>}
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

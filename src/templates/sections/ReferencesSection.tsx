import { SectionHeading } from './SectionHeading'

export function ReferencesSection({ title, statement }: { title: string; statement: string }) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <p className="r-summary-text">{statement}</p>
    </section>
  )
}

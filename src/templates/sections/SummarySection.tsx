import { SectionHeading } from './SectionHeading'

export function SummarySection({ title, summary }: { title: string; summary: string }) {
  return (
    <section className="r-section">
      <SectionHeading title={title} />
      <p className="r-summary-text">{summary}</p>
    </section>
  )
}

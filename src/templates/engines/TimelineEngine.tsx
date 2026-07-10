import type { RenderModel } from '../renderModel'
import { HeaderBlock } from '../sections/HeaderBlock'
import { SectionRenderer } from '../sections/SectionRenderer'

export function TimelineEngine({ model }: { model: RenderModel }) {
  return (
    <div className="r-page r-page-timeline">
      <HeaderBlock contact={model.content.contact} headerStyle={model.template.headerStyle} />
      <div className="r-body r-timeline-body">
        {model.orderedSections.map((section) => (
          <SectionRenderer key={section.kind} kind={section.kind} model={model} />
        ))}
      </div>
    </div>
  )
}

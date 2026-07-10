import type { RenderModel } from '../renderModel'
import { HeaderBlock } from '../sections/HeaderBlock'
import { SectionRenderer } from '../sections/SectionRenderer'

export function BannerEngine({ model }: { model: RenderModel }) {
  return (
    <div className="r-page r-page-banner">
      <div className="r-banner">
        <HeaderBlock contact={model.content.contact} headerStyle={model.template.headerStyle} />
      </div>
      <div className="r-body">
        {model.orderedSections.map((section) => (
          <SectionRenderer key={section.kind} kind={section.kind} model={model} />
        ))}
      </div>
    </div>
  )
}

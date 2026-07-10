import type { RenderModel } from '../renderModel'
import { HeaderBlock } from '../sections/HeaderBlock'
import { SectionRenderer } from '../sections/SectionRenderer'

export function SingleColumnEngine({ model }: { model: RenderModel }) {
  return (
    <div className="r-page">
      <HeaderBlock contact={model.content.contact} headerStyle={model.template.headerStyle} />
      <div className="r-body">
        {model.orderedSections.map((s) => (
          <SectionRenderer key={s.kind} kind={s.kind} model={model} />
        ))}
      </div>
    </div>
  )
}

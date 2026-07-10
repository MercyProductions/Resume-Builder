import type { SectionKind } from '@/types'
import type { RenderModel } from '../renderModel'
import { HeaderBlock } from '../sections/HeaderBlock'
import { SectionRenderer } from '../sections/SectionRenderer'

/** Sections that live in the narrow rail rather than the main column (docs/TEMPLATES.md § The four engines). */
const RAIL_KINDS: SectionKind[] = ['skills', 'certifications']

export function SidebarEngine({ model }: { model: RenderModel }) {
  const rail = model.orderedSections.filter((s) => RAIL_KINDS.includes(s.kind))
  const main = model.orderedSections.filter((s) => !RAIL_KINDS.includes(s.kind))

  return (
    <div className="r-page r-page-sidebar">
      <aside className="r-rail">
        <HeaderBlock contact={model.content.contact} headerStyle={model.template.headerStyle} />
        {rail.map((s) => (
          <SectionRenderer key={s.kind} kind={s.kind} model={model} />
        ))}
      </aside>
      <div className="r-body">
        {main.map((s) => (
          <SectionRenderer key={s.kind} kind={s.kind} model={model} />
        ))}
      </div>
    </div>
  )
}

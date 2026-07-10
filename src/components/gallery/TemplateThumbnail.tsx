import { ResumeRoot } from '@/templates/ResumeRoot'
import { buildRenderModel } from '@/templates/renderModel'
import type { Resume, TemplateDefinition } from '@/types'

const PAGE_WIDTH_PX = 816 // 8.5in at 96dpi
const PAGE_HEIGHT_PX = 1056 // 11in at 96dpi

interface TemplateThumbnailProps {
  resume: Resume
  template: TemplateDefinition
  scale?: number
}

export function TemplateThumbnail({ resume, template, scale = 0.26 }: TemplateThumbnailProps) {
  const model = buildRenderModel(resume, template)

  return (
    <div
      className="overflow-hidden rounded-md border border-app-border bg-white shadow-sm"
      style={{ width: PAGE_WIDTH_PX * scale, height: PAGE_HEIGHT_PX * scale }}
    >
      <div
        style={{
          width: PAGE_WIDTH_PX,
          height: PAGE_HEIGHT_PX,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <ResumeRoot model={model} />
      </div>
    </div>
  )
}

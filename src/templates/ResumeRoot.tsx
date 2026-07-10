import type { CSSProperties } from 'react'
import type { PaperSize } from '@/lib/export/pageMetrics'
import type { RenderModel } from './renderModel'
import { SingleColumnEngine } from './engines/SingleColumnEngine'
import { SidebarEngine } from './engines/SidebarEngine'
import { BannerEngine } from './engines/BannerEngine'
import { TimelineEngine } from './engines/TimelineEngine'
import './engines/engine.css'
import './engines/single.css'
import './engines/sidebar.css'
import './engines/banner.css'
import './engines/timeline.css'

const ENGINES: Record<
  RenderModel['template']['engine'],
  (props: { model: RenderModel }) => React.JSX.Element
> = {
  single: SingleColumnEngine,
  sidebar: SidebarEngine,
  banner: BannerEngine,
  timeline: TimelineEngine,
}

export function ResumeRoot({
  model,
  paperSize = 'letter',
}: {
  model: RenderModel
  paperSize?: PaperSize
}) {
  const { theme, template } = model
  const style = {
    '--r-font-heading': theme.fontHeading,
    '--r-font-body': theme.fontBody,
    '--r-heading-weight': theme.headingWeight,
    '--r-accent': theme.accent,
    '--r-accent-soft': theme.accentSoft,
    '--r-ink': '#1a1a1a',
    '--r-ink-muted': '#5b5b5b',
    '--r-page-pad': `${theme.pagePaddingIn}in`,
    '--r-section-gap': `${theme.sectionGap}px`,
    '--r-item-gap': `${theme.itemGap}px`,
    '--r-line-height': theme.lineHeight,
    '--r-name-size': `${theme.nameScale}`,
  } as CSSProperties

  const Engine = ENGINES[template.engine]

  return (
    <div
      className={`resume-root tpl-${template.engine}`}
      data-paper-size={paperSize}
      data-template-id={template.id}
      data-template-name={template.name}
      data-divider={theme.divider}
      data-accent-usage={theme.accentUsage}
      data-accent-glyphs={theme.showAccentGlyphs}
      style={style}
    >
      <Engine model={model} />
    </div>
  )
}

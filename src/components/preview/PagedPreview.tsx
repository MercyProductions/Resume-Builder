import { useEffect, useRef, useState } from 'react'
import type { Resume, TemplateDefinition } from '@/types'
import { ResumeRoot } from '@/templates/ResumeRoot'
import { buildRenderModel } from '@/templates/renderModel'
import { PAGE, computePageCount, type PaperSize } from '@/lib/export/pageMetrics'
import { ZoomControls } from './ZoomControls'
import { PageOverflowBadge } from './PageOverflowBadge'

interface PagedPreviewProps {
  resume: Resume
  template: TemplateDefinition
  paperSize: PaperSize
  onSwitchToCompact: () => void
  onUseBriefDetail: () => void
  onOpenChecker: () => void
  onPageCountChange?: (pageCount: number) => void
}

export function PagedPreview({
  resume,
  template,
  paperSize,
  onSwitchToCompact,
  onUseBriefDetail,
  onOpenChecker,
  onPageCountChange,
}: PagedPreviewProps) {
  const model = buildRenderModel(resume, template)
  const page = PAGE[paperSize]
  const viewportRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [contentHeight, setContentHeight] = useState<number>(page.h)
  const [zoom, setZoom] = useState(0.75)

  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    let timeout: ReturnType<typeof setTimeout>
    const observer = new ResizeObserver((entries) => {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        const height = entries[0]?.contentRect.height
        if (height) setContentHeight(height)
      }, 150)
    })
    observer.observe(el)
    return () => {
      clearTimeout(timeout)
      observer.disconnect()
    }
  }, [model])

  const pageCount = computePageCount(contentHeight, paperSize)
  const overflowing = resume.design.pageLimit !== null && pageCount > resume.design.pageLimit

  useEffect(() => {
    onPageCountChange?.(pageCount)
  }, [onPageCountChange, pageCount])

  function fitWidth() {
    const viewport = viewportRef.current
    if (!viewport) return
    const available = Math.max(320, viewport.clientWidth - 64)
    const nextZoom = Math.max(0.4, Math.min(1.5, available / page.w))
    setZoom(Math.round(nextZoom * 100) / 100)
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-app-border px-4 py-2">
        <ZoomControls zoom={zoom} onZoomChange={setZoom} onFitWidth={fitWidth} />
        <span className="text-xs text-app-ink-muted">
          {pageCount} page{pageCount === 1 ? '' : 's'}
        </span>
      </div>
      {overflowing && (
        <PageOverflowBadge
          pageCount={pageCount}
          pageLimit={resume.design.pageLimit!}
          onSwitchToCompact={onSwitchToCompact}
          onUseBriefDetail={onUseBriefDetail}
          onOpenChecker={onOpenChecker}
        />
      )}
      <div ref={viewportRef} className="flex-1 overflow-auto bg-app-surface-subtle p-8">
        <div
          className="relative mx-auto"
          style={{ width: page.w * zoom, height: contentHeight * zoom }}
        >
          <div
            className="relative shadow-lg"
            style={{ width: page.w, transform: `scale(${zoom})`, transformOrigin: 'top left' }}
          >
            <div ref={contentRef}>
              <ResumeRoot model={model} paperSize={paperSize} />
            </div>
            {Array.from({ length: pageCount - 1 }).map((_, i) => (
              <div
                key={i}
                className="pointer-events-none absolute right-0 left-0 border-t-2 border-dashed border-red-300"
                style={{ top: (i + 1) * page.h }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

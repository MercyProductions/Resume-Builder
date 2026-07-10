import { useEffect } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Printer } from 'lucide-react'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { useSettingsStore } from '@/lib/store/useSettingsStore'
import { getTemplate } from '@/templates/registry'
import { buildRenderModel } from '@/templates/renderModel'
import { ResumeRoot } from '@/templates/ResumeRoot'
import { PAGE } from '@/lib/export/pageMetrics'
import { Button } from '@/components/ui/Button'
import '@/styles/print.css'

export function PrintView() {
  const { resumeId } = useParams<{ resumeId: string }>()
  const [searchParams] = useSearchParams()
  const resume = useResumesStore((s) => s.resumes.find((r) => r.id === resumeId))
  const paperSize = useSettingsStore((s) => s.paperSize)

  useEffect(() => {
    if (searchParams.get('auto') !== '1' || !resume) return
    const printAfterFonts = async () => {
      await document.fonts?.ready
      window.setTimeout(() => window.print(), 100)
    }
    void printAfterFonts()
  }, [resume, searchParams])

  if (!resume) {
    return (
      <div className="p-8 text-sm text-app-ink-muted">
        Resume not found.{' '}
        <Link to="/resumes" className="font-medium text-app-accent">
          Back to saved resumes
        </Link>
      </div>
    )
  }

  const template = getTemplate(resume.design.templateId)
  const model = buildRenderModel(resume, template)
  const page = PAGE[paperSize]
  const pageSizeRule = paperSize === 'a4' ? 'A4' : 'letter'

  return (
    <div className="print-shell" data-paper-size={paperSize}>
      <style>{`@page { size: ${pageSizeRule}; margin: 0; }`}</style>
      <div className="print-toolbar">
        <div>
          <p className="text-sm font-semibold text-app-ink">{resume.name}</p>
          <p className="text-xs text-app-ink-muted">
            Choose Save as PDF, margins None, and Background graphics.
          </p>
        </div>
        <Button type="button" size="sm" onClick={() => window.print()}>
          <Printer size={14} />
          Open print dialog
        </Button>
      </div>
      <main className="print-canvas" style={{ width: page.w }}>
        <ResumeRoot model={model} paperSize={paperSize} />
      </main>
    </div>
  )
}

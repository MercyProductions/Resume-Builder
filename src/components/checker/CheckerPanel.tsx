import type { Finding, Resume, SectionKind } from '@/types'
import type { PaperSize } from '@/lib/export/pageMetrics'
import { runChecker, scoreFindings } from '@/lib/analysis/qualityRules'
import { ScoreDial } from './ScoreDial'
import { FindingCard } from './FindingCard'

interface CheckerPanelProps {
  resume: Resume
  pageCount: number
  paperSize: PaperSize
  onApplyFix: (partial: Partial<Resume>) => void
  onDismiss: (ruleId: string) => void
  onGoTo: (section: SectionKind) => void
}

const GROUPS: Array<{ severity: Finding['severity']; label: string }> = [
  { severity: 'error', label: 'Errors' },
  { severity: 'warning', label: 'Warnings' },
  { severity: 'tip', label: 'Tips' },
]

export function CheckerPanel({
  resume,
  pageCount,
  paperSize,
  onApplyFix,
  onDismiss,
  onGoTo,
}: CheckerPanelProps) {
  const findings = runChecker(resume, { pageCount, paperSize })
  const score = scoreFindings(findings)

  return (
    <div className="space-y-4">
      <ScoreDial score={score} findings={findings} />
      {findings.length === 0 ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          No visible findings. This resume is ready for a final human read-through.
        </div>
      ) : (
        GROUPS.map((group) => {
          const groupFindings = findings.filter((finding) => finding.severity === group.severity)
          if (groupFindings.length === 0) return null
          return (
            <section key={group.severity}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-app-ink-muted">
                {group.label}
              </h3>
              <div className="space-y-2">
                {groupFindings.map((finding) => (
                  <FindingCard
                    key={finding.ruleId}
                    finding={finding}
                    resume={resume}
                    onApplyFix={onApplyFix}
                    onDismiss={onDismiss}
                    onGoTo={onGoTo}
                  />
                ))}
              </div>
            </section>
          )
        })
      )}
    </div>
  )
}

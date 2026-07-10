import { AlertCircle, CheckCircle2, Info, Wand2 } from 'lucide-react'
import type { Finding, Resume, SectionKind } from '@/types'
import { Button } from '@/components/ui/Button'

interface FindingCardProps {
  finding: Finding
  resume: Resume
  onApplyFix: (partial: Partial<Resume>) => void
  onDismiss: (ruleId: string) => void
  onGoTo: (section: SectionKind) => void
}

const tone = {
  error: {
    icon: AlertCircle,
    className: 'border-red-200 bg-red-50 text-red-700',
  },
  warning: {
    icon: AlertCircle,
    className: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  tip: {
    icon: Info,
    className: 'border-blue-200 bg-blue-50 text-blue-700',
  },
}

export function FindingCard({ finding, resume, onApplyFix, onDismiss, onGoTo }: FindingCardProps) {
  const Icon = tone[finding.severity].icon
  function handleGoTo() {
    if (finding.section !== 'general') onGoTo(finding.section)
  }

  return (
    <div className="rounded-xl border border-app-border bg-white p-3">
      <div className="flex gap-2">
        <span
          className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${tone[finding.severity].className}`}
        >
          <Icon size={14} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-app-ink">{finding.message}</p>
          <p className="mt-1 text-xs text-app-ink-muted">{finding.suggestion}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {finding.autoFix && (
              <Button size="sm" type="button" onClick={() => onApplyFix(finding.autoFix!(resume))}>
                <Wand2 size={14} />
                Fix
              </Button>
            )}
            {finding.section !== 'general' && (
              <Button size="sm" variant="secondary" type="button" onClick={handleGoTo}>
                Go to
              </Button>
            )}
            <Button size="sm" variant="ghost" type="button" onClick={() => onDismiss(finding.ruleId)}>
              <CheckCircle2 size={14} />
              Dismiss
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

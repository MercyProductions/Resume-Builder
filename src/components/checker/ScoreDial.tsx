import type { Finding } from '@/types'
import { scoreLabel } from '@/lib/analysis/qualityRules'

interface ScoreDialProps {
  score: number
  findings: Finding[]
}

export function ScoreDial({ score, findings }: ScoreDialProps) {
  return (
    <div className="rounded-xl border border-app-border bg-app-surface p-4">
      <div className="flex items-center gap-4">
        <div
          className="score-dial grid h-20 w-20 place-items-center rounded-full text-lg font-semibold text-app-ink"
          style={{
            background: `conic-gradient(#4f46e5 ${score * 3.6}deg, #e5e7eb 0deg)`,
          }}
        >
          <div className="grid h-16 w-16 place-items-center rounded-full bg-white">{score}</div>
        </div>
        <div>
          <p className="text-sm font-semibold text-app-ink">{scoreLabel(score)}</p>
          <p className="mt-1 text-xs text-app-ink-muted">
            {findings.length} finding{findings.length === 1 ? '' : 's'} visible
          </p>
        </div>
      </div>
    </div>
  )
}

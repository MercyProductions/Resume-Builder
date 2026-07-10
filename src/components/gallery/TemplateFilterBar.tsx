import type { JobType } from '@/types'
import { JOB_TYPE_LABELS } from '@/data/sectionOrders'

interface TemplateFilterBarProps {
  jobType: JobType | 'all'
  onJobTypeChange: (jobType: JobType | 'all') => void
  minAtsScore: number
  onMinAtsScoreChange: (score: number) => void
}

export function TemplateFilterBar({
  jobType,
  onJobTypeChange,
  minAtsScore,
  onMinAtsScoreChange,
}: TemplateFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={jobType}
        onChange={(e) => onJobTypeChange(e.target.value as JobType | 'all')}
        className="rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink focus:border-app-accent focus:outline-none focus:ring-1 focus:ring-app-accent"
      >
        <option value="all">All job types</option>
        {Object.entries(JOB_TYPE_LABELS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
      <select
        value={minAtsScore}
        onChange={(e) => onMinAtsScoreChange(Number(e.target.value))}
        className="rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink focus:border-app-accent focus:outline-none focus:ring-1 focus:ring-app-accent"
      >
        <option value={0}>Any ATS score</option>
        <option value={3}>ATS 3+</option>
        <option value={4}>ATS 4+</option>
        <option value={5}>ATS 5 only</option>
      </select>
    </div>
  )
}

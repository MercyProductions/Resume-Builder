import { AlertTriangle } from 'lucide-react'

interface PageOverflowBadgeProps {
  pageCount: number
  pageLimit: number
  onSwitchToCompact: () => void
  onUseBriefDetail: () => void
  onOpenChecker: () => void
}

export function PageOverflowBadge({
  pageCount,
  pageLimit,
  onSwitchToCompact,
  onUseBriefDetail,
  onOpenChecker,
}: PageOverflowBadgeProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-800">
      <span className="flex items-center gap-1.5">
        <AlertTriangle size={14} />
        Runs to {pageCount} pages, over your {pageLimit}-page limit.
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onSwitchToCompact}
          className="font-medium text-amber-900 underline hover:no-underline"
        >
          Compact density
        </button>
        <button
          type="button"
          onClick={onUseBriefDetail}
          className="font-medium text-amber-900 underline hover:no-underline"
        >
          Brief sections
        </button>
        <button
          type="button"
          onClick={onOpenChecker}
          className="font-medium text-amber-900 underline hover:no-underline"
        >
          Open checker
        </button>
      </div>
    </div>
  )
}

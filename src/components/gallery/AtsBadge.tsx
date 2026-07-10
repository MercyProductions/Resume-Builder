interface AtsBadgeProps {
  score: 1 | 2 | 3 | 4 | 5
}

const LABELS: Record<AtsBadgeProps['score'], string> = {
  5: 'ATS: Excellent',
  4: 'ATS: Strong',
  3: 'ATS: Moderate',
  2: 'ATS: Design-forward',
  1: 'ATS: Design-forward',
}

const COLORS: Record<AtsBadgeProps['score'], string> = {
  5: 'bg-emerald-50 text-emerald-700',
  4: 'bg-emerald-50 text-emerald-700',
  3: 'bg-amber-50 text-amber-700',
  2: 'bg-rose-50 text-rose-700',
  1: 'bg-rose-50 text-rose-700',
}

export function AtsBadge({ score }: AtsBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${COLORS[score]}`}
    >
      {LABELS[score]}
    </span>
  )
}

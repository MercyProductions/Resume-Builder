interface CompletenessRingProps {
  percent: number // 0-100
  size?: number
}

export function CompletenessRing({ percent, size = 56 }: CompletenessRingProps) {
  const strokeWidth = 5
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percent / 100) * circumference

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          className="stroke-app-border"
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="stroke-app-accent transition-[stroke-dashoffset] duration-500"
          fill="none"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-app-ink">
        {percent}%
      </span>
    </div>
  )
}

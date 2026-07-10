import type { ReactNode } from 'react'

interface FieldProps {
  label: string
  hint?: string
  warning?: string
  children: ReactNode
  className?: string
}

export function Field({ label, hint, warning, children, className = '' }: FieldProps) {
  return (
    <div className={className}>
      <label className="block text-sm font-medium text-app-ink">
        {label}
        {children}
      </label>
      {warning ? (
        <p className="mt-1 text-xs text-amber-600">{warning}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-app-ink-muted">{hint}</p>
      ) : null}
    </div>
  )
}

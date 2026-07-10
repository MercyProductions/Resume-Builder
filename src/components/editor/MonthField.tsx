import { Field } from '@/components/ui/Field'
import type { YearMonth } from '@/types'

interface MonthFieldProps {
  label: string
  value: YearMonth | null
  onChange: (value: YearMonth | null) => void
  disabled?: boolean
  className?: string
}

export function MonthField({ label, value, onChange, disabled, className }: MonthFieldProps) {
  return (
    <Field label={label} className={className}>
      <input
        type="month"
        value={value ?? ''}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value === '' ? null : e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink focus:border-app-accent focus:outline-none focus:ring-1 focus:ring-app-accent disabled:bg-app-surface-subtle disabled:text-app-ink-muted"
      />
    </Field>
  )
}

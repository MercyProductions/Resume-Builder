interface SegmentedControlProps<T extends string> {
  value: T
  options: T[]
  onChange: (value: T) => void
}

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <div className="mt-2 inline-flex rounded-lg border border-app-border p-0.5">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
            value === opt ? 'bg-app-accent text-white' : 'text-app-ink-muted hover:text-app-ink'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

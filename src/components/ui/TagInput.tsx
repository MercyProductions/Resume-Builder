import { type KeyboardEvent, useState } from 'react'
import { X } from 'lucide-react'

interface TagInputProps {
  tags: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
}

export function TagInput({ tags, onChange, placeholder = 'Add and press Enter' }: TagInputProps) {
  const [draft, setDraft] = useState('')

  function commitDraft() {
    const value = draft.trim()
    if (value !== '' && !tags.includes(value)) {
      onChange([...tags, value])
    }
    setDraft('')
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      commitDraft()
    } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
      onChange(tags.slice(0, -1))
    }
  }

  function removeTag(tag: string) {
    onChange(tags.filter((t) => t !== tag))
  }

  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 rounded-lg border border-app-border px-2 py-1.5 focus-within:border-app-accent focus-within:ring-1 focus-within:ring-app-accent">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-md bg-app-accent-soft px-2 py-1 text-xs font-medium text-app-accent"
        >
          {tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            aria-label={`Remove ${tag}`}
            className="text-app-accent/70 hover:text-app-accent"
          >
            <X size={12} />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={commitDraft}
        placeholder={tags.length === 0 ? placeholder : ''}
        className="min-w-[8ch] flex-1 border-none px-1 py-0.5 text-sm text-app-ink outline-none placeholder:text-app-ink-muted"
      />
    </div>
  )
}

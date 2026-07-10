import type { Profile } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'

interface SummaryEditorProps {
  targetRole: string
  summary: string
  referencesStatement: string
  onChange: (patch: Partial<Pick<Profile, 'targetRole' | 'summary' | 'referencesStatement'>>) => void
}

export function SummaryEditor({
  targetRole,
  summary,
  referencesStatement,
  onChange,
}: SummaryEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Field label="Target role" hint="Used to tailor section ordering and suggestions.">
        <Input
          value={targetRole}
          onChange={(e) => onChange({ targetRole: e.target.value })}
          placeholder="Registered Nurse"
        />
      </Field>
      <Field
        label="Professional summary"
        warning={
          summary.trim() === ''
            ? 'A short summary helps every template — add 2-3 sentences.'
            : undefined
        }
      >
        <Textarea
          rows={4}
          value={summary}
          onChange={(e) => onChange({ summary: e.target.value })}
          placeholder="2-3 sentences on your background, strengths, and what you're looking for."
        />
      </Field>
      <Field label="References statement" hint='Optional — e.g. "Available upon request."'>
        <Input
          value={referencesStatement}
          onChange={(e) => onChange({ referencesStatement: e.target.value })}
          placeholder="Available upon request."
        />
      </Field>
    </div>
  )
}

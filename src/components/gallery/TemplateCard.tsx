import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { JobType, Profile, TemplateDefinition } from '@/types'
import { TemplateThumbnail } from './TemplateThumbnail'
import { AtsBadge } from './AtsBadge'
import { Button } from '@/components/ui/Button'
import { buildPreviewResume } from '@/templates/previewResume'

const BEST_USE_LABELS: Record<string, string> = {
  'online-application': 'Online applications',
  networking: 'Networking',
  print: 'Print',
  portfolio: 'Portfolio',
}

interface TemplateCardProps {
  template: TemplateDefinition
  profile: Profile
  jobType: JobType
  actionLabel: string
  onAction: (template: TemplateDefinition) => void
}

export function TemplateCard({ template, profile, jobType, actionLabel, onAction }: TemplateCardProps) {
  const [notesOpen, setNotesOpen] = useState(false)
  const previewResume = buildPreviewResume(profile, template, jobType)

  return (
    <div className="flex flex-col rounded-xl border border-app-border bg-app-surface p-4">
      <div className="flex justify-center rounded-lg bg-app-surface-subtle p-3">
        <TemplateThumbnail resume={previewResume} template={template} />
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-app-ink" data-template-name={template.name}>
            {template.name}
          </h3>
          <AtsBadge score={template.atsScore} />
        </div>
        <p className="mt-0.5 text-xs text-app-ink-muted">{template.tagline}</p>

        <div className="mt-2 flex flex-wrap gap-1">
          {template.bestUse.map((use) => (
            <span
              key={use}
              className="rounded-full bg-app-surface-subtle px-2 py-0.5 text-[10.5px] text-app-ink-muted"
            >
              {BEST_USE_LABELS[use] ?? use}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setNotesOpen((o) => !o)}
          className="mt-2 flex items-center gap-1 text-xs font-medium text-app-ink-muted hover:text-app-ink"
        >
          <ChevronDown size={12} className={`transition-transform ${notesOpen ? 'rotate-180' : ''}`} />
          ATS notes
        </button>
        {notesOpen && (
          <ul className="mt-1.5 list-inside list-disc space-y-1 text-xs text-app-ink-muted">
            {template.atsNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        )}

        <Button size="sm" className="mt-3 w-full" onClick={() => onAction(template)}>
          {actionLabel}
        </Button>
      </div>
    </div>
  )
}
